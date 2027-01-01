"""checkagent report: in-memory lights match query 09; summary and --fail-on gate."""
import json
import random
from pathlib import Path

import pytest

from checkagent.check import check
from checkagent.grammar import walk_actions
from checkagent.report import AtlasLights, check_thresholds, main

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
    for toks in (["run_repro!", "run_tests"], ["run_tests", "edit!", "run_tests"], ["create", "edit_test!", "run_repro"], ["other"] * 3):
        assert lights.light(walk_actions(toks)[-1])[0] == check(toks)["light"]


def test_report_json_and_gate(tmp_path, capsys):
    out = tmp_path / "r.json"
    code = main([str(FIX / "claude_code_session.jsonl"), str(ROOT / "site" / "samples" / "swe_failed.traj"),
                 "--format", "json", "--out", str(out)])
    r = json.loads(out.read_text())
    assert code == 0 and r["summary"]["runs"] == 2
    cc = r["runs"][0]
    assert cc["adapter"] == "claude-code" and cc["steps"] == 8 and len(cc["lights"]) == 8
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
