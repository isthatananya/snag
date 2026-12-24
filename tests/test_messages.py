"""What Snag says when it fires: the run's own loop, and only supported next moves."""
import io
import json

import pytest

from checkagent import hook
from checkagent.adapters.base import Step, error_line, error_signature
from checkagent.adapters.claude_code import parse_events
from checkagent.adapters.swe_agent import steps_from_pairs
from checkagent.rules import fire
from checkagent.tools import check_steps, compact_check, due_rule, rule_message


def S(tok, target="", line=None, raw=""):
    return Step(action=tok.rstrip("!"), error=tok.endswith("!"), target=target, raw=raw,
                error_sig=error_signature(line) if line else None, error_line=error_line(line) if line else None)


TYPE = "TypeError: bad date"


def test_error_line_is_readable_and_has_no_absolute_paths():
    assert error_line("x\nKeyError: 'a'") == "KeyError: 'a'"
    out = error_line(r"FileNotFoundError: C:\Users\me\repo\a.py and /home/me/repo/b.py")
    assert out == "FileNotFoundError: a.py and b.py"
    assert len(error_line("ValueError: " + "x" * 500)) <= 110
    assert error_line("") is None and error_line("all good") is None
    tb = 'Traceback (most recent call last):\n  File "a.py", line 1\ndjango.core.exceptions.ImproperlyConfigured: no settings'
    assert error_line(tb) == "django.core.exceptions.ImproperlyConfigured: no settings"


def test_loop_message_names_the_error_and_what_was_tried():
    run = [S("run_repro!", line=TYPE), S("edit", "utils/dates.py"), S("run_repro!", line=TYPE),
           S("edit!", "utils/dates.py", "rejected"), S("edit", "utils/parse.py"), S("run_repro!", line=TYPE)]
    t = compact_check(check_steps(run))
    assert "same error 3 times: TypeError: bad date" in t
    assert "3 edits to utils/dates.py and utils/parse.py (1 failed)" in t
    assert t.splitlines()[-1].startswith("next: don't repeat those") and "CA003" in t and len(t.splitlines()) <= 4


def test_only_the_command_makes_a_command_different():
    def bash(i, cmd, why):
        return [{"message": {"content": [{"type": "tool_use", "id": i, "name": "Bash", "input": {"command": cmd, "description": why}}]}},
                {"message": {"content": [{"type": "tool_result", "tool_use_id": i, "content": TYPE, "is_error": True}]}}]
    def said(*cmds):
        return compact_check(check_steps(parse_events([e for i, c in enumerate(cmds) for e in bash(str(i), c, f"try {i}")], end_with_submit=False)[0]))
    assert "different commands" not in said("python r.py", "python r.py", "python  r.py\n")
    long = "python r.py " + "x" * 400
    assert "3 different commands" in said(long + "1", long + "2", long + "3")        # `raw` is cut at 300


def test_setup_errors_get_setup_advice():
    run = [S("run_repro!", line="ModuleNotFoundError: No module named 'tests.settings'", raw=str(i)) for i in range(3)]
    assert "looks like setup" in compact_check(check_steps(run))


def test_missing_pieces_are_left_out():
    run = [Step(action="run_repro", error=True, error_sig="x") for _ in range(3)]
    t = compact_check(check_steps(run))
    assert "same error 3 times\n" in t and "since the first one" not in t and "None" not in t


def test_different_errors_behind_one_traceback_line_are_not_a_loop():
    tb = "Traceback (most recent call last):\n  File \"a.py\"\n"
    run = [S("run_repro!", line=tb + x) for x in ("pkg.Improper: a", "pkg.Missing: b", "pkg.Broken: c")]
    assert len({s.error_sig for s in run}) == 1
    assert not next(h for h in fire(run) if h["id"] == "CA003")["active"]


def test_rejected_edits_name_the_file():
    run = [S("view", "src/a.py"), S("edit!", "src/a.py", "String to replace not found")] + [S("edit!", "src/a.py", "String to replace not found")]
    assert "2 failed edits in a row on src/a.py: String to replace not found" in compact_check(check_steps(run))


def _verdict(ci, action="view", light="amber"):
    move = {"action": action, "next_state": "s", "adv": 0.03, "ci95": ci, "runs": 900, "tasks": 90, "won": None}
    return {"light": light, "state": "k", "meaning": "m", "adv_vs_base": {"value": -0.05, "ci95": [-0.07, -0.03], "from": "state"},
            "support": {"runs": 900, "tasks": 90}, "best_next": [move], "rules_hit": []}


def test_next_move_needs_an_interval_above_zero():
    assert "read code next did better (+3.0 pts" in compact_check(_verdict([0.01, 0.05]))
    for ci in ([-0.01, 0.07], [0.0, 0.06], [-0.05, -0.01], None):
        assert "next:" not in compact_check(_verdict(ci))
    assert "next:" not in compact_check(_verdict([0.01, 0.05], action="other"))


def test_hook_speaks_at_3_5_and_8(tmp_path, monkeypatch):
    monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
    log, spoke, lines = tmp_path / "s.jsonl", [], []
    for i in range(1, 10):
        lines += [json.dumps({"type": "assistant", "cwd": "/r", "message": {"content": [
                      {"type": "tool_use", "id": f"r{i}", "name": "Bash", "input": {"command": f"python repro.py {i}"}}]}}),
                  json.dumps({"type": "user", "message": {"content": [
                      {"type": "tool_result", "tool_use_id": f"r{i}", "content": TYPE, "is_error": True}]}})]
        log.write_text("\n".join(lines))
        monkeypatch.setattr("sys.stdin", io.StringIO(json.dumps({"session_id": "s", "transcript_path": str(log), "tool_use_id": f"r{i}",
                                                                 "tool_name": "Bash", "tool_input": {}, "cwd": "/r"})))
        buf = io.StringIO()
        monkeypatch.setattr("sys.stdout", buf)
        assert hook.main() == 0
        if "same error" in buf.getvalue():
            spoke.append(i)
    assert spoke == [3, 5, 8]


def test_different_names_are_different_errors():
    mods = [S("run_repro!", line=f"ModuleNotFoundError: No module named '{m}'") for m in "abc"]
    assert len({s.error_sig for s in mods}) == 1                                # one signature
    assert "same error" not in compact_check(check_steps(mods))                 # but no loop
    back = mods + [mods[2], mods[2]]
    assert "same error 3 times: ModuleNotFoundError: No module named 'c'" in compact_check(check_steps(back))
    nums = [S("run_repro!", line=f"IndexError: index {i} is out of range") for i in range(3)]
    assert "same error 3 times" in compact_check(check_steps(nums))


# ---- paths in the error line ----

@pytest.mark.parametrize("text,root,want", [
    ("FileNotFoundError: No such file: '/home/jo/my proj/a.py'", None, "FileNotFoundError: No such file: 'a.py'"),
    ("ImportError: no x (/home/jo/proj/pkg/a.py)", "/home/jo/proj", "ImportError: no x (pkg/a.py)"),
    ("OSError: bad C:\\Users\\Jo Smith\\proj\\src\\a.py here", None, "OSError: bad a.py here"),
    ("OSError: bad C:\\Users\\Jo Smith\\proj\\a.py", "c:/Users/Jo Smith/proj", "OSError: bad a.py"),
    ("ValueError: read/write https://x.com/a/b.html and src/a.py", None, "ValueError: read/write https://x.com/a/b.html and src/a.py"),
    ("OSError: file:///home/jo/x.py bad", None, "OSError: x.py bad"),
    ("bash: /secret.txt: Permission denied, error", None, "bash: secret.txt: Permission denied, error"),
    ("ValueError: '/' is not allowed", None, "ValueError: '/' is not allowed"),
    ("<tool_use_error>String to replace not found in file.\nString: x</tool_use_error>", None, "String to replace not found in file."),
    ("\x1b[31mValueError: bad\x1b[0m", None, "ValueError: bad")])
def test_error_line_paths(text, root, want):
    assert error_line(text, root) == want


# ---- the edited file ----

@pytest.mark.parametrize("cmd,want", [
    ("edit 12:15\nx\nend_of_edit", "pkg/open.py"),
    ("edit /testbed/django/a.py", "django/a.py"),
    ("sed -i 's/a;b/c/' pkg/a.py && python r.py", "pkg/a.py"),
    ("sed -i -e 's/a/b/' -e 's/c/d/' a.py; ls", "a.py"),
    ("sed -i 's/a/b/' a.py b.py", ""),           # two files: one target can't say so
    ("sed -i 's/a/b/' $f", "")])
def test_edit_target_is_the_file_or_nothing(cmd, want):
    s = steps_from_pairs([("open pkg/open.py", "(Open file: /repo/pkg/open.py)"), (cmd, "")])
    assert s[1].action == "edit" and s[1].target == want


def test_an_edit_with_an_unknown_file_leaves_the_edits_out():
    t = compact_check(check_steps([S("run_repro!", line=TYPE), S("edit", "a.py"), S("edit", ""), S("run_repro!", line=TYPE), S("run_repro!", line=TYPE)]))
    assert "same error 3 times" in t and "edits" not in t
    bad, ed = S("run_repro!", line=TYPE), {c: S("edit", f"{c}.py") for c in "abcde"}
    run = [bad, ed["a"], ed["b"], bad, ed["c"], bad, ed["d"], ed["e"], bad, bad]
    assert "5 edits to a.py, b.py and 3 more files" in compact_check(check_steps(run))


def test_rejected_edits_across_files_name_them_all():
    two = [S("edit!", "a.py", "not found"), S("edit!", "b.py", "not found")]
    assert "2 failed edits in a row on a.py and b.py: not found" in compact_check(check_steps(two))
    assert "failed edits in a row" not in compact_check(check_steps([S("edit!", "", "not found"), two[1]]))


# ---- when it speaks, and how much ----

def test_check_me_speaks_at_3_5_and_8_while_the_rule_keeps_firing():
    spoke = []
    for n in range(1, 13):
        v = check_steps([S("run_repro!", line=TYPE)] * n)
        assert (n >= 3) == any(h["id"] == "CA003" and h["active"] for h in v["rules_hit"])
        t = compact_check(v)
        if "CA003" in t:
            spoke.append(n)
            assert f"same error {n} times" in t
    assert spoke == [3, 5, 8]


def test_identical_rejections_give_one_warning_at_a_time_then_go_quiet():
    said = [compact_check(check_steps([S("edit!", "a.py", "String to replace not found")] * n)) for n in (2, 3, 4, 5, 6)]
    assert ["(CA001)" in t for t in said] == [True, True, False, True, False] and not any("CA003" in t for t in said)


def test_red_keeps_the_point_of_no_return_when_a_rule_speaks():
    v = check_steps([S("run_repro!", line=TYPE)] * 3)
    v["light"] = "red"
    t = compact_check(v)
    assert t.splitlines()[0].endswith("point of no return: under 5% of runs from here won") and "same error 3 times" in t


def test_every_message_is_under_5_lines_with_the_hook_prefix():
    for light in ("green", "amber", "red", "unknown"):
        for meaning in ("m", "state not in the atlas"):
            for now in (None, {"say": ["a", "b", "c"], "due": True}, {"say": None, "due": True}, {"say": ["a"], "due": False}):
                hit = {"id": "CA003", "name": "n", "status": "passed", "active": True, "fix_hint": "h", "now": now}
                for hits in ([], [hit]):
                    t = compact_check({**_verdict([0.01, 0.05], light=light), "meaning": meaning, "rules_hit": hits})
                    assert t.startswith(f"light: {light}") and len(t.splitlines()) < 5


def test_hook_and_check_me_say_the_same(tmp_path, monkeypatch):
    from checkagent.mcp_server import check_me
    monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
    log, lines, said = tmp_path / "s.jsonl", [], 0
    for i in range(1, 7):
        lines += [json.dumps({"cwd": "/r", "message": {"content": [{"type": "tool_use", "id": f"r{i}", "name": "Bash", "input": {"command": "python r.py"}}]}}),
                  json.dumps({"message": {"content": [{"type": "tool_result", "tool_use_id": f"r{i}", "content": TYPE, "is_error": True}]}})]
        log.write_text("\n".join(lines))
        monkeypatch.setattr("sys.stdin", io.StringIO(json.dumps({"session_id": "s", "transcript_path": str(log), "tool_use_id": f"r{i}",
            "hook_event_name": "PostToolUseFailure", "tool_name": "Bash", "tool_input": {}, "error": TYPE, "cwd": "/r"})))
        buf = io.StringIO()
        monkeypatch.setattr("sys.stdout", buf)
        hook.main()
        if buf.getvalue():
            said += 1
            assert json.loads(buf.getvalue())["hookSpecificOutput"]["additionalContext"] == "Snag:\n" + check_me(session_path=str(log))
    assert said == 2        # 3 and 5


@pytest.mark.parametrize("agent", ["claude-code", "codex"])
@pytest.mark.parametrize("light", ["green", "amber", "red", "unknown"])
def test_the_hook_speaks_only_for_a_proven_rule_that_is_due(light, agent, tmp_path, monkeypatch, capsys):
    monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
    rule = {"id": "CA003", "name": "n", "status": "passed", "active": True, "fix_hint": "h"}
    base = {**_verdict([0.01, 0.05], light=light), "state_light": light}        # the odds and a supported next move are there

    def said(sid, **hit):
        v = {**base, "rules_hit": [{**rule, **hit}] if hit else []}
        assert hook.speak({"session_id": sid, "hook_event_name": "PostToolUse"}, None, lambda: v, agent=agent) == 0
        return capsys.readouterr().out

    assert "odds:" in compact_check(base)                           # check_me still answers when asked
    assert said("a") == ""
    assert said("a", status="unproven") == "" and said("a", active=False) == ""
    assert said("a", now={"say": ["x"], "due": False, "key": "k", "count": 4}) == ""       # not its turn to speak
    due = {"say": ["loop", "next: stop"], "due": True, "key": "k", "count": 3}
    out = said("a", now=due)
    assert "loop\\nnext: stop (CA003)" in out
    assert said("a", now=due) == ""                                 # each loop once per count
    hint = said("b", now={**due, "say": None}) + said("c", now=None)
    assert hint.count("next: n: h (CA003)") >= 2                    # the general hint, on red too
    assert not any(w in out + hint for w in ("odds", "pts", "did better", "point of no return"))


def test_rejected_edits_on_an_unknown_file_give_the_hint_without_odds():
    v = check_steps([S("edit!", "", "not found")] * 2)
    t = rule_message(v, due_rule(v))
    assert t.splitlines()[1].startswith("next: edit-reject spiral: Stop editing.") and t.endswith("(CA001)") and "odds" not in t


# ---- the loop metric ----

def test_loop_metric():
    import importlib.util
    from pathlib import Path
    root = Path(__file__).resolve().parent.parent
    spec = importlib.util.spec_from_file_location("loop_metric", root / "scripts" / "loop_metric.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    e, f, ok = S("run_repro!", line=TYPE), S("run_repro!", line="KeyError: x"), S("view")
    assert m.loop([e] * 3) is None                                   # no steps left
    assert m.loop([e, f, e, ok, e, ok]) == (False, 0)
    assert m.loop([e, e, e, f, f, f, e, f]) == (True, 1)             # follows the first loop
    mods = [S("run_repro!", line=f"ModuleNotFoundError: No module named '{x}'") for x in "abc"]
    assert m.loop([*mods, ok]) == (False, 0) and m.loop([*mods, ok], m._exact) is None
    from checkagent.rules import load_runs
    r = m.summary([x["step_objs"] for x in load_runs() if x["split"] == "train"])
    assert (r["reached"], round(100 * r["hit_again_rate"]), round(r["mean_more_times"], 1)) == (5905, 71, 7.8)


def test_repeats_must_come_close_together():
    """Three hits spread over a long session are usually three separate problems."""
    bad = S("run_repro!", line=TYPE)

    def said(*gaps):
        run = [bad]
        for g in gaps:
            run += [S("view", "a.py")] * (g - 1) + [bad]
        return "same error" in compact_check(check_steps(run))
    assert said(1, 1) and said(1, 2) and said(2, 3)
    assert not said(6, 2) and not said(1, 54) and not said(66, 29) and not said(537, 42)
    assert said(200, 1, 1)                      # an old hit doesn't hide a new loop
    run = [bad] + [S("view", "a.py")] * 200 + [bad, bad, bad]
    assert "same error 3 times" in compact_check(check_steps(run))       # and isn't counted in it


def test_a_clean_summary_is_not_an_error():
    def said(line):
        return "same error" in compact_check(check_steps([S("run_repro!", line=line)] * 3))
    assert not said("0 errors, 5 warnings") and not said("24 passed, 0 failed")
    assert said("2 failed, 0 errors") and said("10 errors")
