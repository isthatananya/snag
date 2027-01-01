"""checkagent report: in-memory lights match query 09; summary and --fail-on gate."""
import json
import random
from pathlib import Path

import pytest

from checkagent.check import check
from checkagent.grammar import walk_actions
from checkagent.adapters import detect
from checkagent.report import AtlasLights, check_thresholds, main, run_report

ROOT = Path(__file__).resolve().parent.parent
FIX = ROOT / "tests" / "fixtures"


@pytest.fixture(scope="module")
def lights():
    return AtlasLights()


def test_lights_match_query_09(lights):
    import pyarrow.parquet as pq
    rows = pq.read_table(ROOT / "data" / "paths.parquet", columns=["steps"]).column("steps").to_pylist()
    rng = random.Random(11)
    seen = set()
    for steps in rng.sample(rows, 150):
        pre = steps[: rng.randint(1, len(steps))]
        key = walk_actions(pre)[-1]
        if key in seen:
            continue
        seen.add(key)
        assert lights.light(key)[0] == check(pre)["light"], key
    for toks in (["run_tests", "edit!", "run_tests"], ["create", "edit_test!", "run_repro"], ["other"] * 3):
        assert lights.light(walk_actions(toks)[-1])[0] == check(toks)["light"]


def test_report_json_and_gate(tmp_path, capsys):
    out = tmp_path / "r.json"
    code = main([str(FIX / "claude_code_session.jsonl"), str(ROOT / "site" / "samples" / "swe_failed.traj"),
                 "--format", "json", "--out", str(out)])
    r = json.loads(out.read_text())
    assert code == 0 and r["summary"]["runs"] == 2
    cc = r["runs"][0]
    assert cc["adapter"] == "claude-code" and cc["steps"] == 7 and cc["lights"] == "GGAAAGG"
    code = main([str(FIX / "claude_code_session.jsonl"), "--fail-on", "CA005>0", "--format", "md", "--out", str(tmp_path / "r.md")])
    assert code == 0                      # the fixture verifies after its last edit: CA005 does not fire


def test_thresholds():
    s = {"runs": 10, "runs_went_red": 2, "steps_after_first_warning": 30, "pct_steps_wasted": 12.5,
         "rules": {"CA001": {"runs": 3, "pct_runs": 30.0}}}
    assert check_thresholds(s, ["CA001>2"]) and not check_thresholds(s, ["CA001>3"])
    assert check_thresholds(s, ["CA001>20%"]) and not check_thresholds(s, ["CA003>0"])
    assert check_thresholds(s, ["red>1"]) and check_thresholds(s, ["wasted>10%"]) and not check_thresholds(s, ["wasted>40"])
    with pytest.raises(ValueError):
        check_thresholds(s, ["CA1>x"])


def claude_log(path, *calls):
    """(command, output) calls -> a Claude Code session log."""
    rows = []
    for i, (cmd, text) in enumerate(calls):
        rows += [{"type": "assistant", "sessionId": "s", "message": {"content": [{"type": "tool_use", "id": f"t{i}", "name": "Bash", "input": {"command": cmd}}]}},
                 {"type": "user", "message": {"content": [{"type": "tool_result", "tool_use_id": f"t{i}", "content": text, "is_error": False}]}}]
    path.write_text("\n".join(map(json.dumps, rows)), encoding="utf-8")
    return path


def test_the_end_of_a_log_is_not_a_step(tmp_path, lights):
    """A question answered without edits is no failed task: only the made-up submit step was red."""
    f = claude_log(tmp_path / "s.jsonl", ("python a.py", "Traceback (most recent call last):\nTypeError: bad"), ("cat a.py", "x"))
    assert check(["run_repro!", "view", "submit"])["light"] == "red"
    r = run_report(f, lights, {"CA001", "CA003"})
    assert r["steps"] == 2 and r["first_red_step"] is None and "R" not in r["lights"]


def test_a_real_submit_keeps_its_light(lights):
    r = run_report(ROOT / "site" / "samples" / "swe_failed.traj", lights, {"CA001", "CA003"})
    assert r["steps"] == len(r["lights"]) == len(detect(ROOT / "site" / "samples" / "swe_failed.traj").parse(ROOT / "site" / "samples" / "swe_failed.traj"))


def test_ca005_still_sees_the_end(tmp_path, lights):
    f = tmp_path / "s.jsonl"
    f.write_text(json.dumps({"type": "assistant", "sessionId": "s", "message": {"content": [
        {"type": "tool_use", "id": "t", "name": "Edit", "input": {"file_path": "a.py"}}]}}), encoding="utf-8")
    assert "CA005" in run_report(f, lights, set())["rules_hit"]


def test_a_warning_needs_repeats_close_together(tmp_path, lights):
    bad, ok = ("python a.py", "Traceback (most recent call last):\nTypeError: bad"), ("make", "done")
    far = run_report(claude_log(tmp_path / "far.jsonl", bad, *[ok] * 9, bad, *[ok] * 9, bad, ok), lights, {"CA001", "CA003"})
    assert far["rules_hit"]["CA003"] == [21] and far["first_proven_rule_step"] is None and far["steps_after_first_warning"] == 0
    near = run_report(claude_log(tmp_path / "near.jsonl", bad, bad, bad, ok), lights, {"CA001", "CA003"})
    assert near["rules_hit"]["CA003"] == [3] and near["first_proven_rule_step"] == 3 and near["steps_after_first_warning"] == 1
