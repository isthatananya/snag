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
                                 script), view/search (cat, grep, ...), else other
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

from ..grammar import _PYTHON, _SEARCH, _TEST_RUNNER, _VIEW, is_test_path
from .base import Adapter, Step, error_line, error_signature, fail_count, failed_tests, output_error, relative_target

TYPE_CHECKING = False
if TYPE_CHECKING:
    from pathlib import Path

SEARCH_TOOLS = {"Grep", "Glob", "LS"}
VIEW_TOOLS = {"Read", "NotebookRead"}
EDIT_TOOLS = {"Edit", "MultiEdit", "Write", "NotebookEdit"}
_VIEW_SH = re.compile(r"^(sed\s+-n|type|Get-Content)\b")


# Below: what live agents run and SWE-agent didn't. The graphs were built without it, so it isn't in the grammar.
_ENV = re.compile(r"^(?:env\s+)?(?:[A-Za-z_]\w*=(?:\"[^\"]*\"|'[^']*'|[^\s\"'])*\s+)+")
_UV = re.compile(r"^uv\s+run(?:\s+(?:(?:--with|--python|-p|--extra|--group|--project|--directory|--package|--env-file)\s+[^\s-]\S*|-\S+))*\s+")
_PY_FILE = re.compile(r"^[^\s-]\S*\.py(?=\s|$)")
_PY_EXE = re.compile(r"^(?:&\s*)?['\"]?(?:[^\s'\"]*[\\/])?(python3?(?:\.\d+)?|py)(?:\.exe)?['\"]?(?=\s|$)", re.I)
_FLAGS = r"(?:\s+(?:(?:--prefix|--filter|--cwd|--dir|--workspace|-C|-F|-w|workspace)\s+[^\s-]\S*|-\S+))*"
_NPM = r"(?:npm|pnpm|yarn|bun)(?:\.cmd|\.exe)?" + _FLAGS
_TESTS = re.compile(
    _NPM + r"\s+(?:run\s+)?test(?::\S+)?(?=\s|$)"
    r"|(?:(?:(?:npx|bunx)(?:\.cmd)?|node)" + _FLAGS + r"\s+|" + _NPM + r"\s+(?:(?:exec|run|dlx|x)" + _FLAGS + r"\s+)?)?(?:\S*[\\/])?(?:vitest|jest)(?:\.cmd|\.m?js)?(?=\s|$)"
    r"|cargo(?:\s+[+-]\S+)*\s+test(?=\s|$)"
    r"|go\s+test(?=\s|$)"
    r"|(?:\S*[\\/])?mvnw?(?:\.cmd)?(?:\s+[^\s|;&]+)*?\s+test(?=\s|$)")
_TEST_FILE = re.compile(r"\.(?:test|spec)\.[^/]+$|(?:^|/)__tests__/|_test\.go$")


def is_test_file(path: str) -> bool:
    return is_test_path(path) or bool(_TEST_FILE.search(path.lower().replace("\\", "/")))


def bare(cmd: str) -> str:
    """One command without what comes before it: "FOO=1 uv run .venv/bin/python x.py" -> "python x.py"."""
    cmd = _ENV.sub("", cmd.strip())
    m = _UV.match(cmd)
    if m:
        cmd = cmd[m.end():]
        cmd = "python " + cmd if _PY_FILE.match(cmd) else cmd
    return _PY_EXE.sub("python", cmd)


# Commands that can name a test runner without running it: "git diff src/tox/a.py", "pip install pytest"
_MENTIONS = re.compile(r"(?:xargs (?:-\S+ )*)?(?:git|e?grep|rg|cat|sed|awk|ls|find|head|tail|wc|nl|diff|which|type|command|echo|printf|cp|mv|rm|mkdir|touch|chmod"
                       r"|(?:python3? -m )?pip3?|uv (?:pip|add|sync)|apt(?:-get)?|conda|brew)(?=\s|$)")
_IN_QUOTES = re.compile(r"(?<!c )(?:'[^'\n]*'|\"[^\"\n]*\")")       # not after "bash -c ", which runs what it quotes


def runs_tests(line: str) -> bool:
    line = _IN_QUOTES.sub(lambda q: re.sub(r"[|;&]", " ", q[0]), line)
    parts = [bare(p) for p in re.split(r"&&|[|;]", line)]
    return any((_TEST_RUNNER.search(p) or _TESTS.match(p)) and not _MENTIONS.match(p) for p in parts)


def bash_action(cmd: str) -> str:
    first = cmd.strip().split("\n", 1)[0].strip()
    last = bare(re.split(r"&&|;", first)[-1])        # "cd repo && python a.py": look at the last command
    if runs_tests(first):
        return "run_tests"
    if _PYTHON.match(last):
        return "run_repro"
    if _VIEW.match(last) or _VIEW_SH.match(last):
        return "view"
    if _SEARCH.match(last):
        return "search"
    return "other"


# Edits made by a command instead of an edit tool. Missed, a run that changed files is told it changed none.
_HEREDOC = re.compile(r"(<<-?[ \t]*['\"]?(\w+)['\"]?[^\n]*)\n(.*?)(?:\n[ \t]*\2(?=\s|$)|$(?![\s\S]))", re.S)
_QUOTED = re.compile(r"'[^']*'|\"(?:\\.|[^\"\\])*\"")
_AT = r"(?:^|[\n;&|(])[ \t]*"
_SED_I = re.compile(_AT + r"(?:sed|perl)(?:[ \t]+-\S+)*?[ \t]+-[A-Za-z]*i\S*([^\n;&|]*)")
_TO_FILE = re.compile(_AT + r"(?:(?:cat|echo|printf)\b[^\n;&|>]*?(?<![\d&])(>>?)|tee((?:[ \t]+-a)?))[ \t]*([^\s;&|<>]+)")
_PATCHED = re.compile(_AT + r"(?:apply_patch\b|git[ \t]+apply\b(?![^\n]*--(?:check|stat))|patch[ \t]+-)")
_PATCH_PATH = re.compile(r"^\*\*\* (Add|Update|Delete) File: (.+?)\s*$|^\+\+\+ b/(\S+)", re.M)
_PY_RUN = re.compile(r"(?:^|[\s/])python3?(?:\.\d+)?(?:[ \t]+-)?[ \t]*(?:<<|-c\b)")
_PY_OPEN = re.compile(r"\bopen\(\s*[rf]?['\"]([^'\"\n]+)['\"]\s*,\s*(?:mode=)?['\"][wa]")
_PY_WRITE = re.compile(r"\.write_(?:text|bytes)\(|\bopen\([^)\n]*,\s*(?:mode=)?['\"][wa]")
_PY_PATH = re.compile(r"\bPath\(\s*[rf]?['\"]([^'\"\n]+)['\"]")
_CD = re.compile(r"\s*cd[ \t]+([^\s;&|]+)")
_SCRATCH = re.compile(r"/(?:tmp|dev|usr|etc|var|private|root|proc)/")


def shell_edit(cmd: str, root: str | None = None) -> tuple[str, str] | None:
    """("create" or "edit", path) when a command writes a file in the repo. The path is "" when it isn't
    clear or there are several. Files outside the repo and test runs don't count."""
    if not any(w in cmd for w in ("-i", ">", "tee", "apply", "patch", "write_", "open(")):
        return None
    scripts = [m.group(3) for m in _HEREDOC.finditer(cmd)]
    shell = _HEREDOC.sub(r"\1", cmd)
    bare_shell = _QUOTED.sub("''", shell)
    if any(map(runs_tests, bare_shell.split("\n"))):
        return None
    found: list[tuple[str, str]] = []
    for m in _SED_I.finditer(bare_shell):
        names = [w for w in m.group(1).split() if w != "''" and not w.startswith("-")]
        found += [("edit", w) for w in names] or [("edit", "")]
    for m in _TO_FILE.finditer(_QUOTED.sub(lambda q: q[0][1:-1] if re.fullmatch(r"[\w./+@$-]+", q[0][1:-1]) else "''", shell)):
        if not m.group(3).startswith("$"):          # mostly "$(mktemp -d)/x"
            found.append(("edit" if m.group(1) == ">>" or (m.group(2) or "").strip() else "create", m.group(3)))
    if _PATCHED.search(bare_shell):
        found += [("create" if k == "Add" else "edit", a or b) for k, a, b in _PATCH_PATH.findall(cmd)] or [("edit", "")]
    if _PY_RUN.search(shell):
        for code in scripts or [shell]:
            if _PY_WRITE.search(code):
                files = [] if "tempfile" in code else _PY_OPEN.findall(code) + _PY_PATH.findall(code) or [""]
                found += [("edit", f) for f in files]
    here = (str(root).replace("\\", "/").rstrip("/") + "/") if root else None
    moved = _CD.match(shell)            # "cd /tmp && cat > a.py" writes /tmp/a.py

    def outside(f: str) -> bool:
        if moved and f and not f.startswith("/"):
            f = f"{moved.group(1).rstrip('/')}/{f}"
        if f.startswith("/") and here:
            return not f.startswith(here)           # the repo itself can be in /tmp
        return bool(_SCRATCH.match(f)) or "tmp" in f.lower().split("/")[0]

    found = [(k, f) for k, f in found if not outside(f)]
    if not found:
        return None
    kinds, paths = {k for k, _ in found}, {f for _, f in found}
    path = paths.pop() if len(paths) == 1 else ""
    return ("create" if kinds == {"create"} and path else "edit"), "" if re.search(r"[$`*'\"]", path) else path


# what Claude Code writes as the result when the user says no to a call, or stops it
_BACKGROUND = re.compile(r"Command running in background with ID: ")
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
    pending: dict[str, Step] = {}
    order: list[str] = []
    seen_msg_tokens: set[str] = set()
    checks, cwd, result = 0, None, {}

    def edited(name: str, path: str) -> str:
        rel = path.rsplit("/", 1)[-1]
        is_known = any(f and (path == f or path.endswith("/" + f)) for f in known)
        if name == "Write" and not is_known and rel not in created:
            created.add(rel)
            act = "create"
        else:
            act = "edit_test" if path and (is_test_file(path) or rel in created) else "edit"
        known.add(path)
        return act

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
                act, target, cmd = "", "", ""
                if name in SEARCH_TOOLS:
                    act, target = "search", str(inp.get("pattern") or inp.get("path") or "")[:80]
                elif name in VIEW_TOOLS:
                    path = str(inp.get("file_path") or inp.get("notebook_path") or "").replace("\\", "/")
                    act, target = "view", relative_target(path, cwd)
                    known.add(path)
                elif name in EDIT_TOOLS:
                    path = str(inp.get("file_path") or inp.get("notebook_path") or "").replace("\\", "/")
                    act, target = edited(name, path), relative_target(path, cwd)
                elif name == "Bash":
                    cmd = str(inp.get("command", ""))
                    act, target = bash_action(cmd), cmd.strip().split("\n", 1)[0][:80]
                    wrote = shell_edit(cmd, cwd) if act != "run_tests" else None
                    if wrote:
                        name, path = ("Write" if wrote[0] == "create" else "Edit"), wrote[1]
                        act, target = edited(name, path), relative_target(path, cwd)
                if not act or b["id"] in pending:
                    continue
                tok = None
                mid = msg.get("id")
                usage = msg.get("usage") or {}
                if mid and mid not in seen_msg_tokens and usage.get("output_tokens") is not None:
                    seen_msg_tokens.add(mid)
                    tok = int(usage["output_tokens"])
                raw = f"{name} {json.dumps(inp, ensure_ascii=False)}"[:300]
                pending[b["id"]] = Step(action=act, target=target, raw=raw, tokens=tok, command=cmd)
                order.append(b["id"])
            elif b.get("type") == "tool_result" and b.get("tool_use_id") in pending:
                s = pending[b["tool_use_id"]]
                txt = result_text(b.get("content"))
                if s.action in ("run_tests", "run_repro") and _BACKGROUND.match(txt):
                    s.action = "other"          # it has only started: not a pass
                if b.get("is_error"):
                    s.error = not _DECLINED.match(txt)
                else:       # a read, a search or an edit that worked can show an error message; only a command can hide one
                    s.error = s.action not in ("view", "search", "create", "edit", "edit_test") and output_error(txt)
                s.error_sig = error_signature(txt, cwd) if s.error else None
                s.error_line = error_line(txt, cwd) if s.error else None
                s.fails = fail_count(txt) if s.error else None
                s.failed_tests = failed_tests(txt) if s.error else ()
    steps = [pending[i] for i in order]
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
