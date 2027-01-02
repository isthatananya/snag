"""One step schema for every agent.

An adapter turns an agent's log into a list of `Step`s. Everything downstream
(the state grammar, the atlas check, the rulebook, the report, the RL reward)
reads only `Step`s, so supporting a new agent means writing one adapter.

    action     one of checkagent.grammar.ACTIONS
    target     what the step acted on, repo-relative (a file, a script, a search
               pattern); never an absolute path
    error      the step's output showed an error (traceback, failing tests,
               rejected edit, tool error)
    raw        a short excerpt of the command or tool call, for display only
    tokens     tokens the agent spent on this step, if the log records them
    error_sig  a short stable hash of error_line (same error -> same sig), used by
               rules such as CA003 error echo; None when no error could be named
    error_line the line that names the error, readable: shortened, no absolute paths
    fails      how many tests failed, when the output says
    failed_tests  their names, when the output has them
    command    the whole shell command, when the step ran one. `raw` is cut short
               and can hold more than the command (Claude Code's description)
"""
from __future__ import annotations

import re
from functools import lru_cache

from ..grammar import ACTIONS, has_error, walk_actions

TYPE_CHECKING = False       # as in typing, without importing it
if TYPE_CHECKING:
    from pathlib import Path


class Step:
    def __init__(self, action: str, target: str = "", error: bool = False, raw: str = "", tokens: int | None = None,
                 error_sig: str | None = None, error_line: str | None = None, command: str = "", fails: int | None = None,
                 failed_tests: tuple[str, ...] = ()):
        if action not in ACTIONS:
            raise ValueError(f"unknown action {action!r}")
        self.action, self.target, self.error, self.raw, self.tokens = action, target, error, raw, tokens
        self.error_sig, self.error_line, self.command = error_sig, error_line, command
        self.fails, self.failed_tests = fails, failed_tests

    def __eq__(self, other):
        return vars(self) == vars(other) if isinstance(other, Step) else NotImplemented

    __hash__ = None         # mutable

    def __repr__(self) -> str:
        return f"Step({', '.join(f'{k}={v!r}' for k, v in vars(self).items())})"

    @property
    def token(self) -> str:
        """Compact form used by the grammar: action, plus "!" if it errored."""
        return self.action + ("!" if self.error else "")

    def to_dict(self) -> dict:
        return dict(vars(self))


class Adapter:
    """Interface: say whether a file is yours, and parse it into Steps."""
    name = "base"

    def detect(self, path: Path) -> bool:          # pragma: no cover - interface
        raise NotImplementedError

    def parse(self, path: Path) -> list[Step]:     # pragma: no cover - interface
        raise NotImplementedError


def tokens(steps: list[Step]) -> list[str]:
    return [s.token for s in steps]


def state_keys(steps: list[Step]) -> list[str]:
    return walk_actions(tokens(steps))


_ANSI = re.compile(r"\x1b\[[0-9;?]*[A-Za-z]")
_ZERO = re.compile(r"(?<![\d.,])0 (?:failed|errors?)\b", re.I)
_FAIL_LINE = re.compile(r"^\s*--- FAIL: |^INTERNALERROR> ", re.M)


def output_error(text: str) -> bool:
    """The grammar's has_error, minus counts of zero ("12 passed, 0 failed"), plus Go's "--- FAIL: TestAdd" and a crashed pytest,
    which "| tail" turns into exit 0. For live agents' logs only: the graphs were built with has_error, so the SWE-agent
    adapter keeps it."""
    return has_error(_ZERO.sub("", text or "")) or bool(_FAIL_LINE.search(text or ""))


_FAILS = re.compile(r"\b(\d+) (?:failed|failing|fail|errors?)\b|\b(?:failures|errors)[=:] ?(\d+)", re.I)


def fail_count(text: str) -> int | None:
    """How many tests failed, from the last summary line that has failures. Go prints none: count its failed tests."""
    for line in reversed((text or "").splitlines()):
        n = sum(int(a or b) for a, b in _FAILS.findall(line))
        if n:
            return n
    return len(re.findall(r"^--- FAIL: ", text or "", re.M)) or None


_ERR_LINE = re.compile(r"^[^\S\n]*(?:E\s+)?([\w.]*(?:Error|Exception|Failure|Warning)\b.*)$", re.M)
_ANY_ERR = re.compile(r"^.*(?:error|failed|not found|no such file|rejected|traceback|--- fail: ).*$", re.M | re.I)


# Lines that name a failing test, for the runners the adapters know. Group 1 is the name.
_TEST_NAMES = re.compile("|".join((
    r"^FAILED (\S+::.+?)(?: - .*)?$", r"^ERROR (\S+\.py\S*)(?: - .*)?$", r"^_{3,} (?:ERROR (?:at \w+ of|collecting) )?(\S.*?) _{3,}$",    # pytest
    r"^(?:FAIL|ERROR): (\w+ \(.+\))$",                                                      # unittest
    r"^\s*FAIL\s+(\S+\.(?:test|spec)\.\w+ > .+)$", r"^\s*\u25cf (.+ \u203a .+)$",             # vitest, jest
    r"^\s*[\u00d7\u2715\u2717\u2716] (.+?)(?:\s+\(?[\d.]+ ?m?s\)?)?$", r"^\s*not ok \d+ - (.+)$",
    r"^\(fail\) (.+?)(?: \[[\d.]+ ?m?s\])?$", r"^\s*--- FAIL: (\S+)", r"^test (\S+) \.\.\. FAILED$",    # bun, go, cargo
    r"^\[ERROR\]\s+([\w.$]+\.\w+):\d+\b.*$", r"^\[ERROR\]\s+(?!Tests )(\S+).*<<< (?:FAILURE|ERROR)!.*$")), re.M)     # maven
_TEST_FILES = re.compile(r"^\s*FAIL\s+(\S*(?:\.(?:test|spec)\.|__tests__/)\S*).*$", re.M)      # all that is known when a file won't load
# A line made only of these words says that something failed, not what
_FILLER = frozenset("""a above aborting all an and are at been build code collected collecting collection command completed details due during encountered
    err error errors exit exited failed failing fail failure failures files filtered finished fixed for found have ignored in interrupted is items lib
    make measured more npm occurred of on out pass passed pending pnpm previous process remaining rerun result run s see short skipped snapshots
    status suite suites summary test tests the there time to todo total was were warning warnings while with xfailed xpassed yarn elapsed""".split())
_SWE_EDIT = "Your proposed edit has introduced new syntax error"          # SWE-agent; what was wrong comes below it


_LONG = 500                 # no runner prints a test's name on a longer line, and matching one is slow


def failed_tests(text: str) -> tuple[str, ...]:
    """The names of the failing tests in an output, in order."""
    lines = [x for x in _ANSI.sub("", text or "").splitlines() if len(x) <= _LONG]
    found = ([next(filter(None, m.groups())) for m in map(_TEST_NAMES.match, lines) if m]
             or [m.group(1) for m in map(_TEST_FILES.match, lines) if m])
    return tuple(dict.fromkeys(" ".join(x.replace("\\", "/").split()) for x in found))


def _generic(line: str) -> bool:
    return line.startswith(_SWE_EDIT) or all(w in _FILLER for w in re.findall(r"[a-z]+", re.sub(r"\d[\d.,]*\s*m?s\b", "", line.lower())))


def _specific(text: str, start: int, end: int) -> str | None:
    """The line at start:end if it says what went wrong. A heading ("Extension error:") takes the next line along."""
    line = re.sub(r"</?tool_use_error>", "", text[start:end]).strip()
    if "traceback (most recent call last)" in line.lower():
        # exceptions not named *Error (ImproperlyConfigured, SystemExit): take the line the traceback ends with
        tail = text[text.lower().rindex("traceback (most recent call last)"):].splitlines()[1:]
        return next((x.strip() for x in tail if re.match(r"[A-Za-z_][\w.]*(?::\s|$)", x)), None)
    if line.startswith("FAILED ") and " - " in line:            # pytest: the message comes after the name
        line = line.split(" - ", 1)[1].strip()
    elif len(line) <= _LONG and (_TEST_NAMES.match(line) or _TEST_FILES.match(line)):
        return None
    if line.endswith(":") and len(line.split()) <= 4 and not line[0].isdigit():      # not "12: except X:"; longer ones already say what it is
        m = re.compile(r"\s*(?:E\s+)?(\S.*)").match(text, end)
        below = m.group(1).strip() if m else ""
        if below and not _generic(below) and not _TEST_NAMES.match(below[:_LONG]):
            return below if _generic(line) else f"{line} {below}"
        return line if re.fullmatch(r"[\w.]*\w(?:Error|Exception|Failure|Warning):", line) else None
    return None if _generic(line) else line


@lru_cache(maxsize=1)       # asked twice for each output: to show it, and to compare it
def _pick_error_line(text: str) -> str | None:
    """What went wrong, in the output's own words, or None when it only says that something did."""
    found = [m.span(1) for m in reversed(list(_ERR_LINE.finditer(text)))]
    for span in found:
        line = _specific(text, *span)
        if line:
            return line
    for m in _ANY_ERR.finditer(text):
        if _ANY_ERR.search(_ZERO.sub("", m.group(0))):      # "12 passed, 0 failed" is not what went wrong
            line = _specific(text, *m.span())
            if line:
                return line
    return None


def says_only_that_it_failed(text: str) -> bool:
    """There are lines about a failure, but none says what failed."""
    return bool(_ANY_ERR.search(text) or fail_count(text) or failed_tests(text))


_ABS_PATH = (        # compiled on first use (re caches it): most hook calls have no error
    r"(?P<url>\b(?!file:)[A-Za-z][\w+.-]+://[^\s'\"]+)"               # a URL is not a local path
    r"|(?P<q>['\"])(?:file://)?(?P<quoted>(?:[A-Za-z]:)?[\\/][^'\"\n]*)(?P=q)"  # quoted: may hold spaces
    r"|(?<![\w.])(?:file://)?(?P<win>[A-Za-z]:\\+(?:[^\\/:*?\"'<>|\n]+\\+)*[^\\/:*?\"'<>|\s]*)"
    r"|(?<![\w.])(?:file://)?(?P<plain>(?:[A-Za-z]:/|/|\\\\)[\w.@+~-]+(?:[\\/]+[\w.@+~-]+)*[\\/]?)")


def error_line(text: str, root: str | None = None, limit: int | None = 110) -> str | None:
    """The line that names the error, for showing to the agent. error_signature hashes all of it (no limit).

    Paths under `root` become repo-relative; any other absolute path is cut to the file name.
    """
    text = re.sub(r"^INTERNALERROR> ?", "", _ANSI.sub("", text or "").replace("\r", ""), flags=re.M)
    line = _pick_error_line(text)
    if not line:
        return None
    if root:
        r = re.escape(str(root).replace("\\", "/").rstrip("/")).replace("/", r"[\\/]+")
        line = re.sub(r"(?<![\w.])" + r + r"[\\/]+(?=[\w.])", "", line, flags=re.I)

    def short(m):
        if m["url"]:
            return m["url"]
        p = m["quoted"] or m["win"] or m["plain"]
        name = re.split(r"[\\/]+", p.rstrip("\\/"))[-1] or p      # a bare "/" stays
        return f"{m['q']}{name}{m['q']}" if m["q"] else name

    line = " ".join(re.sub(_ABS_PATH, short, line).split())
    return line if not limit or len(line) <= limit else line[:limit - 3].rstrip() + "..."


def same_error(line: str | None) -> str:
    """What makes two errors the same: names and quoted values count, numbers and addresses don't."""
    return re.sub(r"0x[0-9a-f]+|\d+", "#", (line or "").lower())


def error_signature(text: str, root: str | None = None) -> str | None:
    """Stable short hash of error_line, the one definition of "the same error": `report`, the live hook and
    `rules eval` all match on it, through error_keys. No module named 'a' and No module named 'b' are two errors."""
    line = error_line(text, root, limit=None)
    if not line:
        return None
    import hashlib
    return hashlib.sha1(same_error(line).encode()).hexdigest()[:10]


def error_keys(step) -> list[tuple]:
    """What a step's error can repeat: its message, for each failing test when the tests are named.
    Empty when neither is known: that error is never a repeat."""
    sig, tests = getattr(step, "error_sig", None), getattr(step, "failed_tests", ())
    return [(sig, t) for t in tests or (None,)] if step.error and (sig or tests) else []


def relative_target(path: str, root: str | None = None) -> str:
    """Repo-relative form of a path; never absolute.

    With a known root (Claude Code's cwd), strip it. SWE-agent paths look like
    /<repo>/pkg/mod.py: drop the leading /<repo>/. Anything else absolute keeps
    only its last two parts.
    """
    p = str(path or "").strip().strip("'\"").replace("\\", "/")
    if not p:
        return ""
    if root:
        r = str(root).replace("\\", "/").rstrip("/") + "/"
        if p.lower().startswith(r.lower()):
            return p[len(r):]
    if re.match(r"^[A-Za-z]:/", p) or p.startswith("~"):
        return "/".join(p.split("/")[-2:])
    if p.startswith("/"):
        parts = [x for x in p.split("/") if x]
        return "/".join(parts[1:]) if len(parts) > 1 else (parts[0] if parts else "")
    return p
