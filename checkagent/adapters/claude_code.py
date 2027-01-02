"""Claude Code adapter.

Reads Claude Code session logs, either the files Claude Code keeps at
~/.claude/projects/<project>/<session>.jsonl or `claude -p --output-format
stream-json` output. Both are JSON lines whose `message.content` holds
`tool_use` and `tool_result` blocks.

Tool -> action:
  Grep, Glob, LS                 search
  Read, NotebookRead             view
  Write (to a file not seen yet) create
  Edit, MultiEdit, NotebookEdit,
  Write (to a known file)        edit, or edit_test for test files and files
                                 the agent created itself (scratch scripts)
  Bash                           run_tests (pytest, npm test, go test, ...), run_repro (runs a
                                 script), view/search (cat, grep, ...), else other: see commands.py.
                                 A command that edits files (sed -i, a heredoc, a short
                                 Python script) is an edit or create step, and a second
                                 step for the tests it runs after that: see shell.py
  end of session                 submit
Other tools (TodoWrite, Task, WebFetch, ...) are not environment actions and
are skipped, as are subagent (sidechain) events and the agent's own
mcp__checkagent calls (counted as checks).

error = the tool_result has is_error, or its text shows a traceback, failing
tests or another error. A read, a search or an edit that worked is never an error,
whatever the text says, and neither is a call the user declined. Same rules as site/parse.js;
tests/test_adapters.py checks both agree on the bench transcripts.
"""
from __future__ import annotations

import json
import os
import re

from ..grammar import is_test_path
from .base import Adapter, Step, error_line, error_signature, fail_count, failed_tests, relative_target
from .commands import call_action, call_outcome
from .shell import is_temp, read_commands, shell_writes, write_failed

TYPE_CHECKING = False
if TYPE_CHECKING:
    from pathlib import Path

SEARCH_TOOLS = {"Grep", "Glob", "LS"}
VIEW_TOOLS = {"Read", "NotebookRead"}
EDIT_TOOLS = {"Edit", "MultiEdit", "Write", "NotebookEdit"}

_TEST_FILE = re.compile(r"\.(?:test|spec)\.[^/]+$|(?:^|/)__tests__/|_test\.go$")


def is_test_file(path: str) -> bool:
    return is_test_path(path) or bool(_TEST_FILE.search(path.lower().replace("\\", "/")))


def bash_action(cmd: str) -> str:
    return call_action(read_commands(cmd))[0] or "other"


class ShellCall:
    """One shell call as steps. Mostly that is one step. A call that edits files gives an edit step, and a second one
    if it then runs tests or a script: "sed -i ... && pytest" -> edit, run_tests. Something else that fails after the
    edit (a build) gives a second step too, so that its error is not taken for a rejected edit."""

    def __init__(self, cmd: str, cwd: str | None, known: set, created: set, commands: list):
        self.cmd, self.cwd = cmd, cwd
        self.label = cmd.strip().split("\n", 1)[0][:80]
        self.writes, self.rest, self.chained, self.tool = shell_writes(cmd, cwd)
        self.runs = self.rest if self.writes else commands
        then = call_action(self.runs)[0]
        if not self.writes:
            self.steps = [self._step(then or "other")]
            return
        acts = {}
        for path, new in self.writes:
            rel = path.rsplit("/", 1)[-1]
            seen = any(f and (path == f or path.endswith("/" + f)) for f in known)
            if new and not seen and rel not in created:
                act = "create"
                created.add(rel)
            else:
                act = "edit_test" if is_test_file(path) or rel in created or is_temp(path, cwd) else "edit"
            acts.setdefault(act, relative_target(path, cwd))
            if path:
                known.add(path)
        act = next(a for a in ("edit", "edit_test", "create") if a in acts)         # one call, one edit step
        self.steps = [Step(action=act, target=acts[act], command=cmd)]
        if then in ("run_tests", "run_repro"):
            self.steps.append(self._step(then))

    def _step(self, action: str) -> Step:
        return Step(action=action, target=self.label, command=self.cmd)

    def finish(self, text: str, failed: bool, declined: bool = False) -> None:
        """`failed`: the call as a whole did, by its exit code."""
        first = self.steps[0]
        if declined:
            del self.steps[1:]
            return
        broke, after = False, text
        if self.writes:
            broke, after = write_failed(text, self.tool, [p for p, _ in self.writes], self.rest)
            mark(first, broke or failed and not self.rest, text, self.cwd)
            if broke and self.chained:          # what came after it never ran
                del self.steps[1:]
                return
        done = call_outcome(self.runs, None if broke else failed, after)
        if self.writes:         # after an edit, only tests, a script or a failure is a step of its own
            done = [(act, err) for act, err in done if act in ("run_tests", "run_repro") or act == "other" and err]
        edit = self.steps[:1] if self.writes else []
        ran = self.steps[len(edit):]
        for i, (act, err) in enumerate(done):
            if i == len(ran):
                ran.append(self._step(act))
            ran[i].action = act
            mark(ran[i], err, after, self.cwd)
        self.steps = edit + ran[:len(done)]


def mark(s: Step, error: bool, text: str, cwd: str | None) -> None:
    s.error = error
    s.error_sig = error_signature(text, cwd) if error else None
    s.error_line = error_line(text, cwd) if error else None
    s.fails = fail_count(text) if error else None
    s.failed_tests = failed_tests(text) if error else ()


# what Claude Code writes as the result when the user says no to a call, or stops it
_DECLINED = re.compile(r"\s*(?:The user doesn't want to (?:proceed with this tool use|take this action)|\[Request interrupted by user)")


def result_text(content) -> str:
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        return "\n".join(c.get("text", "") for c in content if isinstance(c, dict))
    return ""


def parse_events(lines, initial_files=(), end_with_submit: bool = True) -> tuple[list[Step], dict]:
    """JSON lines -> (Steps, stats). `initial_files`: repo files known at the start, if any."""
    known = {str(f).replace("\\", "/") for f in initial_files}
    created: set[str] = set()
    pending: dict[str, Step | ShellCall] = {}
    order: list[str] = []
    seen_msg_tokens: set[str] = set()
    checks, cwd, result = 0, None, {}
    for line in lines:
        line = line.strip() if isinstance(line, str) else line
        if not line or (isinstance(line, str) and not line.startswith("{")):
            continue
        ev = json.loads(line) if isinstance(line, str) else line
        if ev.get("type") == "result":
            result = ev
            continue
        if ev.get("isSidechain") or ev.get("parent_tool_use_id"):
            continue
        if ev.get("type", "user") not in ("user", "assistant"):       # api-request-blob repeats earlier calls
            continue
        cwd = cwd or ev.get("cwd")
        msg = ev.get("message") or {}
        content = msg.get("content")
        if not isinstance(content, list):
            continue
        for b in content:
            if not isinstance(b, dict):
                continue
            if b.get("type") == "tool_use":
                name, inp = b.get("name", ""), b.get("input") or {}
                if name.startswith("mcp__checkagent"):
                    checks += 1
                    continue
                act, target = "", ""
                if name in SEARCH_TOOLS:
                    act, target = "search", str(inp.get("pattern") or inp.get("path") or "")[:80]
                elif name in VIEW_TOOLS:
                    path = str(inp.get("file_path") or inp.get("notebook_path") or "").replace("\\", "/")
                    act, target = "view", relative_target(path, cwd)
                    known.add(path)
                elif name in EDIT_TOOLS:
                    path = str(inp.get("file_path") or inp.get("notebook_path") or "").replace("\\", "/")
                    rel = path.rsplit("/", 1)[-1]
                    is_known = any(f and (path == f or path.endswith("/" + f)) for f in known)
                    if name == "Write" and not is_known and rel not in created:
                        created.add(rel)
                        act = "create"
                    elif is_test_file(path) or rel in created:
                        act = "edit_test"
                    else:
                        act = "edit"
                    target = relative_target(path, cwd)
                    known.add(path)
                elif name == "Bash":
                    act = "shell"
                if not act or b["id"] in pending:
                    continue
                tok = None
                mid = msg.get("id")
                usage = msg.get("usage") or {}
                if mid and mid not in seen_msg_tokens and usage.get("output_tokens") is not None:
                    seen_msg_tokens.add(mid)
                    tok = int(usage["output_tokens"])
                raw = f"{name} {json.dumps(inp, ensure_ascii=False)}"[:300]
                if act == "shell":
                    cmd = str(inp.get("command", ""))
                    s = ShellCall(cmd, cwd, known, created, read_commands(cmd))
                    s.steps[0].tokens, s.raw = tok, raw
                else:
                    s = Step(action=act, target=target, raw=raw, tokens=tok)
                pending[b["id"]] = s
                order.append(b["id"])
            elif b.get("type") == "tool_result" and b.get("tool_use_id") in pending:
                s = pending[b["tool_use_id"]]
                txt = result_text(b.get("content"))
                failed = bool(b.get("is_error"))
                declined = failed and bool(_DECLINED.match(txt))
                if isinstance(s, ShellCall):
                    s.finish(txt, failed, declined)
                else:       # a read, a search or an edit that worked can show any text
                    mark(s, failed and not declined, txt, cwd)
    steps = []
    for call in map(pending.get, order):
        if isinstance(call, ShellCall):
            for s in call.steps:
                s.raw = call.raw
            steps += call.steps
        else:
            steps.append(call)
    if end_with_submit:
        steps.append(Step(action="submit", raw="(end of session)"))
    usage = result.get("usage") or {}
    stats = {"checks": checks, "turns": result.get("num_turns"), "cost_usd": result.get("total_cost_usd"),
             "input_tokens": (usage.get("input_tokens") or 0) + (usage.get("cache_read_input_tokens") or 0)
             + (usage.get("cache_creation_input_tokens") or 0),
             "output_tokens": usage.get("output_tokens") or 0, "result_subtype": result.get("subtype"), "cwd": cwd}
    return steps, stats


def projects_dir() -> Path:
    from pathlib import Path
    base = os.environ.get("CLAUDE_CONFIG_DIR")
    return (Path(base) if base else Path.home() / ".claude") / "projects"


def project_slug(cwd) -> str:
    """Claude Code names a project folder after its cwd, every non-alphanumeric char -> '-'."""
    from pathlib import Path
    return re.sub(r"[^A-Za-z0-9]", "-", str(Path(cwd).resolve()))


def latest_session(cwd=None) -> Path | None:
    """Newest session file for a working directory (default: the current one)."""
    d = projects_dir() / project_slug(cwd or os.getcwd())
    files = sorted(d.glob("*.jsonl"), key=lambda p: p.stat().st_mtime, reverse=True) if d.is_dir() else []
    return files[0] if files else None


class ClaudeCodeAdapter(Adapter):
    name = "claude-code"

    def detect(self, path: Path) -> bool:
        from pathlib import Path
        path = Path(path)
        if path.suffix != ".jsonl":
            return False
        try:
            with path.open(encoding="utf-8") as f:
                for _, line in zip(range(200), f):
                    if '"tool_use"' in line or '"sessionId"' in line or '"session_id"' in line:
                        return True
        except OSError:
            return False
        return False

    def parse(self, path: Path, initial_files=()) -> list[Step]:
        with open(path, encoding="utf-8") as f:
            return parse_events(f, initial_files)[0]
