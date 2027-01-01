"""checkagent check against the committed atlas."""
from checkagent.check import check, tokens_from


def test_tokens_from_formats():
    assert tokens_from("view, edit run_tests!") == ["view", "edit", "run_tests!"]
    assert tokens_from({"actions": ["view"]}) == ["view"]
    assert tokens_from([{"action": "edit", "error": True}]) == ["edit!"]


def test_check_known_state_has_ci_and_moves():
    v = check(["search", "view", "create", "run_repro!", "edit", "run_repro"])
    assert v["state"] == "R1E1T0P1|run_repro|X0"
    assert v["light"] == "green" and v["light_from"] == "state"
    assert v["adv_ci95"][0] <= v["adv_vs_task_base_rate"] <= v["adv_ci95"][1]
    assert v["best_next"] and all(m["runs"] >= 10 for m in v["best_next"])


def test_check_start_and_rare_state():
    assert check([])["state"] == "start"
    v = check(["search", "view", "run_repro!", "edit", "run_tests!"])
    assert v["light_from"] == "milestones" and v["light"] in ("green", "amber")


def test_skill_embeds_current_query():
    from pathlib import Path
    root = Path(__file__).resolve().parent.parent
    q = (root / "queries" / "09_check_me.cypher").read_text(encoding="utf-8").strip()
    assert q in (root / "skill" / "check-agent-cypher" / "SKILL.md").read_text(encoding="utf-8")


def test_a_state_seen_in_too_few_tasks_is_not_red():
    v = check(["view", "run_repro!", "run_tests"])
    assert (v["state"], v["tasks_seen"]) == ("R1E0T1P0|run_tests|X0", 1)        # 11 runs, all of one task
    assert v["light"] == "amber" and v["light_from"] == "milestones"
    assert check(["view", "run_repro!", "submit"])["light"] == "red"            # 411 runs, 54 tasks
