"""Claude Code hook mode: the light without tool calls.

    python -m checkagent hook        (`install claude-code` registers hook_start.py, which runs this)

Claude Code passes one event on stdin. Which one depends on how the call ended:
  PostToolUse         it succeeded; `tool_response` holds the result
  PostToolUseFailure  it ran and failed (a command that exits non-zero); `error` holds the output
  PostToolBatch       sent after every batch, with `tool_calls`. A call rejected before it ran (an Edit
                      whose old_string is not in the file) sends no event of its own, so this is the
                      only place to see it. We look at those calls only, and only for a rule warning.
We rebuild the session's steps with that agent's adapter, add the call that just finished, and run the
same check as check_me (query 09 plus the rulebook). Nothing is printed while the light is green, or
amber with no proven rule and no supported next move to offer. When it is red, or there is a rule or a
move to pass on, we add the compact answer to the agent's context, once per new state, so the agent pays
no tool call and no extra turn. No model makes the call.
"""
from __future__ import annotations

import json
import os
import re
import sys

# This runs after every tool call, so what a quiet call does not need is imported where it is used.
TEMP = next((os.environ[k] for k in ("TMPDIR", "TEMP", "TMP") if os.environ.get(k)), "/tmp")
SEEN = os.path.join(TEMP, "checkagent-hook")
STEPS = {"Grep", "Glob", "LS", "Read", "NotebookRead", "Edit", "MultiEdit", "Write", "NotebookEdit", "Bash"}
LOG = os.path.join(os.path.expanduser("~"), ".snag", "warnings.jsonl")
GOAL_LOG = os.path.join(os.path.expanduser("~"), ".snag", "goal-checks.jsonl")


REJECTED = "<tool_use_error>"


def _event_lines(ev: dict) -> list[dict]:
    """The just-finished call as a tool_use / tool_result pair (it may not be in the transcript yet)."""
    tid = ev.get("tool_use_id") or "hook-current"
    failed = ev.get("hook_event_name") == "PostToolUseFailure"
    resp = ev.get("error") if failed else ev.get("tool_response")
    if isinstance(resp, dict):
        text = "\n".join(str(resp.get(k) or "") for k in ("stdout", "stderr", "error", "content", "output")) or json.dumps(resp)[:4000]
    else:
        text = str(resp or "")
    is_err = failed or text.startswith(REJECTED) or isinstance(resp, dict) and bool(resp.get("is_error"))
    return [{"type": "assistant", "cwd": ev.get("cwd"), "message": {"content": [
                {"type": "tool_use", "id": tid, "name": ev.get("tool_name", ""), "input": ev.get("tool_input") or {}}]}},
            {"type": "user", "message": {"content": [
                {"type": "tool_result", "tool_use_id": tid, "content": text, "is_error": is_err}]}}]


def _blocks(e: dict) -> list:
    c = (e.get("message") or {}).get("content")
    return [b for b in c if isinstance(b, dict)] if isinstance(c, list) else []


def session_events(ev: dict) -> list[dict]:
    """The session's events up to and including the call this hook is about.

    Calls can run in parallel: the transcript may lack this call's result, or already hold later calls.
    """
    events: list[dict] = []
    tp = ev.get("transcript_path")
    if tp and os.path.isfile(tp):
        want = (b'"tool_use"', b'"tool_result"', b'"type":"user"', b'"type": "user"')      # skip attachments, snapshots, text
        with open(tp, "rb") as f:
            events = [json.loads(l) for l in f if any(w in l for w in want)
                      and b'"type":"api-request-blob"' not in l and b'"isSidechain":true' not in l]
    tid = ev.get("tool_use_id")
    use, result = _event_lines(ev)
    out, seen_use, seen_result = [], False, False
    for e in events:
        blocks = _blocks(e)
        if seen_use:            # drop the calls made after this one
            later = [b for b in blocks if b.get("type") == "tool_use"]
            if later:
                e = {**e, "message": {**e["message"], "content": [b for b in blocks if b not in later]}}
        elif tid and any(b.get("type") == "tool_use" and b.get("id") == tid for b in blocks):
            seen_use = True
            i = next(i for i, b in enumerate(blocks) if b.get("id") == tid)
            e = {**e, "message": {**e["message"], "content": blocks[:i + 1]}}
        seen_result = seen_result or any(b.get("type") == "tool_result" and b.get("tool_use_id") == tid for b in blocks)
        out.append(e)
    return out + ([] if seen_use else [use]) + ([] if seen_use and seen_result else [result])


def verdict(events: list[dict], shown: str | None = None) -> dict | None:
    from .adapters.claude_code import parse_events
    return steps_verdict(parse_events(events, end_with_submit=False)[0], shown)


def steps_verdict(steps: list, shown: str | None = None) -> dict | None:
    """None when there is nothing to say: no proven rule can fire here, and the light is green or already `shown`."""
    from .lights import light, load
    if not steps:
        return None
    table = load()
    if not steps[-1].error and table["rules_need_error"] and not os.environ.get("CHECKAGENT_HOOK_LOG"):
        row = light([s.token for s in steps], table)
        if row["light"] == "green" or f"state|{row['light']}|{row['state']}" == shown:
            return None
    from .tools import check_steps
    return check_steps(steps, "hook", look=lambda toks: light(toks, table))


def goal_check(ev: dict, session: list[dict]) -> str | None:
    """Opt-in (SNAG_GOAL_CHECK=1): does the edit that just finished have anything to do with the request?"""
    if os.environ.get("SNAG_GOAL_CHECK") != "1" or _name(ev) != "PostToolUse":
        return None
    tool = ev.get("tool_name")
    if tool not in ("Edit", "MultiEdit", "Write", "NotebookEdit") and not (
            tool == "Bash" and "sed" in str((ev.get("tool_input") or {}).get("command"))):      # sed -i edits too
        return None
    from .drift import read_session
    return drift_message(*read_session(session))


def drift_message(ask: str, events: list, last: int = 1) -> str | None:
    """What the goal check says about the last call, which made the `last` newest events."""
    import time
    from .drift import check_drift, message
    new = [f for f in check_drift(ask, events) if f["step"] >= len(events) - last]
    if not new:
        return None
    try:   # local only: time, signal and file name, so a tester can say which ones were right
        os.makedirs(os.path.dirname(GOAL_LOG), exist_ok=True)
        with open(GOAL_LOG, "a", encoding="utf-8") as f:
            f.write(json.dumps({"time": time.strftime("%Y-%m-%d %H:%M"), "signal": new[0]["signal"], "file": new[0]["file"]}) + "\n")
    except OSError:
        pass
    return message(new[0], ask)


def _name(ev: dict) -> str:
    return ev.get("hook_event_name") or "PostToolUse"


def _say(ev: dict, text: str, agent: str = "claude-code") -> None:
    """Claude Code drops the answer unless it names the event that was received.

    additionalContext goes to the agent. systemMessage shows the person one line, in Claude Code only.
    """
    out = {"hookSpecificOutput": {"hookEventName": _name(ev), "additionalContext": "Snag:\n" + text}}
    if agent == "claude-code":
        lines = [x for x in text.splitlines() if not x.startswith("light:")]
        out["systemMessage"] = "Snag: " + (lines or [text])[0]
    print(json.dumps(out))
    _log(ev, text, agent)


def _log(ev: dict, text: str, agent: str) -> None:
    """Keep each warning on this machine, so the person can read it later: python -m checkagent log"""
    import time
    path = os.environ.get("SNAG_LOG") or LOG
    folder = str(ev.get("cwd") or "").replace("\\", "/").rstrip("/").rsplit("/", 1)[-1]
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "a", encoding="utf-8") as f:
            f.write(json.dumps({"time": time.strftime("%Y-%m-%d %H:%M"), "agent": agent, "folder": folder, "text": text}) + "\n")
    except OSError:
        pass


def rejected_call(ev: dict) -> dict | None:
    """A PostToolBatch event -> the last call in it that was rejected before it ran, as an event of its own."""
    calls = [c for c in ev.get("tool_calls") or [] if str(c.get("tool_response") or "").startswith(REJECTED)]
    return {**{k: v for k, v in ev.items() if k != "tool_calls"}, **calls[-1]} if calls else None


def _watchdog(seconds: float = 20.0) -> None:
    """A hook must never hold up the agent: exit quietly if the check takes too long."""
    import _thread
    import time

    def stop():
        time.sleep(seconds)
        os._exit(0)
    _thread.start_new_thread(stop, ())         # `threading` would cost more to import than this needs


def main(argv=None, watchdog: bool = False) -> int:
    if watchdog:
        _watchdog()
    try:
        ev = json.load(sys.stdin)
    except ValueError:
        return 0
    return codex(ev, "--goal-check" in argv) if argv and argv[0] == "codex" else claude_code(ev)


def codex(ev: dict, goal: bool = False) -> int:
    """Codex runs PostToolUse after a command whether it failed or not, but not after a patch that didn't match
    the file. Such a patch is in the log by the time the next one is tried, so PreToolUse speaks about it there."""
    before = _name(ev) == "PreToolUse"
    if ev.get("tool_name") not in (("apply_patch",) if before else ("Bash", "apply_patch")):
        return 0
    try:
        from .adapters.codex import session_records, to_events, to_steps
        records = session_records(ev)
        if before and not (records and records[-1]["type"] == "patch" and not records[-1]["ok"]):
            return 0
        g = None
        if goal and not before and records[-1]["type"] == "patch":
            g = drift_message(*to_events(records), last=len(records[-1]["files"]))
        steps = to_steps(records, end_with_submit=False)
    except Exception:  # a hook must never break the agent's session
        return 0
    return speak(ev, g, lambda shown: steps_verdict(steps, shown), rules_only=before, agent="codex")


def claude_code(ev: dict) -> int:
    batch = _name(ev) == "PostToolBatch"
    if batch:
        ev = rejected_call(ev)
        if not ev:
            return 0
    if ev.get("tool_name") not in STEPS:        # not a step, so nothing has changed since the last call
        return 0
    try:
        session = session_events(ev)
    except Exception:  # a hook must never break the agent's session
        return 0
    try:
        g = goal_check(ev, session)
    except Exception:
        g = None
    return speak(ev, g, lambda shown: verdict(session, shown), rules_only=batch)


def speak(ev: dict, g: str | None, look, rules_only: bool, agent: str = "claude-code") -> int:
    """Say the goal check's message `g`, or what `look(shown)` finds, unless this session has heard it."""
    if g:   # one message per call; the goal check goes first because a good run of the wrong task is still wrong
        _say(ev, g, agent)
        return 0
    sid = re.sub(r"[^\w-]", "_", str(ev.get("session_id") or ev.get("transcript_path") or "none"))[-80:]
    memory = os.path.join(SEEN, sid)
    said = []
    if os.path.isfile(memory):
        with open(memory, encoding="utf-8") as f:
            said = f.read().splitlines()
    shown = next((x for x in reversed(said) if x.startswith("state|")), None)
    try:
        v = look(shown)
    except Exception:
        return 0
    if os.environ.get("CHECKAGENT_HOOK_LOG"):   # bench bookkeeping: one line per hook call
        with open(os.environ["CHECKAGENT_HOOK_LOG"], "a", encoding="utf-8") as f:
            f.write(json.dumps({"tool": ev.get("tool_name"), "light": v and v["light"], "state": v and v["state"]}) + "\n")
    if not v:
        return 0
    from .tools import compact_check, due_rule, next_move
    rule = due_rule(v)
    if not rule and (rules_only or v["state_light"] == "green"):
        return 0
    if not rule and v["light"] == "amber" and not next_move(v):     # only odds to report: nothing the agent can act on
        return 0
    now = rule.get("now") if rule else None
    state = f"state|{v['light']}|{v['state']}" + (f"|{rule['id']}" if rule and not now else "")
    if now:    # the rule only comes back as due at the counts it speaks at; say each of them once
        new = [f"{rule['id']}|{now['key']}|{now['count']}".replace("\n", " "), state]
        if new[0] in said:
            return 0
    else:      # a state is said again only after a different one
        new = [state]
        if shown == state:
            return 0
    os.makedirs(SEEN, exist_ok=True)
    with open(memory, "w", encoding="utf-8") as f:
        f.write("\n".join([*said, *new][-200:]))
    _say(ev, compact_check(v), agent)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
