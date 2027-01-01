"""scripts/transfer_check.py: small samples must never turn into a verdict."""
import importlib.util
import json
from pathlib import Path

import pytest

spec = importlib.util.spec_from_file_location("transfer_check", Path(__file__).resolve().parent.parent / "scripts" / "transfer_check.py")
tc = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tc)


def row(lo, hi, clean=40, other=40):
    return {"step": 3, "auroc": (lo + hi) / 2, "ci95": (lo, hi), "clean": clean, "other": other}


def test_auroc():
    assert tc.auroc([3, 4], [1, 2]) == 1 and tc.auroc([1], [1]) == 0.5 and tc.auroc([1, 3], [2]) == 0.5


def test_few_runs_are_inconclusive_however_extreme():
    assert tc.verdict([row(0.9, 1.0, clean=17, other=4)]) == "inconclusive"
    assert tc.verdict([row(0.0, 0.1, clean=3, other=50)]) == "inconclusive"
    assert tc.verdict([]) == "inconclusive"


def test_verdict_needs_every_step():
    assert "better than chance" in tc.verdict([row(0.55, 0.7), row(0.6, 0.8)])
    assert tc.verdict([row(0.55, 0.7), row(0.4, 0.8)]) == "inconclusive"
    assert "no better" in tc.verdict([row(0.4, 0.55), row(0.45, 0.58)])


@pytest.mark.parametrize("steps,clean", [(["view"], None), (["edit"], False), (["edit", "run_tests"], True),
                                         (["edit", "run_tests", "edit"], False), (["edit", "run_tests!"], False)])
def test_the_stand_in_for_an_outcome(steps, clean):
    assert tc.ended_clean(tc.walk_actions(steps)) is clean


def test_measure_finds_a_signal_that_is_there():
    good, bad = ["view"] * 15 + ["edit", "run_tests"], ["search"] * 15 + ["edit"]
    rows = tc.measure([good] * 20 + [bad] * 20 + [["view"] * 3], lambda key: 1.0 if "view" in key else 0.0)
    assert [r["auroc"] for r in rows] == [1, 1, 1] and rows[0]["clean"] == rows[0]["other"] == 20


def test_load_drops_resumed_copies_and_subagents(tmp_path):
    def log(name, cmds):
        f = tmp_path / name
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text("\n".join(json.dumps({"type": "assistant", "sessionId": "s", "message": {"content": [
            {"type": "tool_use", "id": f"{name}{i}", "name": c, "input": {}}]}}) for i, c in enumerate(cmds)), encoding="utf-8")
    log("a.jsonl", ["Read", "Grep", "Read"])
    log("resumed.jsonl", ["Read", "Grep"])
    log("a/subagents/b.jsonl", ["Grep"])
    assert tc.load([tmp_path]) == {"claude-code": [["view", "search", "view"]]}
