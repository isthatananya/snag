"""Rules being tried. They move to rules/ only if they pass score.py."""
from __future__ import annotations

import re


class NoSecondFix:
    """In 4 of 26 failed runs read by hand, a check failed after the fix and the agent never changed the code again."""
    ID, NAME, WAIT = "no-second-fix", "a check failed after the last edit, and 10 steps later nothing has changed", 10

    @staticmethod
    def detect(steps):
        hits, edited, failed = [], False, None
        for i, s in enumerate(steps):
            if s.action in ("edit", "edit_test", "create"):
                edited, failed = edited or s.action == "edit", None
            elif s.action in ("run_tests", "run_repro"):
                failed = (i if failed is None else failed) if s.error and edited else None
            if failed is not None and i - failed >= NoSecondFix.WAIT:
                hits.append(i)
        return hits


NOTHING = re.compile(r"no tests ran|collected 0 items|\bran 0 tests|no tests to run|no test files|running 0 tests|no tests? (?:files? )?found|\b0 passing\b|\b0 total\b", re.I)
SOMETHING = re.compile(r"\b[1-9]\d* (?:passed|failed|passing|failing)\b|\bran [1-9]\d* tests?|running [1-9]\d* tests?|^ok\s+\S+\s+\(?[\w.]+\)?[ \t]*$|^--- (?:PASS|FAIL)|tests run: [1-9]", re.I | re.M)


FILTERED = re.compile(r"\|\s*(?:tail|head|grep|rg|sed|awk)\b")
PYTEST_NONE = re.compile(r"no tests ran|collected 0 items", re.I)


def ran_nothing(output: str, command: str = "") -> bool:
    """With "cargo test | tail -5" all that shows is the empty doc tests, so a filtered output only counts
    when it is pytest's own last line."""
    nothing = PYTEST_NONE if FILTERED.search(command) else NOTHING
    return bool(nothing.search(output)) and not SOMETHING.search(output)


class EmptyTests:
    """A test command that exits cleanly without running a test looks like a pass."""
    ID, NAME = "empty-tests", "a test command that worked but ran no tests"

    @staticmethod
    def detect(steps):
        return [i for i, s in enumerate(steps) if s.action == "run_tests" and not s.error and ran_nothing(s.output, s.command)]


CANDIDATES = [NoSecondFix, EmptyTests]
