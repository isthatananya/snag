"""bench/recorded: the recorded runs as session logs, and the scorer."""
import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "bench" / "recorded"))

import logs  # noqa: E402
import score  # noqa: E402
from candidates import EmptyTests, NoSecondFix, ran_nothing  # noqa: E402
from checkagent.adapters import detect, parse  # noqa: E402
from checkagent.adapters.base import Step  # noqa: E402
from checkagent.adapters.codex import to_steps  # noqa: E402

ASK = {"type": "prompt", "messages": [{"role": "system", "content": "rules"}, {"role": "user", "content": "Fix it"}]}


def call(i, tool, **inp):
    return {"type": "tool_call", "tool_call_id": i, "tool": tool, "input": inp}


def result(i, text, status="success", **more):
    return {"type": "tool_result", "tool_call_id": i, "content": text, "status": status, **more}


def test_a_claude_run_reads_back_as_its_steps(tmp_path):
    run = {"trajectory_id": "r/1", "scaffold": "claude-code", "cwd": "/shop"}
    log = logs.write_log(run, [ASK, call("a", "Read", file_path="/shop/a.py"), result("a", "x"), call("b", "Edit", file_path="/shop/a.py"),
                               result("b", "<tool_use_error>no match</tool_use_error>", "error"), call("c", "Bash", command="pytest")], tmp_path)
    assert log.name == "r_1.jsonl" and detect(log).name == "claude-code"
    assert [(s.token, s.target) for s in parse(log)] == [("view", "a.py"), ("edit!", "a.py"), ("run_tests", "pytest"), ("submit", "")]
    assert [out for _, out in score.outputs(log)] == ["x", "<tool_use_error>no match</tool_use_error>", ""]


def test_a_codex_run_reads_back_as_its_steps(tmp_path):
    run = {"trajectory_id": "r2", "scaffold": "codex", "cwd": "/shop"}
    change = {"type": "file_change", "status": "completed", "changes": [{"path": "/shop/a.py", "kind": "update"}]}
    log = logs.write_log(run, [ASK, call("a", "shell", command="/bin/bash -lc 'pytest -q'"), result("a", "1 failed", "error", exit_code=1),
                               change, call("w", "web_search", query="x"), result("w", "")], tmp_path)
    assert detect(log).name == "codex"
    assert [(s.token, s.target) for s in parse(log)] == [("run_tests!", "pytest -q"), ("edit", "a.py"), ("submit", "")]
    assert [out for _, out in score.outputs(log)] == ["1 failed", ""]


def test_only_tasks_the_same_setup_both_solved_and_failed_are_kept():
    rows = [{"subset": "s", "agent_config_id": a, "instance_id": t, "resolved": r} for a, t, r in
            [("x", "1", 1), ("x", "1", 0), ("x", "2", 1), ("x", "2", 1), ("y", "1", 0)]]
    assert logs.mixed(rows) == rows[:2]


def runs(*rows):
    return [{"pair": ("s", a, t), "solved": ok, "steps": [Step("view")] * n} for a, t, ok, n in rows]


def test_the_score_is_averaged_over_pairs():
    rs = runs(("x", "1", False, 8), ("x", "1", False, 8), ("x", "1", True, 8), ("x", "2", False, 8), ("x", "2", True, 8))
    s = score.score(rs, [3, None, None, None, None])        # half of task 1's failures, none of task 2's: (50 + 0) / 2
    assert s["points"] == 25 and (s["warned_failed"], s["warned_solved"], s["median_left"]) == (1, 0, 0.5)
    assert score.score(rs, [3, 3, 3, None, None])["points"] == 0


def test_the_hook_would_not_speak_at_every_hit():
    err = [Step("run_tests", error=True, error_sig="e", error_line="boom") for _ in range(4)]
    ca003 = next(r for r in score.load_rules() if r.ID == "CA003")
    assert score.first_warning(ca003, err) == 2
    far = [s for e in err[:3] for s in (e, *[Step("other")] * 9)]
    assert ca003.detect(far) and score.first_warning(ca003, far) is None      # too far apart: it withdraws


def test_no_second_fix():
    wait = [Step("view")] * 10
    bad = [Step("edit"), Step("run_tests", error=True)]
    assert NoSecondFix.detect(bad + wait) == [11]
    assert not NoSecondFix.detect(bad + wait[:5] + [Step("edit")] + wait[:9])
    assert not NoSecondFix.detect(bad + [Step("run_tests")] + wait)
    assert not NoSecondFix.detect([Step("run_tests", error=True)] + wait)       # nothing was fixed yet


@pytest.mark.parametrize("out,empty", [
    ("collected 0 items\n\nno tests ran in 0.01s", True), ("ok  \tpkg/a\t0.01s [no tests to run]", True), ("?   \tpkg/a\t[no test files]", True),
    ("running 0 tests\n\ntest result: ok. 0 passed; 0 failed", True), ("No tests found, exiting with code 0", True),
    ("running 0 tests\nrunning 3 tests\ntest result: ok. 3 passed", False), ("?   \ta\t[no test files]\nok  \tb\t0.02s", False),
    ("ok  \tb\t(cached)\n?   \ta\t[no test files]", False), ("12 passed in 1s", False), ("", False)])
def test_ran_nothing(out, empty):
    assert ran_nothing(out) == empty
    s = Step("run_tests")
    s.output = out
    assert bool(EmptyTests.detect([s])) == empty


def test_a_filtered_output_hides_the_tests_that_ran():
    doc = "   Doc-tests shop\n\nrunning 0 tests\n\ntest result: ok. 0 passed; 0 failed"
    assert ran_nothing(doc, "cargo test") and not ran_nothing(doc, "cargo test 2>&1 | tail -5")
    assert ran_nothing("no tests ran in 0.04s", "pytest tests/a.py | tail -30")


def test_a_shell_only_agent_reads_back_as_its_steps():
    import detector
    from checkagent.adapters.claude_code import parse_events
    did = [("open a.py 10", "x"), ("# fix it\nedit 3:4 << 'EOF'\nx = 1\nEOF", ""), ("cd /shop && edit --file b.py 1:1 << 'EOF'\ny\nEOF", ""), ("pytest -q", "1 failed"), ("submit", "")]
    events = [e for i, (c, out) in enumerate(did) for e in (call(str(i), "bash_terminal", command=c), result(str(i), out, "error" if "failed" in out else "success"))]
    steps = parse_events(detector.as_claude({"repo": "me/shop"}, events), end_with_submit=False)[0]
    assert [(s.token, s.target) for s in steps] == [("view", "a.py"), ("edit", "a.py"), ("edit", "b.py"), ("run_tests!", "pytest -q")]
    assert len(detector.shape(steps)) == len(detector.shape([]))


def test_the_published_table_is_the_saved_result():
    here = Path(score.__file__).parent
    text = (here / "README.md").read_text(encoding="utf-8")
    for s in (r["all"] for r in json.loads((here / "scores.json").read_text()).values()):
        assert f"| {s['points']:+} ({s['ci99'][0]:+} to {s['ci99'][1]:+}) | {s['warned_failed']} of {s['failed']} | {s['warned_solved']} of {s['solved']} | fail |" in text and not s["passed"]
    for r in json.loads((here / "detector.json").read_text())["results"]:
        assert f"| {r['right']:.3f} ({r['ci99'][0]:.3f} to {r['ci99'][1]:.3f}) |" in text


def test_the_reader_card():
    import reader
    rows = [{"task": str(t), "solved": ok, "fails": 90 if not ok and t < 6 else 10, "size": 5} for t in range(10) for ok in (True, False)]
    c = reader.card(rows, 50)
    assert (c["points"], c["warned_failed"], c["warned_solved"], c["passed"]) == (60, 6, 0, True)
    assert not reader.card([{**r, "fails": 90} for r in rows], 50)["passed"]


def test_a_call_that_is_two_steps_gives_both_its_output():
    log = [{"type": "start", "cwd": "/r"}, {"type": "command", "ok": True, "command": "sed -i 's/a/b/' a.py && pytest -q", "output": "3 passed", "exit": 0}]
    steps = to_steps(log, end_with_submit=False)
    score.attach(steps, [(steps[0].raw, "3 passed")])
    assert [(s.action, s.output) for s in steps] == [("edit", "3 passed"), ("run_tests", "3 passed")]
