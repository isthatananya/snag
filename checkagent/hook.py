"""Claude Code hook mode: the light without tool calls.

    python -m checkagent hook        (registered as a PostToolUse hook by `install claude-code --hook`)

Claude Code runs this after every tool call and passes the event on stdin (transcript_path,
tool_name, tool_input, tool_response, ...). We rebuild the session's steps with the Claude Code
adapter, add the call that just finished, and run the same check as check_me (query 09 plus the
rulebook). Nothing is printed while the light is green. When it turns amber or red, or a proven
rule fires, we add the 3-line compact answer to the agent's context, once per new state, so the
agent pays no tool call and no extra turn. No model makes the call.
"""
from __future__ import annotations

import hashlib
import json
import os
import sys
import tempfile
import time
from pathlib import Path

from .adapters.claude_code import parse_events
from .tools import active_rule, check_steps, compact_check

SEEN = Path(tempfile.gettempdir()) / "checkagent-hook"
SPEAK_AT = (2, 3, 5, 8, 13, 21)
GOAL_LOG = Path.home() / ".snag" / "goal-checks.jsonl"


def _event_lines(ev: dict) -> list[dict]:
    """The just-finished call as a tool_use / tool_result pair (it may not be in the transcript yet)."""
    tid = ev.get("tool_use_id") or "hook-current"
    resp = ev.get("tool_response")
    if isinstance(resp, dict):
        text = "\n".join(str(resp.get(k) or "") for k in ("stdout", "stderr", "error", "content", "output")) or json.dumps(resp)[:4000]
    else:
        text = str(resp or "")
    is_err = isinstance(resp, dict) and bool(resp.get("is_error"))
    return [{"type": "assistant", "cwd": ev.get("cwd"), "message": {"content": [
                {"type": "tool_use", "id": tid, "name": ev.get("tool_name", ""), "input": ev.get("tool_input") or {}}]}},
            {"type": "user", "message": {"content": [
                {"type": "tool_result", "tool_use_id": tid, "content": text, "is_error": is_err}]}}]


def verdict(ev: dict) -> dict | None:
    lines: list = []
    tp = ev.get("transcript_path")
    if tp and Path(tp).is_file():
        with open(tp, encoding="utf-8") as f:
            lines = [l for l in f if l.strip()]
    tid = ev.get("tool_use_id")
    if not tid or not any(tid in l for l in lines):
        lines += _event_lines(ev)
    steps, _ = parse_events(lines, end_with_submit=False)
    if not steps:
        return None
    return check_steps(steps, "hook")


def goal_check(ev: dict) -> str | None:
    """Opt-in (SNAG_GOAL_CHECK=1): does the edit that just finished have anything to do with the request?"""
    if os.environ.get("SNAG_GOAL_CHECK") != "1" or ev.get("tool_name") not in ("Edit", "MultiEdit", "Write", "NotebookEdit", "Bash"):
        return None
    from .drift import check_drift, message, read_session
    lines, tid, tp = [], ev.get("tool_use_id"), ev.get("transcript_path")
    if tp and Path(tp).is_file():
        with open(tp, encoding="utf-8") as f:
            lines = [l for l in f if l.strip()]
    if not tid or not any(tid in l for l in lines):
        lines += _event_lines(ev)
    ask, events = read_session(lines)
    new = [f for f in check_drift(ask, events) if f["step"] == len(events) - 1]
    if not new:
        return None
    try:   # local only: time, signal and file name, so a tester can say which ones were right
        GOAL_LOG.parent.mkdir(parents=True, exist_ok=True)
        with open(GOAL_LOG, "a", encoding="utf-8") as f:
            f.write(json.dumps({"time": time.strftime("%Y-%m-%d %H:%M"), "signal": new[0]["signal"], "file": new[0]["file"]}) + "\n")
    except OSError:
        pass
    return message(new[0], ask)


def _say(text: str) -> None:
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PostToolUse", "additionalContext": "Snag:\n" + text}}))


def _watchdog(seconds: float = 20.0) -> None:
    """A hook must never hold up the agent: exit quietly if the check takes too long."""
    import threading
    t = threading.Timer(seconds, lambda: os._exit(0))
    t.daemon = True
    t.start()


def main(argv=None, watchdog: bool = False) -> int:
    if watchdog:
        _watchdog()
    try:
        ev = json.load(sys.stdin)
    except ValueError:
        return 0
    try:
        g = goal_check(ev)
    except Exception:
        g = None
    if g:   # one message per call; the goal check goes first because a good run of the wrong task is still wrong
        _say(g)
        return 0
    try:
        v = verdict(ev)
    except Exception:  # a hook must never break the agent's session
        return 0
    if os.environ.get("CHECKAGENT_HOOK_LOG"):   # bench bookkeeping: one line per hook call
        with open(os.environ["CHECKAGENT_HOOK_LOG"], "a", encoding="utf-8") as f:
            f.write(json.dumps({"tool": ev.get("tool_name"), "light": v and v["light"], "state": v and v["state"]}) + "\n")
    if not v:
        return 0
    rule = active_rule(v)
    if v["light"] == "green" and not rule:
        return 0
    sid = hashlib.sha1(str(ev.get("session_id") or ev.get("transcript_path") or "").encode()).hexdigest()[:16]
    now = rule.get("now") if rule else None
    if now:    # a loop: speak at the first hit, then again only when the count passes a step in SPEAK_AT
        level = max((n for n in SPEAK_AT if n <= now["count"]), default=now["count"])
        mark = f"{rule['id']}|{now['key']}|{level}".replace("\n", " ")
    else:
        mark = f"{v['light']}|{v['state']}|{rule['id'] if rule else ''}"
    SEEN.mkdir(exist_ok=True)
    f = SEEN / sid
    said = f.read_text(encoding="utf-8").splitlines() if f.exists() else []
    if mark in said if now else said[-1:] == [mark]:
        return 0
    f.write_text("\n".join([*said, mark][-200:]), encoding="utf-8")
    _say(compact_check(v))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
