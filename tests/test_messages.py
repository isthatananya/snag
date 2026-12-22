"""What Snag says when it fires: the run's own loop, and only supported next moves."""
import io
import json

from checkagent import hook
from checkagent.adapters.base import Step, error_line, error_signature
from checkagent.adapters.claude_code import parse_events
from checkagent.rules import fire
from checkagent.tools import check_steps, compact_check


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
    assert "3 edits to utils/dates.py, utils/parse.py (1 failed)" in t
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
