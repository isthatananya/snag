"""Edits made through the shell: which files a command writes, and what the call did after that.

The commands are shortened versions of what agents ran, with made-up names. Each case also runs through
site/parse.js, which holds the same code.
"""
import json

import pytest
from test_log_errors import NODE, bash, claude, codex, js_tokens

from checkagent.adapters.claude_code import parse_events
from checkagent.adapters.shell import shell_writes
from checkagent.rules import fire

PY_EDIT = "python3 - <<'EOF'\np='src/a.py'; s=open(p).read()\nassert s.count('x')==1\nopen(p,'w').write(s.replace('x','y'))\nEOF"


def tokens(cmd, out="", err=False, before=()):
    return [s.token for s in claude(*before, bash(cmd, out, err))][len(before):]


@pytest.mark.parametrize("cmd,writes", [
    ("sed -i 's|a|b|' src/a.py", ["src/a.py"]),
    ("sed -i '' -e 's/a/b/' -e 's/c/d/' a.md b.md", ["a.md", "b.md"]),
    ("sed -Ei.bak 's/a (b)/c/' a.py", ["a.py"]),
    ("perl -0pi -e 's/a\\nb/c/' a.c", ["a.c"]),
    ("grep -rl x src | xargs sed -i 's/x/y/'", [""]),
    ("find . -name '*.py' -exec sed -i 's/x/y/' {} +", [""]),
    ("cd sub && sed -i 's/a/b/' ../a.py", ["a.py"]),
    ("F=src/a.py; sed -i 's/a/b/' \"$F\"", ["src/a.py"]),
    ("for f in a.py b.py; do sed -i 's/a/b/' $f.txt; done", ["a.py.txt"]),
    (PY_EDIT, ["src/a.py"]),
    ("python3 -c \"from pathlib import Path; p=Path('a.py'); p.write_text(p.read_text().replace('x','y'))\"", ["a.py"]),
    ("python3 - src/a.py <<'EOF'\nimport sys\np=sys.argv[1]; s=open(p).read()\nopen(p,'w').write(s+'x')\nEOF", ["src/a.py"]),
    ("python3 - <<'EOF'\ndef edit(path, old, new):\n    s=open(path).read()\n    open(path,'w').write(s.replace(old,new))\n"
     "edit('a.py','x','y')\nedit('b.py','x','y')\nEOF", ["a.py", "b.py"]),
    ("python3 - <<'EOF'\nfor f in ['a.py','b.py']:\n    s=open(f).read()\n    open(f,'w').write(s+'x')\nEOF", ["a.py", "b.py"]),
    ("node -e \"const fs=require('fs');fs.writeFileSync('a.js',fs.readFileSync('a.js','utf8').replace('x','y'))\"", ["a.js"]),
    ("git apply <<'EOF'\n--- a/src/a.py\n+++ b/src/a.py\n@@ -1 +1 @@\n-x\n+y\nEOF", ["src/a.py"]),
    ("jq '.a=1' conf.json > conf.tmp && mv conf.tmp conf.json", ["conf.json"]),
    ("{ echo '# Notes'; cat <<'EOF'\ntext\nEOF\n} >> NOTES.md", ["NOTES.md"]),
    ("printf 'x\\n' | tee -a a.cfg >/dev/null", ["a.cfg"]),
    ("cat > a.py <<'A'\ncat > inner.txt\nA\ncat > b.py <<'B'\n1 > 0\nB", ["a.py", "b.py"]),
])
def test_writes(cmd, writes):
    assert [p.removeprefix("/r/") for p, _ in shell_writes(cmd, "/r")[0]] == writes
    assert tokens(cmd)[0] in ("edit", "create")


@pytest.mark.parametrize("cmd", [
    "pytest -q > out.log 2>&1", "npm test > test.log; tail test.log", "git log --oneline > /tmp/x", "make 2>&1 | tee build.log",
    "awk '$3 > 5' data.csv", "grep -n 'a -> b' x.py", "echo \"it's > fine\"; ls", "test $a -gt 1 && echo yes >/dev/null",
    "echo x > /dev/stderr", "cp -r src /tmp/backup", "sed -n '1,5p' a.py", "sed 's/-i/x/' a.py", "perl -ne 'print if /i/' a.py",
    "ssh host 'cat > /etc/a.conf' < a.conf", "docker run --rm img sh -c 'echo x > /x'", "git apply --check a.patch",
    "(make > out.log; echo end >> out.log)",
    "python3 -c \"import json; json.dump({}, open('/tmp/report.json','w'))\"",
    "python3 - <<'EOF'\nimport json\njson.dump(run(), open('result.json','w'))\nEOF",
    "python3 - <<'EOF'\nprint('''open(p,'w').write(s)''')\nEOF",
    "gh pr create --body \"$(cat <<'EOF'\nuse `sed -i` > now\nEOF\n)\"",
])
def test_not_an_edit(cmd):
    assert shell_writes(cmd, "/r")[0] == []
    assert not {"edit", "edit_test", "create"} & set(tokens(cmd))


def test_edit_create_and_scratch():
    assert tokens("cat > src/new.py <<'E'\nx\nE") == ["create"]
    assert tokens("cat > src/a.py <<'E'\nx\nE", before=[("Read", {"file_path": "/r/src/a.py"}, "", False)]) == ["edit"]
    assert tokens("sed -i 's/a/b/' tests/test_a.py") == ["edit_test"]
    assert tokens("sed -i 's/a/b/' /tmp/try.py") == ["edit_test"]                   # not the project's source
    both = claude(bash("cat > repro.py <<'E'\nx\nE", ""), bash("sed -i 's/x/y/' repro.py", ""))
    assert [s.token for s in both] == ["create", "edit_test"]
    assert [s.target for s in both] == ["repro.py", "repro.py"]


# ---- what the call did after the edit ----

def test_an_edit_and_the_tests_it_runs_are_two_steps():
    assert tokens("sed -i 's/a/b/' a.py && pytest -q", "3 passed") == ["edit", "run_tests"]
    assert tokens("sed -i 's/a/b/' a.py && pytest -q", "FAILED t.py::a - TypeError: x\n1 failed", True) == ["edit", "run_tests!"]
    assert tokens(PY_EDIT + "\npython3 repro.py", "Traceback (most recent call last):\n  File \"repro.py\", line 1\nTypeError: x", True) == ["edit", "run_repro!"]
    assert tokens("cat > repro.py <<'E'\nx\nE\npython3 repro.py", "ok") == ["create", "run_repro"]


def test_a_failed_build_is_not_a_rejected_edit():
    build = bash(PY_EDIT + "\nmake", "a.c:3: error: bad thing\nmake: *** Error 1", True)
    steps = claude(build, build, build)
    assert [s.token for s in steps] == ["edit", "other!"] * 3
    hits = {h["id"]: h for h in fire(steps)}
    assert "CA001" not in hits and hits["CA003"]["active"]          # the loop that is there is the build error


REJECTED = 'Traceback (most recent call last):\n  File "<stdin>", line 2, in <module>\nAssertionError'


def test_an_edit_script_that_fails_is_a_rejected_edit():
    assert tokens(PY_EDIT, REJECTED, True) == ["edit!"]
    assert tokens(PY_EDIT.replace("<<'EOF'", "<<'EOF' && pytest -q"), REJECTED, True) == ["edit!"]      # the tests never ran
    assert tokens(PY_EDIT + "\npytest -q", REJECTED + "\n3 passed") == ["edit!", "run_tests"]
    assert tokens(PY_EDIT + "\npytest -q", REJECTED + "\nFAILED t.py::a - TypeError: x\n1 failed", True) == ["edit!", "run_tests!"]
    assert tokens("sed -i 's/a/b/' nope.py", "sed: can't read nope.py: No such file or directory", True) == ["edit!"]
    assert tokens("cat > no/dir/a.py <<'E'\nx\nE\nls", "bash: no/dir/a.py: No such file or directory") == ["create!"]
    steps = claude(bash(PY_EDIT, REJECTED, True), bash(PY_EDIT + "\n", REJECTED, True))
    assert next(h for h in fire(steps) if h["id"] == "CA001")["active"]


def test_looking_at_the_edit_is_part_of_it():
    assert tokens("sed -i 's/a/b/' a.py; git diff", "+ raise TypeError: x\nError: shown by the diff") == ["edit"]
    assert tokens("sed -i 's/a/b/' a.py; grep -c zzz a.py", "0", True) == ["edit"]      # grep found nothing; the edit is fine


def test_a_declined_edit_is_one_clean_step():
    no = "The user doesn't want to proceed with this tool use. The tool use was rejected"
    assert tokens("sed -i 's/a/b/' a.py && pytest", no, True) == ["edit"]


def test_codex_logs_agree():
    assert [s.token for s in codex(("sed -i 's/a/b/' a.py && pytest -q", "1 failed", 1))] == ["edit", "run_tests!"]
    assert [s.token for s in codex((PY_EDIT, REJECTED, 1))] == ["edit!"]
    assert [s.token for s in codex(("pytest -q > out.log", "", 0))] == ["run_tests"]


def test_a_running_call_has_its_steps():
    use = {"type": "assistant", "cwd": "/r", "message": {"content": [
        {"type": "tool_use", "id": "t", "name": "Bash", "input": {"command": "sed -i 's/a/b/' a.py && pytest"}}]}}
    assert [s.token for s in parse_events([use], end_with_submit=False)[0]] == ["edit", "run_tests"]
    if NODE:
        assert js_tokens([use]) == ["edit", "run_tests"]


@pytest.mark.parametrize("text", ["'" * 4000, '"$(' * 2000, "(" * 4000, "<<E\n" * 1500, "$((" * 2000, "a\\" * 4000, "`" * 3001, "> " * 4000,
                                  "python3 - <<E\n" + "open(" * 3000 + ",'w'", "python3 - <<E\n" + "(" * 2000 + ".write_text"])
def test_odd_input_is_read_quickly(text):
    import time
    t = time.perf_counter()
    shell_writes("sed -i x y; " + text, "/r")
    assert time.perf_counter() - t < 1
