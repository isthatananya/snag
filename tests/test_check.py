"""checkagent check against the committed atlas."""
from checkagent.check import check, check_all, tokens_from
from checkagent.lights import every_state


def test_tokens_from_formats():
    assert tokens_from("view, edit run_tests!") == ["view", "edit", "run_tests!"]
    assert tokens_from({"actions": ["view"]}) == ["view"]
    assert tokens_from([{"action": "edit", "error": True}]) == ["edit!"]


def test_check_known_state_has_ci_and_moves():
    v = check(["search", "view", "create", "run_repro!", "edit", "run_repro"])
    assert v["state"] == "R1E1T0P1|run_repro|X0"
    assert v["light"] == "green" and v["enough_runs"]
    assert v["adv_ci95"][0] <= v["adv_vs_task_base_rate"] <= v["adv_ci95"][1]
    assert v["best_next"] and all(m["runs"] >= 10 for m in v["best_next"])


def test_check_start_and_rare_state():
    assert check([])["state"] == "start"
    v = check(["search", "view", "run_repro!", "edit", "run_tests!"])
    assert v["light"] == "unknown" and not v["enough_runs"]


def test_skill_embeds_current_query():
    from pathlib import Path
    root = Path(__file__).resolve().parent.parent
    q = (root / "queries" / "09_check_me.cypher").read_text(encoding="utf-8").strip()
    assert q in (root / "skill" / "check-agent-cypher" / "SKILL.md").read_text(encoding="utf-8")


def test_a_state_seen_in_too_few_tasks_is_not_red():
    v = check(["view", "run_repro!", "run_tests"])
    assert (v["state"], v["tasks_seen"]) == ("R1E0T1P0|run_tests|X0", 1)        # 11 runs, all of one task
    assert v["light"] == "unknown" and not v["enough_runs"]
    assert check(["view", "run_repro!", "submit"])["light"] == "red"            # 411 runs, 54 tasks


def test_a_colour_needs_runs_tasks_and_an_interval_without_zero():
    for v in check_all(list(every_state().values())):
        lo, hi = v["adv_ci95"]
        if v["light"] == "unknown":
            assert not v["enough_runs"] or lo <= 0 <= hi, v["state"]
            continue
        assert v["runs_seen"] >= 10 and v["tasks_seen"] >= 3, v["state"]
        assert lo > 0 if v["light"] == "green" else hi < 0, v["state"]
        if v["light"] == "red":         # what the message for red says
            assert "E0" in v["state"] and "|submit|" in v["state"]


def test_plenty_of_runs_with_no_clear_difference_is_not_a_colour():
    v = check(["run_repro!", "view"])
    assert v["runs_seen"] == 6149 and v["adv_ci95"] == [-0.03, 0.005]
    assert v["light"] == "unknown"


def test_published_claims_match_the_committed_data():
    import importlib.util
    import json
    from pathlib import Path
    root = Path(__file__).resolve().parent.parent
    spec = importlib.util.spec_from_file_location("check_claims", root / "scripts" / "check_claims.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    assert m.claims() == json.loads((root / "results" / "claims.json").read_text(encoding="utf-8"))
