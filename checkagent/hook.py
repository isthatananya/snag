"""Hook mode: a warning when a proven rule fires, without tool calls.

    python -m checkagent hook        (`install claude-code` registers hook_start.py, which runs this)

Claude Code passes one event on stdin. Which one depends on how the call ended:
  PostToolUse         it succeeded; `tool_response` holds the result
  PostToolUseFailure  it ran and failed (a command that exits non-zero); `error` holds the output
  PostToolBatch       sent after every batch, with `tool_calls`. A call rejected before it ran (an Edit
                      whose old_string is not in the file) sends no event of its own, so this is the
                      only place to see it. We look at those calls only.
We rebuild the session's steps with that agent's adapter, add the call that just finished, and run the
same check as check_me. We speak only when a proven rule (CA001 or CA003) is due, and say each loop once
per count. The light alone, whatever its colour, is never a reason to speak, and the odds are left to
check_me, `check` and the MCP tools. No tool call, no extra turn, and no model makes the call.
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
FINISH_LIMIT = 420.0        # seconds: copying the folder, then finish.LIMIT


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


def _transcript(ev: dict) -> str:
    """A subagent's event names the session's transcript, but its own calls are in a file beside that one."""
    path = ev.get("transcript_path") or ""
    if not ev.get("agent_id"):
        return path
    return os.path.join(path.removesuffix(".jsonl"), "subagents", f"agent-{ev['agent_id']}.jsonl")


def session_events(ev: dict) -> list[dict]:
    """The session's events up to and including the call this hook is about.

    Calls can run in parallel: the transcript may lack this call's result, or already hold later calls.
    """
    events: list[dict] = []
    tp, subagent = _transcript(ev), bool(ev.get("agent_id"))
    if os.path.isfile(tp):
        want = (b'"tool_use"', b'"tool_result"', b'"type":"user"', b'"type": "user"')      # skip attachments, snapshots, text
        with open(tp, "rb") as f:
            events = [json.loads(l) for l in f if any(w in l for w in want)
                      and b'"type":"api-request-blob"' not in l and (subagent or b'"isSidechain":true' not in l)]
        if subagent:            # here these calls are the run itself, not an aside for the parser to skip
            events = [{**e, "isSidechain": False} for e in events]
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


def verdict(events: list[dict]) -> dict | None:
    from .adapters.claude_code import parse_events
    return steps_verdict(parse_events(events, end_with_submit=False)[0])


def steps_verdict(steps: list) -> dict | None:
    """None when no proven rule can fire here: they all need the latest step to have failed."""
    from .lights import light, load
    if not steps:
        return None
    table = load()
    if not steps[-1].error and table["rules_need_error"] and not os.environ.get("CHECKAGENT_HOOK_LOG"):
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


def _held_back(session: str) -> bool:
    """SNAG_TRIAL=1: half of all sessions get no warnings, only log entries, so the two halves can be compared.

    The session's id decides. A session then stays in its half with nothing to remember, subagents included."""
    if os.environ.get("SNAG_TRIAL") != "1" or not session:
        return False
    import hashlib
    return hashlib.sha256(session.encode()).digest()[0] % 2 == 1


def _say(ev: dict, text: str, agent: str = "claude-code") -> None:
    """Claude Code drops the answer unless it names the event that was received.

    additionalContext goes to the agent. systemMessage shows the person one line, in Claude Code only.
    """
    out = {"hookSpecificOutput": {"hookEventName": _name(ev), "additionalContext": "Snag:\n" + text}}
    if agent == "claude-code":
        lines = [x for x in text.splitlines() if not x.startswith("light:")]
        out["systemMessage"] = "Snag: " + (lines or [text])[0]
    print(json.dumps(out))


def _log(ev: dict, text: str, agent: str, **more) -> None:
    """Keep each warning on this machine, so the person can read it later: python -m checkagent log"""
    import time
    path = os.environ.get("SNAG_LOG") or LOG
    folder = str(ev.get("cwd") or "").replace("\\", "/").rstrip("/").rsplit("/", 1)[-1]
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "a", encoding="utf-8") as f:
            f.write(json.dumps({"time": time.strftime("%Y-%m-%d %H:%M"), "agent": agent, "folder": folder, "text": text,
                                "session": ev.get("session_id"), **more}) + "\n")
    except OSError:
        pass


def error_file() -> str:
    return os.path.join(os.path.dirname(os.environ.get("SNAG_LOG") or LOG), "last-error.txt")


def _keep_error() -> None:
    """Keep the latest failure, and only that one, for `doctor` to show. The agent never sees it."""
    import time
    import traceback
    path = error_file()
    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(time.strftime("%Y-%m-%d %H:%M") + "\n" + traceback.format_exc())
    except OSError:
        pass


def finish_check(ev: dict) -> int:
    """Opt-in (SNAG_FINISH_CHECK=1): Claude Code is about to finish. Run its work once per request, if it changed anything.

    "block" makes Claude Code carry on with our reason as the next message. stop_hook_active says that has already happened."""
    if os.environ.get("SNAG_FINISH_CHECK") != "1" or ev.get("stop_hook_active"):
        return 0
    from pathlib import Path
    from .adapters.claude_code import parse_events
    from .drift import read_session
    folder = Path(ev.get("cwd") or ".").resolve()
    if folder in (Path.home(), *Path.home().parents):       # not a project, and far too much to copy
        return 0
    with open(ev["transcript_path"], encoding="utf-8") as f:
        session = [e for e in map(json.loads, f) if e.get("type") in ("user", "assistant") and not e.get("isSidechain")]
    asked = [i for i, e in enumerate(session) if e["type"] == "user" and not e.get("isMeta") and read_session([e])[0]]
    steps = parse_events(session[asked[-1]:] if asked else [], end_with_submit=False)[0]
    if not any(s.action in ("edit", "edit_test", "create") and not s.error for s in steps):
        return 0
    from .finish import find, message
    got = find(folder, read_session(session)[0][-12000:])
    if not got:
        return 0
    text, shown = message(got), not _held_back(str(ev.get("session_id") or ""))
    if shown:
        print(json.dumps({"decision": "block", "reason": "Snag:\n" + text, "systemMessage": "Snag: " + got["problem"]}))
    _log(ev, text, "claude-code", rule="finish", step=len(steps), shown=shown)
    return 0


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
    if os.environ.get("SNAG_CHECKING"):         # we are inside a finish check
        return 0
    try:
        ev = json.load(sys.stdin)
    except ValueError:
        return 0
    stop = _name(ev) == "Stop"
    if watchdog:
        _watchdog(FINISH_LIMIT if stop else 20.0)
    try:
        if stop:
            return finish_check(ev)
        return codex(ev, "--goal-check" in argv) if argv and argv[0] == "codex" else claude_code(ev)
    except Exception:  # a hook must never break the agent's session
        _keep_error()
        return 0


def codex(ev: dict, goal: bool = False) -> int:
    """Codex runs PostToolUse after a command whether it failed or not, but not after a patch that didn't match
    the file. Such a patch is in the log by the time the next one is tried, so PreToolUse speaks about it there."""
    before = _name(ev) == "PreToolUse"
    if ev.get("tool_name") not in (("apply_patch",) if before else ("Bash", "apply_patch")):
        return 0
    from .adapters.codex import session_records, to_events, to_steps
    records = session_records(ev)
    if before and not (records and records[-1]["type"] == "patch" and not records[-1]["ok"]):
        return 0
    g = None
    if goal and not before and records[-1]["type"] == "patch":
        g = drift_message(*to_events(records), last=len(records[-1]["files"]))
    steps = to_steps(records, end_with_submit=False)
    return speak(ev, g, lambda: steps_verdict(steps), agent="codex")


def claude_code(ev: dict) -> int:
    if _name(ev) == "PostToolBatch":
        ev = rejected_call(ev)
        if not ev:
            return 0
    if ev.get("tool_name") not in STEPS:        # not a step, so nothing has changed since the last call
        return 0
    session = session_events(ev)
    try:
        g = goal_check(ev, session)
    except Exception:           # it is experimental, and must not cost the agent a proven warning
        _keep_error()
        g = None
    return speak(ev, g, lambda: verdict(session))


def speak(ev: dict, g: str | None, look, agent: str = "claude-code") -> int:
    """Say the goal check's message `g`, or the proven rule due in the verdict from `look()`, once per session."""
    if g:   # one message per call; the goal check goes first because a good run of the wrong task is still wrong
        _say(ev, g, agent)
        _log(ev, g, agent)
        return 0
    who = str(ev.get("session_id") or ev.get("transcript_path") or "none") + str(ev.get("agent_id") or "")
    sid = re.sub(r"[^\w-]", "_", who)[-80:]
    memory = os.path.join(SEEN, sid)
    said = []
    if os.path.isfile(memory):
        with open(memory, encoding="utf-8") as f:
            said = f.read().splitlines()
    v = look()
    if os.environ.get("CHECKAGENT_HOOK_LOG"):   # bench bookkeeping: one line per hook call
        with open(os.environ["CHECKAGENT_HOOK_LOG"], "a", encoding="utf-8") as f:
            f.write(json.dumps({"tool": ev.get("tool_name"), "light": v and v["light"], "state": v and v["state"]}) + "\n")
    if not v:
        return 0
    from .tools import due_rule, rule_message
    rule = due_rule(v)
    if not rule:
        return 0
    # a rule that describes its loop is due only at the counts it speaks at; one that doesn't speaks once per state
    now = rule.get("now")
    key = f"{rule['id']}|" + (f"{now['key']}|{now['count']}".replace("\n", " ") if now else v["state"])
    if key in said:
        return 0
    text, shown = rule_message(v, rule), not _held_back(str(ev.get("session_id") or ""))
    if shown:
        _say(ev, text, agent)                   # first, so a warning that can't be remembered is still given
    _log(ev, text, agent, rule=rule["id"], step=v["steps"], shown=shown)
    os.makedirs(SEEN, exist_ok=True)
    with open(memory, "w", encoding="utf-8") as f:
        f.write("\n".join([*said, key][-200:]))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
