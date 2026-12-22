"""The hook runs after every tool call: what it may load, and that its shortcut gives query 09's answers."""
import json
import random
import subprocess
import sys
from pathlib import Path

from checkagent import hook, lights
from checkagent.adapters import claude_code
from checkagent.adapters.base import Step
from checkagent.check import check_all
from checkagent.grammar import ACTIONS, walk_actions
from checkagent.tools import check_steps

ROOT = Path(__file__).resolve().parent.parent


def test_table_gives_the_same_rows_as_the_atlas():
    rng = random.Random(5)
    runs = [[rng.choice(ACTIONS) + rng.choice(["", "!"]) for _ in range(rng.randint(1, 25))] for _ in range(80)]
    states = lights.every_state()
    assert {k for r in runs for k in walk_actions(r)} <= set(states)
    for r, row in zip(runs, check_all(runs)):
        assert lights.light(r) == json.loads(json.dumps(row))
    st = [Step("view"), Step("edit", error=True), Step("edit", error=True)]
    assert check_steps(st, look=lights.light) == json.loads(json.dumps(check_steps(st)))


def test_table_is_rebuilt_when_the_atlas_or_the_query_changes(monkeypatch):
    lights.light(["view"])
    built = []
    real = lights.build
    monkeypatch.setattr(lights, "build", lambda: built.append(1) or real())
    lights.light(["view"])
    assert not built
    old = json.loads(lights.TABLE.read_text())
    lights.TABLE.write_text(json.dumps({**old, "stamp": "old"}))
    assert lights.light(["view"])["state"] == "R0E0T0P0|view|X0" and built == [1]
    lights.TABLE.write_text("{broken")
    lights.light(["view"])
    assert built == [1, 1]


def test_a_quiet_call_loads_nothing_slow(lights_table):
    lights.light(["view"])
    code = ("import io, json, sys; from checkagent import hook, lights; from pathlib import Path\n"
            f"lights.TABLE = Path({str(lights_table)!r})\n"
            "sys.stdin = io.StringIO(json.dumps({'tool_name': 'Read', 'tool_input': {'file_path': '/r/a.py'}, 'tool_response': 'x', 'cwd': '/r'}))\n"
            "assert hook.main() == 0\n"
            "print([m for m in ('numpy', 'relate', 'dataclasses', 'inspect', 'argparse', 'hashlib', 'threading', 'checkagent.rules', 'checkagent.adapters.swe_agent') if m in sys.modules])")
    r = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True, cwd=ROOT)
    assert r.stdout.strip().splitlines()[-1] == "[]", r.stdout + r.stderr


def test_the_early_exit_only_skips_what_could_not_speak():
    """A clean step is skipped only while every proven rule needs an error; the rules really behave that way."""
    from checkagent.rules import load_rules, statuses
    rng = random.Random(9)
    need = [r for r in load_rules() if getattr(r, "NEEDS_ERROR", False)]
    assert {r.ID for r in need} >= {i for i, s in statuses().items() if s == "passed"} and lights.load()["rules_need_error"]
    for _ in range(300):
        st = [Step(rng.choice(["edit", "run_repro", "view"]), "a.py", rng.random() < .6, error_sig="x") for _ in range(12)]
        for r in need:
            assert all(st[i].error for i in r.detect(st))


def test_a_proven_rule_that_fires_on_clean_steps_turns_the_early_exit_off(monkeypatch, tmp_path):
    from checkagent import rules
    monkeypatch.setattr(lights, "TABLE", tmp_path / "lights.json")
    monkeypatch.setattr(rules, "statuses", lambda: {"CA002": "passed"})       # read loop: fires on views
    assert lights.build()["rules_need_error"] is False
    view = [e for i in range(6) for f in ("a", "b") for e in (
        {"message": {"content": [{"type": "tool_use", "id": f"{f}{i}", "name": "Read", "input": {"file_path": f"/r/{f}.py"}}]}},
        {"message": {"content": [{"type": "tool_result", "tool_use_id": f"{f}{i}", "content": "x"}]}})]
    v = hook.verdict(view)
    assert v and any(h["id"] == "CA002" and h["active"] for h in v["rules_hit"])


def test_the_hook_knows_every_tool_the_adapter_reads():
    assert hook.STEPS == claude_code.SEARCH_TOOLS | claude_code.VIEW_TOOLS | claude_code.EDIT_TOOLS | {"Bash"}
