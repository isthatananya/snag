"""Deterministic state grammar for SWE-agent trajectories.

Every AI turn becomes one action type. Every run carries cumulative
milestone flags. The state key is

    R{r}E{e}T{t}P{p}|{action}|X{x}

with no step index, so equivalent states from different runs merge.

Flags (cumulative per run):
  R  reproduced: a script run showed an error before the first source edit
  E  edited a non-test source file
  T  ran a test runner (pytest, unittest, tox, ...)
  P  passing: the latest test/script run after the latest source edit was clean
     (resets to 0 on every new source edit)
  X  the observation after this step was an error/traceback

No model, no randomness: the same trajectory always maps to the same
sequence of state keys.
"""
from __future__ import annotations

import re

ACTIONS = (
    "search", "view", "create", "edit", "edit_test",
    "run_repro", "run_tests", "submit", "other",
)
START = "start"

_BLOCK = re.compile(r"```[^\n`]*\n(.*?)```", re.S)
_BLOCK_INLINE = re.compile(r"```(.*?)```", re.S)
_OPEN_FILE = re.compile(r"\(Open file: ([^)\n]+)\)")
_EDITED_FILE = re.compile(r"\[File: ([^\s\]]+)")

_SEARCH = re.compile(r"^(find_file|search_dir|search_file|grep|egrep|rg|find|ls|tree|locate|which|pwd)(?=\s|$)")
_VIEW = re.compile(r"^(open|goto|scroll_up|scroll_down|cat|head|tail|less|more|nl)(?=\s|$)")
_CREATE = re.compile(r"^(create|touch)(?=\s|$)")
_EDIT = re.compile(r"^(edit|sed\s+-i|insert|append)\b")
_SUBMIT = re.compile(r"^submit(?=\s|$)")
_TEST_RUNNER = re.compile(
    r"(^|\s|/)(pytest|py\.test|tox|nox|nosetests|trial)\b"
    r"|-m\s+(pytest|unittest|nose|twisted\.trial)\b"
    r"|runtests(\.py)?\b|manage\.py\s+test\b|make\s+test\b|setup\.py\s+test\b"
)
_PYTHON = re.compile(r"^(python3?(\.\d+)?|\./\S+\.(py|sh)|bash\s+\S+\.sh|sh\s+\S+\.sh)\b")
_PY_TARGET = re.compile(r"^python3?(?:\.\d+)?\s+(?:-\w+\s+)*([^\s;|&]+)")

# Observation signals. Kept conservative: a traceback, an exception line,
# a failing test summary, a rejected edit, or a shell error.
_ERROR = re.compile(
    r"Traceback \(most recent call last\)"
    r"|^\s*\w*(Error|Exception|Failure)\b[:(]"
    r"|^E\s{2,}\S"
    r"|\b\d+ (failed|errors?)\b"
    r"|^FAILED\b|^FAIL:|^ERROR:"
    r"|Your proposed edit has introduced new syntax error"
    r"|command not found|No such file or directory"
    r"|SyntaxError|AssertionError",
    re.M,
)
_PASS = re.compile(r"\b\d+ passed\b|^OK\b(\s*\(|$)|Ran \d+ tests?.*\n+OK", re.M)
_FAIL = re.compile(r"\b\d+ (failed|errors?)\b|^FAILED\b|^FAIL:|^ERROR:|Traceback \(most recent", re.M)


def is_test_path(path: str) -> bool:
    p = path.lower().replace("\\", "/")
    name = p.rsplit("/", 1)[-1]
    return (
        "/tests/" in p or "/test/" in p or "/testing/" in p
        or p.startswith(("tests/", "test/"))
        or name.startswith("test_") or name.endswith(("_test.py", "_tests.py"))
        or name in ("conftest.py",)
    )


def extract_command(ai_text: str) -> str:
    """The command an AI turn ran: the last fenced block."""
    blocks = _BLOCK.findall(ai_text) or _BLOCK_INLINE.findall(ai_text)
    return blocks[-1].strip() if blocks else ""


def has_error(obs: str) -> bool:
    return bool(_ERROR.search(obs or ""))


def tests_passed(obs: str) -> bool:
    obs = obs or ""
    return bool(_PASS.search(obs)) and not _FAIL.search(obs)


# Plain classes here and in adapters/base.py: importing dataclasses costs the hook more than its own work.
class Step:
    def __init__(self, index: int, command: str, action: str, error: bool, key: str, obs_chars: int, ai_chars: int):
        self.index = index          # 1-based AI turn number
        self.command = command
        self.action = action
        self.error = error          # observation after this action showed an error
        self.key = key              # state key after this step
        self.obs_chars = obs_chars
        self.ai_chars = ai_chars


class Walker:
    """Feeds (command, observation) pairs and tracks milestone flags."""

    def __init__(self):
        self.R = self.E = self.T = self.P = self.X = 0
        self.open_file = ""
        self.created: set = set()
        self.edits_before_repro = False

    def classify(self, cmd: str) -> str:
        c = cmd.strip()
        first_line = c.split("\n", 1)[0].strip()
        if not c:
            return "other"
        if _SUBMIT.match(first_line):
            return "submit"
        if _EDIT.match(first_line):
            target = self.open_file
            if target and (is_test_path(target) or _basename(target) in self.created):
                return "edit_test"
            return "edit"
        if _CREATE.match(first_line):
            return "create"
        if _TEST_RUNNER.search(first_line):
            return "run_tests"
        if _PYTHON.match(first_line):
            m = _PY_TARGET.match(first_line)
            target = m.group(1) if m else ""
            if target and _basename(target) not in self.created and (
                "tests/" in target or "/test/" in target
            ):
                return "run_tests"
            return "run_repro"
        if _VIEW.match(first_line):
            return "view"
        if _SEARCH.match(first_line):
            return "search"
        return "other"

    def step(self, cmd: str, obs: str) -> tuple[str, bool]:
        action = self.classify(cmd)
        err = has_error(obs)
        first_line = cmd.strip().split("\n", 1)[0].strip()
        if action == "create":
            parts = first_line.split()
            if len(parts) > 1:
                self.created.add(_basename(parts[1]))
        if action == "run_repro" and err and not self.E:
            self.R = 1
        if action == "edit":
            if not self.R and not self.E:
                self.edits_before_repro = True
            self.E = 1
            self.P = 0
        if action == "run_tests":
            self.T = 1
        if action in ("run_tests", "run_repro") and self.E:
            # Verification after the latest source edit: clean output = passing.
            self.P = 1 if (tests_passed(obs) or not err) else 0
        self.X = 1 if err else 0
        m = _OPEN_FILE.findall(obs or "")
        if m:
            f = m[-1].strip()
            self.open_file = "" if f == "n/a" else f
        return action, err

    def key(self, action: str) -> str:
        return state_key(self.R, self.E, self.T, self.P, action, self.X)


def state_key(R: int, E: int, T: int, P: int, action: str, X: int) -> str:
    return f"R{R}E{E}T{T}P{P}|{action}|X{X}"


def parse_key(key: str) -> dict:
    if key == START:
        return {"R": 0, "E": 0, "T": 0, "P": 0, "action": START, "X": 0}
    flags, action, x = key.split("|")
    return {"R": int(flags[1]), "E": int(flags[3]), "T": int(flags[5]),
            "P": int(flags[7]), "action": action, "X": int(x[1])}


def describe_key(key: str) -> str:
    """Plain-English reading of a state key, for UIs and the CLI."""
    if key == START:
        return "start of run"
    k = parse_key(key)
    bits = []
    bits.append("reproduced the bug" if k["R"] else "not reproduced")
    bits.append("source edited" if k["E"] else "no source edit yet")
    if k["T"]:
        bits.append("tests passing" if k["P"] else "tests run")
    verb = {
        "search": "just searched", "view": "just viewed a file",
        "create": "just created a file", "edit": "just edited source",
        "edit_test": "just edited a test/script", "run_repro": "just ran a script",
        "run_tests": "just ran tests", "submit": "submitted", "other": "ran a shell command",
    }[k["action"]]
    tail = "last output was an error" if k["X"] else "last output clean"
    return f"{verb}; {', '.join(bits)}; {tail}"


def _basename(p: str) -> str:
    return p.strip().strip("'\"").replace("\\", "/").rsplit("/", 1)[-1]


def walk_messages(messages) -> list[Step]:
    """Map a trajectory (list of {role, text}) to its steps.

    The observation for AI turn i is the next user message.
    """
    msgs = [m for m in messages if m.get("role") in ("ai", "user")]
    w = Walker()
    steps: list[Step] = []
    n = 0
    for i, m in enumerate(msgs):
        if m["role"] != "ai":
            continue
        n += 1
        cmd = extract_command(m.get("text") or "")
        obs = ""
        if i + 1 < len(msgs) and msgs[i + 1]["role"] == "user":
            obs = msgs[i + 1].get("text") or ""
        action, err = w.step(cmd, obs)
        steps.append(Step(n, cmd[:300], action, err, w.key(action), len(obs), len(m.get("text") or "")))
    return steps


def run_features(steps: list[Step]) -> dict:
    """Run-level behaviour flags used by the atlas (all deterministic)."""
    acts = [s.action for s in steps]
    first_edit = next((i for i, a in enumerate(acts) if a == "edit"), None)
    repro_before_edit = any(
        s.action == "run_repro" and s.error for s in steps[: first_edit if first_edit is not None else len(steps)]
    )
    return {
        "reproduced_before_edit": int(repro_before_edit),
        "edited_before_reproducing": int(first_edit is not None and not repro_before_edit),
        "ran_tests": int("run_tests" in acts),
        "never_edited_source": int(first_edit is None),
        "tests_passed_after_edit": int(any(parse_key(s.key)["P"] for s in steps)),
        "submitted_with_error": int(bool(steps) and len(steps) > 1 and steps[-2].error and acts[-1] == "submit"),
        "rejected_edit": int(any(s.action in ("edit", "edit_test") and s.error for s in steps)),
    }


def walk_actions(tokens) -> list[str]:
    """State keys from a compact action history, e.g. "search view run_repro! edit".

    Each token is an action type; a trailing "!" means that step's output was
    an error. Same flag rules as Walker, so an agent can describe itself
    without sending its raw transcript.
    """
    if isinstance(tokens, str):
        tokens = tokens.replace(",", " ").split()
    R = E = T = P = 0
    keys = []
    for tok in tokens:
        err = tok.endswith("!")
        action = tok.rstrip("!")
        if action not in ACTIONS:
            raise ValueError(f"unknown action {action!r}; expected one of {', '.join(ACTIONS)}")
        if action == "run_repro" and err and not E:
            R = 1
        if action == "edit":
            E, P = 1, 0
        if action == "run_tests":
            T = 1
        if action in ("run_tests", "run_repro") and E:
            P = 0 if err else 1
        keys.append(state_key(R, E, T, P, action, int(err)))
    return keys
