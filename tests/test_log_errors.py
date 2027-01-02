"""What counts as an error, a test run and the same error, in Claude Code and Codex logs.

The graphs keep the grammar they were built with (checkagent/grammar.py). These rules are for live agents'
logs only, so they live in the adapters. site/parse.js must agree: every case here also runs through it.
"""
import json
import re
import shutil
import subprocess
import time
from functools import lru_cache
from pathlib import Path

import pytest

from checkagent.adapters.claude_code import bash_action, parse_events
from checkagent.adapters.codex import command_action, read_records, to_events, to_steps
from checkagent.report import AtlasLights, run_report
from checkagent.rules import fire

ROOT = Path(__file__).resolve().parent.parent
NODE = shutil.which("node")


def log(*calls):
    """(tool, input, output, is_error) calls -> the events Claude Code writes."""
    out = []
    for i, (name, inp, text, err) in enumerate(calls):
        out += [{"type": "assistant", "cwd": "/r", "message": {"content": [{"type": "tool_use", "id": f"t{i}", "name": name, "input": inp}]}},
                {"type": "user", "message": {"content": [{"type": "tool_result", "tool_use_id": f"t{i}", "content": text, "is_error": err}]}}]
    return out


@lru_cache
def node():
    """One node process for the whole file: a line of events in, a line of action tokens out."""
    js = ("const P=require(process.argv[1]);require('readline').createInterface({input:process.stdin}).on('line',"
          "l=>console.log(JSON.stringify(P.tokens(P.claudeSteps(JSON.parse(l)).steps))))")
    return subprocess.Popen([NODE, "-e", js, str(ROOT / "site" / "parse.js")], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            text=True, encoding="utf-8")


def js_tokens(events):
    p = node()
    p.stdin.write(json.dumps(events) + "\n")
    p.stdin.flush()
    return json.loads(p.stdout.readline())[:-1]        # it adds the submit


def claude(*calls):
    events = log(*calls)
    steps = parse_events(events, end_with_submit=False)[0]
    if NODE:
        assert js_tokens(events) == [s.token for s in steps]
    return steps


def bash(cmd, text, err=False):
    return "Bash", {"command": cmd}, text, err


def codex(*calls):
    """(command, output, exit code) -> steps"""
    return to_steps([{"type": "start", "cwd": "/r"}] + [
        {"type": "command", "command": c, "output": o, "exit": x, "ok": x == 0} for c, o, x in calls], end_with_submit=False)


def loop(steps):
    """Is the run in a CA003 loop at its last step? The rule itself (`report`) and the live warning must say the same."""
    hit = next((h for h in fire(steps) if h["id"] == "CA003"), None)
    found = bool(hit) and hit["at_steps"][-1] == len(steps)
    assert found == bool(hit and hit["active"])
    return found


# ---- 1. a count of zero is not an error ----

@pytest.mark.parametrize("text,err", [
    ("12 passed, 0 failed", False), ("Found 0 errors", False), ("Found 0 errors. Watching for file changes.", False),
    ("Tests: 0 failed, 12 passed, 12 total", False), ("0 errors, 5 warnings", False),
    ("2 failed, 0 errors", True), ("0 failed, 1 error", True), ("10 errors", True), ("100 failed", True), ("Found 1 error", True),
    ("12 passed, 0 failed\nTraceback (most recent call last):", True)])
def test_a_count_of_zero_is_not_an_error(text, err):
    assert claude(bash("python check.py", text))[0].error == err
    assert codex(("python check.py", text, 0))[0].error == err


def test_a_clean_summary_is_not_what_failed():
    steps = claude(*[bash("python check.py", "Exit code 1\n12 passed, 0 failed\ncoverage check failed: 71%", True)] * 3)
    assert steps[0].error_line == "coverage check failed: 71%" and loop(steps)
    assert not loop(claude(*[bash("python check.py", "Exit code 1\n12 passed, 0 failed", True)] * 3))


# ---- 3. a failing Go test is an error with a name ----

GO = "=== RUN   TestAdd\n--- FAIL: TestAdd (0.0%ds)\n    add_test.go:9: got 3, want 4\nFAIL\nFAIL\texample.com/calc\t0.00%ds\n"


def test_the_same_go_failure_three_times_is_a_loop():
    steps = claude(*[bash("go test ./...", "Exit code 1\n" + GO % (i, i), True) for i in range(3)])
    assert steps[0].failed_tests == ("TestAdd",) and loop(steps)
    assert loop(codex(*[("go test ./...", GO % (i, i), 1) for i in range(3)]))


def test_different_go_failures_are_not_a_loop():
    assert not loop(claude(*[bash("go test ./...", GO.replace("TestAdd", t) % (1, 1), True) for t in ("TestAdd", "TestSub", "TestMul")]))


def test_a_go_failure_behind_a_pipe_is_an_error():
    assert claude(bash("go test ./... | tail -5", GO % (1, 1)))[0].error
    assert codex(("go test ./... | tail -5", GO % (1, 1), 0))[0].error


# ---- 6. reads, searches and declined calls ----

BAD = "Traceback (most recent call last):\nValueError: 3 failed\nSyntaxError: x"
NO = ("The user doesn't want to proceed with this tool use. The tool use was rejected (eg. if it was a file edit, the new_string "
      "was NOT written to the file). STOP what you are doing and wait for the user to tell you how to proceed.")


@pytest.mark.parametrize("name,inp", [
    ("Read", {"file_path": "/r/errors.py"}), ("Grep", {"pattern": "Error"}), ("Glob", {"pattern": "*"}), ("LS", {"path": "/r"}),
    ("Bash", {"command": "cat build.log"}), ("Bash", {"command": "cd src && grep -rn Error ."}), ("Bash", {"command": "sed -n 1,9p a.py"})])
def test_a_successful_read_or_search_is_never_an_error(name, inp):
    assert not claude((name, inp, BAD, False))[0].error
    assert claude((name, inp, "File does not exist. Error: x", True))[0].error          # a failed one still is
    if name == "Bash":
        assert not codex((inp["command"], BAD, 0))[0].error


def test_a_script_that_prints_an_error_still_is():
    assert claude(bash("python a.py | tail", BAD))[0].error and codex(("python a.py | tail", BAD, 0))[0].error


@pytest.mark.parametrize("text", [NO, NO.replace("proceed with this tool use", "take this action right now"),
                                  "[Request interrupted by user for tool use]"])
def test_a_call_the_user_declined_is_not_an_error(text):
    edit = ("Edit", {"file_path": "/r/a.py", "old_string": "a", "new_string": "b"}, text, True)
    steps = claude(edit, edit, bash("npm publish", text, True))
    assert not any(s.error or s.error_sig or s.error_line for s in steps) and not fire(steps)


def test_an_error_that_quotes_a_refusal_is_still_an_error():
    assert claude(bash("python a.py", "Exit code 1\n" + NO, True))[0].error


def test_codex_calls_the_user_declined_are_not_errors():
    def item(i, **it):
        return json.dumps({"type": "event_msg", "payload": {"type": "item_completed", "item": {"id": f"i{i}", "status": "declined", **it}}})
    records = read_records([
        json.dumps({"type": "session_meta", "payload": {"cwd": "/r", "history_mode": "paginated"}}),
        item(1, type="CommandExecution", command="python a.py", aggregated_output="exec command rejected by user", exit_code=-1),
        item(2, type="FileChange", changes={"/r/a.py": {"type": "update"}}, stderr="patch rejected by user"),
        item(3, type="FileChange", changes={"/r/a.py": {"type": "update"}}, stderr="patch rejected by user")])
    steps = to_steps(records, end_with_submit=False)
    assert [s.token for s in steps] == ["run_repro", "edit", "edit"] and not fire(steps)
    assert len(to_events(records)[1]) == 1          # a declined patch changed nothing


# ---- 4. test runners, test files and ways to run a script ----

TESTS = """npm test|npm run test|npm run test:unit|npm.cmd test|npm --prefix web test|npm test -- --watch=false|pnpm test|pnpm run test
pnpm --filter web test|pnpm -w test|yarn test|yarn workspace web test|bun test|bun run test|vitest|npx vitest run|pnpm vitest|pnpm exec vitest
jest|npx jest a.test.js|yarn jest|bunx jest|./node_modules/.bin/jest|node --experimental-vm-modules node_modules/.bin/jest|cargo test
cargo +nightly test --all|go test ./...|go test|mvn test|mvn -q clean test|./mvnw test|mvn -pl core test|cd web && npm test
CI=1 npm test 2>&1 | tail -20|npm test; echo done|uv run pytest -q|.venv/bin/python -m pytest|FOO=1 pytest""".replace("\n", "|")
SCRIPTS = """uv run python x.py|uv run x.py|uv run --with rich python x.py|.venv/bin/python x.py|FOO=1 python x.py|A=1 B='x y' python3 x.py
env FOO=1 python x.py|cd a && FOO=1 .venv/bin/python3.12 x.py|C:/r/.venv/Scripts/python.exe x.py|.venv\\Scripts\\python.exe x.py|FOO=1 uv run python x.py
python x.py|./run.sh""".replace("\n", "|")
NEITHER = """npm install jest|npm install|npm run build|npm run testdata|yarn add vitest|go build ./...|go vet|cargo build|mvn compile|npm publish
mvn compile 2>&1 | grep test|git commit -m 'npm test'|echo go test|uv run ruff check|uv pip install x|FOO=1 make|node a.js|FOO=1""".replace("\n", "|")


def test_commands():
    want = {**dict.fromkeys(split(TESTS), "run_tests"), **dict.fromkeys(split(SCRIPTS), "run_repro"), **dict.fromkeys(split(NEITHER), "other"),
            "cat jest.config.js": "view", "grep -rn jest package.json": "search", "FOO=1 grep x a.py": "search"}
    steps = claude(*[bash(c, "1 passed") for c in want])          # without a result, tests behind a pipe are "other"
    assert {c: s.action for c, s in zip(want, steps)} == want
    assert {c: command_action(c) for c in want} == want


def test_a_long_command_is_classified_quickly():
    t = time.perf_counter()
    for c in ("npm " + "-w " * 2000, "uv run " + "-p " * 2000, "npx " + "-C " * 2000 + "x", "A=1 " * 2000):
        bash_action(c)
    assert time.perf_counter() - t < 2


def split(cmds):
    """Split at | between commands, not at the pipes inside them."""
    return re.split(r"(?<! )\|(?! )", cmds)


@pytest.mark.parametrize("path,test", [
    ("src/a.test.js", True), ("src/a.test.tsx", True), ("src/a.spec.ts", True), ("src/__tests__/a.js", True), ("__tests__/a.js", True),
    ("calc/add_test.go", True), ("tests/test_a.py", True), ("src/a.js", False), ("src/latest.js", False), ("spec.ts", False),
    ("src/test.config.js", False), ("calc/add.go", False), ("src/contest.go", False)])
def test_test_files(path, test):
    want = "edit_test" if test else "edit"
    assert claude(("Edit", {"file_path": "/r/" + path, "old_string": "a", "new_string": "b"}, "ok", False))[0].action == want
    assert to_steps([{"type": "patch", "ok": True, "files": {"/r/" + path: "update"}, "output": ""}], False)[0].action == want


def test_the_grammar_that_built_the_graphs_is_unchanged():
    from checkagent.grammar import Walker, has_error, is_test_path
    assert Walker().classify("npm test") == "other" and not is_test_path("src/a.test.js") and has_error("12 passed, 0 failed")


# ---- 5. `report` and the live hook agree on what the same error is ----

@pytest.fixture(scope="module")
def report_hits(tmp_path_factory):
    """What `report` says about CA003 in a saved session."""
    lights, f = AtlasLights(), tmp_path_factory.mktemp("log") / "s.jsonl"

    def hits(calls):
        f.write_text("\n".join(map(json.dumps, log(*calls))), encoding="utf-8")
        return run_report(f, lights, {"CA003"})["rules_hit"].get("CA003", [])
    return hits


def missing(module):
    return bash("python a.py", f"Exit code 1\nTraceback (most recent call last):\n  File \"a.py\", line 1\nModuleNotFoundError: No module named '{module}'", True)


def test_three_missing_modules_are_not_a_loop(report_hits):
    calls = [missing(m) for m in ("yaml", "rich", "attrs")]
    assert report_hits(calls) == [] and not loop(claude(*calls))
    assert not loop(codex(*[("python a.py", c[2], 1) for c in calls]))


def test_the_same_missing_module_is_a_loop(report_hits):
    calls = [missing("yaml")] * 3
    assert report_hits(calls) == [3] and loop(claude(*calls))


def test_a_traceback_without_a_readable_error_matches_nothing(report_hits):
    calls = [bash("python a.py", "Exit code 1\nTraceback (most recent call last):\n  File \"a.py\", line %d" % i, True) for i in range(3)]
    assert report_hits(calls) == [] and not loop(claude(*calls))


# ---- 2. fewer failing tests each run is progress ----

def pytest_run(n):
    return bash("pytest", f"Exit code 1\nE   AssertionError: bad total\n{n} failed, 20 passed in 1.2s", True)


@pytest.mark.parametrize("counts,want", [
    ((9, 6, 3), False), ((9, 6, 3, 1), False), ((3, 3, 3), True), ((3, 6, 9), True), ((9, 9, 9), True), ((9, 6, 6, 6), True),
    ((9, 6, 9, 6), True), ((9, 9, 6), False)])          # going back and forth between 9 and 6 is a loop too
def test_a_falling_count_is_not_a_loop(counts, want, report_hits):
    calls = [pytest_run(n) for n in counts]
    assert (len(calls) in report_hits(calls)) == want
    assert loop(claude(*calls)) == want
    assert loop(codex(*[("pytest", c[2], 1) for c in calls])) == want


@pytest.mark.parametrize("text,n", [
    ("9 failed, 3 passed in 1s", 9), ("2 failed, 1 error in 1s", 3), ("FAILED (failures=2, errors=1)", 3), ("FAILED (errors=1)", 1),
    ("Test Suites: 1 failed, 1 total\nTests:       4 failed, 5 passed, 9 total", 4),
    ("Test Files  1 failed (1)\n     Tests  2 failed | 3 passed (5)", 2),
    ("test result: FAILED. 3 passed; 2 failed; 0 ignored", 2), ("Tests run: 5, Failures: 2, Errors: 1, Skipped: 0", 3),
    ("--- FAIL: TestA (0.00s)\n    --- FAIL: TestA/x (0.00s)\n--- FAIL: TestB (0.00s)\nFAIL", 2),
    (" 3 pass\n 2 fail\nRan 5 tests", 2), ("5 passed", None), ("5 passed, 0 failed", None), ("ValueError: x", None)])
def test_failing_test_counts(text, n):
    from checkagent.adapters.base import fail_count
    assert fail_count(text) == n


# ---- an edit that worked is not an error, whatever the file says ----

SHOWN = ("The file /r/parse.py has been updated. Here's the result of running `cat -n` on a snippet:\n"
         "     1\ttry:\n     2\t    run()\n     3\texcept SyntaxError:\n     4\t    print('2 failed')\n")
EDITS = [("Edit", {"file_path": "/r/parse.py", "old_string": "a", "new_string": "b"}),
         ("MultiEdit", {"file_path": "/r/parse.py", "edits": []}),
         ("Write", {"file_path": "/r/parse.py", "content": "except SyntaxError: pass"}),
         ("NotebookEdit", {"notebook_path": "/r/a.ipynb", "new_source": "SyntaxError"}),
         ("Edit", {"file_path": "/r/tests/test_a.py", "old_string": "a", "new_string": "b"})]


@pytest.mark.parametrize("name,inp", EDITS)
def test_a_successful_edit_is_never_an_error(name, inp):
    steps = claude((name, inp, SHOWN, False), (name, inp, SHOWN, False))
    assert not any(s.error or s.error_sig for s in steps) and fire(steps) == []        # CA001 stays quiet


@pytest.mark.parametrize("name,inp", EDITS)
def test_a_rejected_edit_still_is(name, inp):
    no = "<tool_use_error>String to replace not found in file.\nString: except SyntaxError</tool_use_error>"
    steps = claude(("Read", {"file_path": inp.get("file_path", "")}, "", False), (name, inp, no, True), (name, inp, no, True))
    assert steps[1].error and steps[2].error
    assert [h["id"] for h in fire(steps)] == ["CA001"]


@pytest.mark.parametrize("ok", [True, False])
def test_codex_patches(ok):
    patch = {"type": "patch", "ok": ok, "files": {"/r/parse.py": "update"}, "output": SHOWN if ok else "Failed to find expected lines in /r/parse.py"}
    steps = to_steps([patch, patch], end_with_submit=False)
    assert [s.error for s in steps] == [not ok] * 2 and [h["id"] for h in fire(steps)] == ([] if ok else ["CA001"])


# ---- the browser parser skips what the adapter skips ----

def test_subagent_calls_and_repeated_entries_are_skipped():
    """`claude` compares the two parsers; here also with entries that are not the agent's own new calls."""
    a, a_result, b, b_result = log(bash("pytest", "2 failed", True), ("Read", {"file_path": "/r/a.py"}, "x", False))
    side = [{**e, "isSidechain": True} for e in log(bash("npm test", "", False))]
    side = json.loads(json.dumps(side).replace('"t0"', '"side"'))
    child = json.loads(json.dumps(side).replace('"side"', '"child"').replace('"isSidechain": true', '"parent_tool_use_id": "t9"'))
    events = [a, a_result, *side, *child, {**a, "type": "api-request-blob"}, {**a_result, "type": "api-request-blob"},
              {"type": "api-request-blob", "message": json.loads(json.dumps(b).replace('"t1"', '"blob"'))["message"]},
              b, b_result, a, {"type": "result", "message": a["message"]}]
    steps = parse_events(events, end_with_submit=False)[0]
    assert [s.token for s in steps] == ["run_tests!", "view"]
    if NODE:
        assert js_tokens(events) == ["run_tests!", "view"]


@pytest.mark.parametrize("text", ["if any tests failed, rerun them", "=== FAILURES"])
def test_the_browser_has_no_error_patterns_of_its_own(text):
    assert not claude(bash("make", text))[0].error


def test_a_crashed_pytest_is_not_a_pass():
    """Piped through tail it exits 0, and "no tests ran" has no word that reads as a failure."""
    crash = ('INTERNALERROR>   File "/r/conftest.py", line 3, in pytest_configure\nINTERNALERROR>     warn(x)\n'
             "INTERNALERROR> pytest.PytestConfigWarning: Unknown config option: timeout\n\nno tests ran in 0.03s")
    step = claude(bash("python -m pytest tests/a.py 2>&1 | tail -20", crash))[0]
    assert (step.token, step.error_line) == ("run_tests!", "pytest.PytestConfigWarning: Unknown config option: timeout")


@pytest.mark.parametrize("cmd,runs", [
    ("git status --short; git diff src/tox/session/cmd/schema.py", False), ('grep -n "import pytest" tests/a.py | head', False),
    ('grep -rn "a|pytest" docs', False), ("pip install pytest -q", False), ("python -m pip install tox", False), ("git commit -m 'fix; pytest passes'", False),
    ("find tests | xargs grep pytest.mark", False), ("pip install pytest -q && pytest -q", True), ("git stash && python -m pytest a.py | tail -3", True), ("bash -lc 'cd x && pytest'", True),
    ('"/opt/my env/bin/python" -m pytest a.py', True), ("/venv/bin/pytest -q", True), ("yes | make test", True)])
def test_naming_a_test_runner_is_not_running_it(cmd, runs):
    assert (claude(bash(cmd, "3 passed"))[0].action == "run_tests") == runs


def test_tests_still_running_in_the_background_have_not_passed():
    started = "Command running in background with ID: b1. Output is being written to: /tmp/b1.output."
    assert [s.token for s in claude(bash("pytest -q", started), bash("python a.py", started), bash("pytest -q", "3 passed"))] == ["other", "other", "run_tests"]


def test_codex_installs_then_tests_in_one_command():
    assert command_action("python -m pip install -q pytest && python -m pytest tests/a.py -q") == "run_tests"
    assert command_action("python -m pip install -q pytest") != "run_tests"
    assert command_action("python - <<'EOF'\nx = 1\npytest\nEOF") == "run_repro"
