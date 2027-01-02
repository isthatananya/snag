"""What a shell call does and whether it worked: [command, output, exit code, steps], written by hand.

The commands are shortened versions of what agents ran, with made-up names. Each case runs through the Claude Code adapter,
the same code in site/parse.js, and the Codex adapter.
"""
import json
import time
from pathlib import Path

import pytest
from test_log_errors import bash, claude, codex

CASES = [c for c in json.loads((Path(__file__).parent / "fixtures" / "shell_commands.json").read_text(encoding="utf-8")) if len(c) == 4]


@pytest.mark.parametrize("cmd,out,code,want", CASES)
def test_steps(cmd, out, code, want):
    assert " ".join(s.token for s in claude(bash(cmd, out, code != 0))) == want         # also compares site/parse.js
    assert " ".join(s.token for s in codex((cmd, out, code))) == want


@pytest.mark.parametrize("out", ["." * 200000, "F" * 100000 + " " * 100000, "1" * 200000])
def test_long_output_is_read_quickly(out):
    t = time.perf_counter()
    claude(bash("pytest; " * 300, out))
    assert time.perf_counter() - t < 2


def test_a_coloured_pass_is_a_pass():
    assert [s.token for s in claude(bash("pytest -q | tail -3", "\x1b[32m\x1b[1m243 passed\x1b[0m in 2s"))] == ["run_tests"]
