"""Agents also edit files with commands. Missed, a run that changed files went red: "finished without editing source"."""
import json
import time

import pytest

from checkagent.adapters.claude_code import ClaudeCodeAdapter, parse_events, shell_edit
from checkagent.adapters.codex import to_steps
from checkagent.check import check
from checkagent.rules import fire
from test_site_parser import NODE, run_js

PY = "python - <<'EOF'\nfrom pathlib import Path\np = Path('pkg/a.py')\np.write_text(p.read_text().replace('1', '2'))\nEOF"
PATCH = "apply_patch <<'PATCH'\n*** Begin Patch\n*** Update File: pkg/a.py\n@@\n-x = 1\n+x = 2\n*** End Patch\nPATCH"

CASES = [
    (PY, ("edit", "pkg/a.py")),
    (PY.replace("python -", "python3"), ("edit", "pkg/a.py")),
    (PATCH, ("edit", "pkg/a.py")),
    (PATCH.replace("Update", "Add"), ("create", "pkg/a.py")),
    ("git apply fix.diff", ("edit", "")),
    ("sed -i 's/a;b/c/' pkg/a.py", ("edit", "pkg/a.py")),
    ("cd /repo && sed -i.bak -e 's/a/b/' /repo/pkg/a.py && git diff", ("edit", "/repo/pkg/a.py")),
    ("sed -i 's/a/b/' a.py b.py", ("edit", "")),           # two files: one target can't say so
    ("cat > pkg/new.py <<'EOF'\nx = 1\nEOF", ("create", "pkg/new.py")),
    ("cat >> \"pkg/a.py\" << EOF\nx = 1\nEOF\npython r.py", ("edit", "pkg/a.py")),
    ("echo 'x = 1' | tee -a pkg/a.py", ("edit", "pkg/a.py")),
    # not edits of the repo
    ("cat > /tmp/r.py <<'EOF'\nopen('a', 'w')\nEOF\npython /tmp/r.py", None),
    ("cd /tmp && cat > r.py <<'EOF'\nx\nEOF", None),
    ('d=$(mktemp -d)\ncat > "$d/tmp.toml" <<EOF\nx\nEOF', None),
    ("cat > /elsewhere/a.py <<'EOF'\nx\nEOF", None),
    ("sed -n 1,5p a.py", None),
    ("cat a.py 2>/dev/null | grep '>' ", None),
    ("grep -i 'cat > x' a.py", None),
    ("git apply --check fix.diff", None),
    ("python - <<'EOF'\nprint(open('a.py').read())\nEOF", None),
    ("command -v apply_patch", None),
    # it ran the tests, and how they went matters more
    ("sed -i 's/a/b/' a.py && pytest -q", None),
    (PY + "\ngo test ./...", None),
]


@pytest.mark.parametrize("cmd,want", CASES)
def test_shell_edit(cmd, want):
    assert shell_edit(cmd, "/repo") == want


def test_the_repo_can_be_in_tmp():
    assert shell_edit("cat >> /private/tmp/shop/a.py <<'EOF'\nx\nEOF", "/private/tmp/shop") == ("edit", "/private/tmp/shop/a.py")


def session(*cmds):
    for i, (cmd, out, bad) in enumerate(cmds):
        yield {"type": "assistant", "sessionId": "s", "cwd": "/repo", "message": {"content": [
            {"type": "tool_use", "id": str(i), "name": "Bash", "input": {"command": cmd}}]}}
        yield {"type": "user", "sessionId": "s", "message": {"content": [
            {"type": "tool_result", "tool_use_id": str(i), "content": out, "is_error": bad}]}}


def codex(*cmds):
    return to_steps([{"type": "start", "cwd": "/repo"}, *({"type": "command", "id": str(i), "ok": not bad, "command": c, "output": out, "exit": int(bad)}
                                                          for i, (c, out, bad) in enumerate(cmds))])


@pytest.mark.parametrize("read", [lambda c: parse_events(session(*c))[0], lambda c: codex(*c)])
def test_a_run_that_edits_with_commands_is_not_red(read):
    steps = read([("python r.py", "ValueError: bad", True), (PY, "", False), ("python r.py", "ok", False)])
    assert [s.token for s in steps] == ["run_repro!", "edit", "run_repro", "submit"]
    assert steps[1].target == "pkg/a.py"
    assert check([s.token for s in steps])["light"] != "red"


@pytest.mark.parametrize("read", [lambda c: parse_events(session(*c))[0], lambda c: codex(*c)])
def test_an_edit_that_prints_an_error_message_worked_and_one_that_exits_with_an_error_did_not(read):
    steps = read([(PY, "raise ValueError: bad\n2 failed", False), (PATCH, "/bin/bash: apply_patch: command not found", True)])
    assert [s.token for s in steps] == ["edit", "edit!", "submit"]


def test_a_missing_patch_command_is_not_answered_with_read_the_lines_again():
    said = fire(codex(*[(PATCH, "/bin/bash: line 1: apply_patch: command not found", True)] * 2)[:2])[0]["now"]["say"]
    assert "isn't installed here" in said[1] and "re-read" not in said[1]


@pytest.mark.skipif(not NODE, reason="needs node")
def test_the_browser_agrees(tmp_path):
    f = tmp_path / "s.jsonl"
    f.write_text("\n".join(json.dumps(e) for e in session(*((c, "", False) for c, _ in CASES))), encoding="utf-8")
    want = [s.token for s in ClaudeCodeAdapter().parse(f)]
    assert run_js([f])[str(f)]["tokens"] == want
    assert sum(t in ("edit", "create", "edit_test") for t in want) == 11


def test_a_long_command_is_read_quickly():
    t = time.perf_counter()
    for c in ("sed " + "-x " * 3000, "cat " * 3000 + ">", "sed -i " + "'" * 5000, "cat <<A\n" * 1500, 'echo "' + "\\" * 5000 + " > a", "python -c " + "open(" * 3000):
        shell_edit(c, "/repo")
    assert time.perf_counter() - t < 2
