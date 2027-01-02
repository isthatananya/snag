"""Pi adapter.

Reads Pi logs, in two shapes, both JSONL:

* Session logs, the files Pi keeps at
  ~/.pi/agent/sessions/--<cwd>--/<timestamp>_<session-id>.jsonl
  (see docs/session-format.md in @earendil-works/pi-coding-agent).
* `--mode json` event streams, as `pi --print --mode json --no-session`
  writes to stdout (the shape `harness-bench` and `run-bench.sh` capture
  as `<run>.events.jsonl`). These have no `type: "message"` entries: the
  work is in `tool_execution_start` / `tool_execution_end` pairs, with
  the assistant message (and its `usage`) in the preceding `message_end`.
  `PiAdapter.parse` dispatches on that difference; `parse_events` alone
  only reads session logs.

Each line is a session entry. Only `type: "message"` entries carry a message,
and entries form a tree via `id` / `parentId`. The active branch is the
chain from the last entry back to the root, so a session that was forked
with /tree reports only the branch that is current, not the abandoned one.

Tool -> action:
  read, grep, find, ls      view / search
  edit                      edit, or edit_test for test files and files
                             the agent created itself (scratch scripts)
  write (to a file not seen yet) create
  write (to a known file)    edit, or edit_test for test files and files
                             the agent created itself
  bash, powershell           run_tests (pytest, npm test, go test, ...),
                             run_repro (runs a script), view/search
                             (cat, grep, ...), else other. powershell
                             (Windows) reuses the bash schema: command, timeout
  end of session             submit
Other tools (MCP tools, tool_search, ...) are not environment actions and
are skipped, as are subagent calls and the agent's own mcp__checkagent calls
(counted as checks).

error = the toolResult has isError, or its text shows a traceback, failing
tests or another error the grammar recognises. A read, a search or an edit
that worked is never an error, whatever the text says. Same rules as the
Claude Code adapter, so the two agree on the same run.
"""
from __future__ import annotations

import json

from .base import (Adapter, Step, error_line, error_signature, fail_count,
                  failed_tests, output_error, relative_target)
from .claude_code import bash_action, is_test_file

TYPE_CHECKING = False
if TYPE_CHECKING:
    from pathlib import Path

SEARCH_TOOLS = {"grep", "find", "ls"}
VIEW_TOOLS = {"read"}
EDIT_TOOLS = {"edit", "write"}
SHELL_TOOLS = {"bash", "powershell"}


EVENT_TYPES = {"agent_start", "agent_end", "agent_settled", "turn_start", "turn_end",
              "message_start", "message_end", "message_update",
              "tool_execution_start", "tool_execution_end", "tool_execution_update"}


def _classify(name, inp, cwd, known, created):
    """Tool name + arguments -> (action, target, command), mutating known/created."""
    if name in SEARCH_TOOLS:
        return "search", str(inp.get("pattern") or inp.get("path") or "")[:80], ""
    if name in VIEW_TOOLS:
        path = str(inp.get("path") or "").replace("\\", "/")
        known.add(path)
        return "view", relative_target(path, cwd), ""
    if name in EDIT_TOOLS:
        path = str(inp.get("path") or "").replace("\\", "/")
        if not path:
            return "other", "", ""
        rel = path.rsplit("/", 1)[-1]
        is_known = any(f and (path == f or path.endswith("/" + f)) for f in known)
        if name == "write" and not is_known and rel not in created:
            created.add(rel)
            act = "create"
        elif is_test_file(path) or rel in created:
            act = "edit_test"
        else:
            act = "edit"
        known.add(path)
        return act, relative_target(path, cwd), ""
    if name in SHELL_TOOLS:
        cmd = str(inp.get("command", ""))
        act, target = bash_action(cmd), cmd.strip().split("\n", 1)[0][:80]
        return act, target, cmd
    return "", "", ""


def _apply_result(step, txt, is_error, cwd):
    """Fill error / error_sig / error_line / fails / failed_tests from a result."""
    if is_error:
        step.error = True
    else:       # a read, a search or an edit that worked can show an error message; only a command can hide one
        step.error = step.action not in ("view", "search", "create", "edit", "edit_test") and output_error(txt)
    step.error_sig = error_signature(txt, cwd) if step.error else None
    step.error_line = error_line(txt, cwd) if step.error else None
    step.fails = fail_count(txt) if step.error else None
    step.failed_tests = failed_tests(txt) if step.error else ()


def _result_text(content) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(c.get("text", "") for c in content if isinstance(c, dict))
    return ""


def _active_branch(entries: list[dict]) -> list[dict]:
    """The chain from the last entry back to the root. File order if the chain is broken."""
    by_id = {e["id"]: e for e in entries if isinstance(e.get("id"), str) and e.get("type") != "session"}
    cur, chain = next(reversed(by_id.values()), None), {}
    while cur and cur["id"] not in chain:
        chain[cur["id"]] = cur
        parent = cur.get("parentId")
        if not parent:
            return list(chain.values())[::-1]
        cur = by_id.get(parent)
    return entries


def _read(lines) -> list[dict]:
    out = []
    for line in lines:
        if isinstance(line, str):
            if not line.strip().startswith("{"):
                continue
            try:
                line = json.loads(line)
            except ValueError:          # the last line of a running session can be half written
                continue
        if isinstance(line, dict):
            out.append(line)
    return out


def parse_events(lines, initial_files=(), end_with_submit: bool = True) -> tuple[list[Step], dict]:
    """JSON lines -> (Steps, stats). `initial_files`: repo files known at the start, if any."""
    entries = _read(lines)
    cwd = next((e.get("cwd") for e in entries if e.get("type") == "session" and e.get("cwd")), None)
    known = {str(f).replace("\\", "/") for f in initial_files}
    created: set[str] = set()
    pending: dict[str, Step] = {}
    order: list[str] = []
    checks = 0
    for ev in _active_branch(entries):
        if ev.get("type") != "message":
            continue
        msg = ev.get("message") or {}
        role = msg.get("role")
        content = msg.get("content")
        if role == "assistant":
            usage = msg.get("usage") or {}
            tok = int(usage["output"]) if usage.get("output") is not None else None
            if not isinstance(content, list):
                continue
            for b in content:
                if not isinstance(b, dict) or b.get("type") != "toolCall":
                    continue
                name, inp = b.get("name", ""), b.get("arguments") or {}
                if name.startswith("mcp__checkagent"):
                    checks += 1
                    continue
                act, target, cmd = _classify(name, inp, cwd, known, created)
                if not act or b.get("id") in pending:
                    continue
                raw = f"{name} {json.dumps(inp, ensure_ascii=False)}"[:300]
                pending[b["id"]] = Step(action=act, target=target, raw=raw, tokens=tok, command=cmd)
                tok = None          # one message's tokens count once, however many calls it makes
                order.append(b["id"])
        elif role == "toolResult" and msg.get("toolCallId") in pending:
            _apply_result(pending[msg["toolCallId"]], _result_text(msg.get("content")), bool(msg.get("isError")), cwd)
    steps = [pending[i] for i in order]
    if end_with_submit:
        steps.append(Step(action="submit", raw="(end of session)"))
    return steps, {"checks": checks, "cwd": cwd}


def parse_json_events(lines, initial_files=(), end_with_submit: bool = True) -> tuple[list[Step], dict]:
    """`--mode json` event stream -> (Steps, stats). Only tool_execution_* pairs
    carry the work, so the duplicate toolResults in `message_end` / `turn_end`
    are ignored. Tokens come from the assistant `message_end` that precedes
    the tool calls, as in the session parser."""
    entries = _read(lines)
    cwd = next((e.get("cwd") for e in entries if e.get("type") == "session" and e.get("cwd")), None)
    known = {str(f).replace("\\", "/") for f in initial_files}
    created: set[str] = set()
    pending: dict[str, Step] = {}
    order: list[str] = []
    checks = 0
    tok = None  # usage.output of the last assistant message_end
    for ev in entries:
        t = ev.get("type")
        if t == "message_end" and isinstance(ev.get("message"), dict) and ev["message"].get("role") == "assistant":
            usage = ev["message"].get("usage") or {}
            tok = int(usage["output"]) if usage.get("output") is not None else None
        elif t == "tool_execution_start":
            name = ev.get("toolName", "")
            inp = ev.get("args") or {}
            if name.startswith("mcp__checkagent"):
                checks += 1
                continue
            act, target, cmd = _classify(name, inp, cwd, known, created)
            if not act or ev.get("toolCallId") in pending:
                continue
            pending[ev["toolCallId"]] = Step(
                action=act, target=target, raw=f"{name} {json.dumps(inp, ensure_ascii=False)}"[:300],
                tokens=tok, command=cmd)
            tok = None
            order.append(ev["toolCallId"])
        elif t == "tool_execution_end" and ev.get("toolCallId") in pending:
            result = ev.get("result") or {}
            _apply_result(pending[ev["toolCallId"]], _result_text(result.get("content")), bool(ev.get("isError")), cwd)
    steps = [pending[i] for i in order]
    if end_with_submit:
        steps.append(Step(action="submit", raw="(end of session)"))
    return steps, {"checks": checks, "cwd": cwd}


class PiAdapter(Adapter):
    name = "pi"

    def detect(self, path: Path) -> bool:
        from pathlib import Path
        path = Path(path)
        if path.suffix != ".jsonl":
            return False
        try:
            with path.open(encoding="utf-8") as f:
                for line in f:
                    if not line.strip():
                        continue
                    try:
                        ev = json.loads(line)
                    except ValueError:
                        return False
                    return ev.get("type") == "session" and "version" in ev
        except OSError:
            return False
        return False

    def parse(self, path: Path, initial_files=(), end_with_submit: bool = True) -> list[Step]:
        with open(path, encoding="utf-8") as f:
            lines = list(f)         # not splitlines(): JSON strings may hold U+2028
        # A --mode json stream starts with a session header too, so detect()
        # cannot tell the two apart; the event types can.
        for line in lines:
            try:
                ev = json.loads(line)
            except ValueError:
                continue
            if isinstance(ev, dict) and ev.get("type") in EVENT_TYPES:
                return parse_json_events(lines, initial_files, end_with_submit=end_with_submit)[0]
        return parse_events(lines, initial_files, end_with_submit=end_with_submit)[0]
