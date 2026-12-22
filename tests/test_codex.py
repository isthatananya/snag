"""Codex: the log adapter, the hook and the installer. The fixture is made up, in the shape 0.177.4 writes."""
import io
import json
import os
import subprocess
from pathlib import Path

import pytest

from checkagent import hook, install
from checkagent.adapters import codex, detect, parse
from checkagent.drift import check_drift
from checkagent.rules import fire

FIXTURE = Path(__file__).parent / "fixtures" / "codex_session.jsonl"
LINES = FIXTURE.read_text(encoding="utf-8").splitlines()
ROWS = [json.loads(x) for x in LINES]


def test_steps_from_a_log():
    steps = parse(FIXTURE)
    assert detect(FIXTURE).name == "codex"
    assert [s.token for s in steps] == [
        "search", "view", "create", "run_repro!", "run_repro!", "run_repro!", "edit!", "edit!", "edit", "edit_test",
        "search", "run_repro", "view", "run_tests", "edit", "submit"]
    assert steps[3].error_line == "TypeError: bad date" and steps[3].error_sig == steps[5].error_sig
    assert [s.target for s in steps[6:10]] == ["shop/dates.py"] * 3 + ["repro.py"]
    assert steps[6].error_line == "Failed to find expected lines in shop\\dates.py"
    assert not any("work" in s.target for s in steps if s.action in ("view", "edit", "create") and not s.command)


def test_both_loops_are_found():
    hits = {h["id"]: h for h in fire(parse(FIXTURE)[:8])}
    assert hits["CA003"]["at_steps"] == [6] and hits["CA001"]["active"]


@pytest.mark.parametrize("cmd, action", [
    ("Get-Content a.py | Select-Object -First 5", "view"), ("Get-ChildItem src", "search"), ("sed -n 1,9p a.py", "view"),
    ("& 'C:\\my env\\Scripts\\python.exe' -m pytest", "run_tests"), (".\\.venv\\Scripts\\python r.py", "run_repro"),
    ("Set-Location x\npython r.py", "run_repro"), ("$t=@'\nx\n'@\nnode a.js", "other"), ("cd x && rg foo", "search"),
    ("@'\npytest\n'@ | Set-Content a.py", "other"), ("", "other")])
def test_powershell_and_posix_commands(cmd, action):
    assert codex.command_action(cmd) == action


def test_powershell_error_is_named_by_its_first_line():
    out = "Get-Item: Cannot find path 'C:\\work\\x.py' because it does not exist.\nAt line:2 char:1\n+ Get-Item x.py\n    + CategoryInfo : NotFound\n"
    assert codex._why(out, "C:/work")[1] == "Get-Item: Cannot find path 'x.py' because it does not exist."


def test_logs_that_cannot_be_read_say_why(tmp_path):
    old = tmp_path / "old.jsonl"
    old.write_text(json.dumps({"type": "session_meta", "payload": {"id": "x", "cwd": "/r"}}), encoding="utf-8")
    with pytest.raises(ValueError, match="older format"):
        parse(old)
    packed = tmp_path / "rollout-1.jsonl.zst"
    packed.write_bytes(b"\x28\xb5\x2f\xfd")
    with pytest.raises(Exception):
        parse(packed)


def test_goal_check_events():
    ask, evs = codex.to_events(codex.read_file(FIXTURE))
    assert ask.startswith("Fix `parse_day`") and "notes.txt" not in ask
    assert sum(e.kind == "edit" for e in evs) == 3          # the two rejected patches changed nothing
    found = check_drift(ask, evs)
    assert [(f["signal"], f["file"]) for f in found] == [("broken_limit", "shop/config.py")]


class Session:
    """Replays the fixture and sends the events Codex sends: none after a rejected patch, for one."""

    def __init__(self, tmp_path, monkeypatch):
        self.log, self.mp = tmp_path / "rollout.jsonl", monkeypatch
        monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
        monkeypatch.setattr(hook, "GOAL_LOG", tmp_path / "goal.jsonl")

    def send(self, upto, event, tool, tid, argv=("codex",), **fields):
        self.log.write_text("\n".join(LINES[:upto]), encoding="utf-8")
        ev = {"session_id": "s", "transcript_path": str(self.log), "cwd": "C:\\work\\my shop", "hook_event_name": event,
              "tool_name": tool, "tool_use_id": tid, "tool_input": {"command": "x"}, **fields}
        buf = io.StringIO()
        self.mp.setattr("sys.stdin", io.StringIO(json.dumps(ev)))
        self.mp.setattr("sys.stdout", buf)
        assert hook.main(list(argv)) == 0
        return json.loads(buf.getvalue())["hookSpecificOutput"] if buf.getvalue() else {}

    def replay(self, argv=("codex",)):
        """Every message, with the event that carried it."""
        out = []
        for i, r in enumerate(ROWS):
            p = r["payload"]
            it = p.get("item") or {}
            got = {}
            if p.get("type") == "custom_tool_call" and "apply_patch" in p["input"]:
                got = self.send(i + 1, "PreToolUse", "apply_patch", "exec-new", argv)
            elif it.get("type") in ("CommandExecution", "FileChange"):
                got = self.send(i + 1, "PostToolUse", "Bash" if it["type"] == "CommandExecution" else "apply_patch", it["id"], argv)
            if got:
                out.append((got["hookEventName"], got["additionalContext"]))
        return out


@pytest.fixture
def session(tmp_path, monkeypatch):
    return Session(tmp_path, monkeypatch)


def test_live_warnings(session):
    said = session.replay()
    loop = [x for x in said if "same error 3 times: TypeError: bad date" in x[1]]
    edits = [x for x in said if "2 failed edits in a row on shop/dates.py" in x[1]]
    assert [x[0] for x in loop] == ["PostToolUse"]
    assert [x[0] for x in edits] == ["PreToolUse"]          # when the third patch is about to run
    assert all(len(x[1].splitlines()) <= 5 for x in said)
    assert not any("goal check" in x[1] for x in said)


def test_amber_with_nothing_to_suggest_is_silent(session):
    i = next(i for i, r in enumerate(ROWS) if (r["payload"].get("item") or {}).get("exit_code") == 1)
    assert session.send(i + 1, "PostToolUse", "Bash", ROWS[i]["payload"]["item"]["id"]) == {}
    amber = [t for _, t in session.replay() if t.startswith("Snag:\nlight: amber")]
    assert amber and all("next: " in t or "(CA" in t for t in amber)


def test_goal_check_is_opt_in_and_speaks_on_the_edit(session):
    said = session.replay(("codex", "--goal-check"))
    assert said[-1][0] == "PostToolUse"
    assert "you edited shop/config.py, but the request says not to change shop/config.py" in said[-1][1]


def test_calls_that_finished_later_are_left_out(session):
    at = [i for i, r in enumerate(ROWS) if (r["payload"].get("item") or {}).get("exit_code") == 1][:3]
    ids = [ROWS[i]["payload"]["item"]["id"] for i in at]
    assert "same error" not in str(session.send(at[2] + 1, "PostToolUse", "Bash", ids[1]))
    assert "same error 3 times" in str(session.send(at[2] + 1, "PostToolUse", "Bash", ids[2]))


def test_the_call_is_added_when_the_log_is_late_or_missing(session):
    at = [i for i, r in enumerate(ROWS) if (r["payload"].get("item") or {}).get("exit_code") == 1][2]
    late = dict(tool_input={"command": "$env:PYTHONIOENCODING='utf-8'; python repro.py"}, tool_response="Traceback (most recent call last):\nTypeError: bad date\n")
    assert "same error 3 times" in str(session.send(at, "PostToolUse", "Bash", "exec-late", **late))
    assert "same error" not in str(session.send(at, "PostToolUse", "Bash", "exec-late", transcript_path=None, **late))


def test_other_tools_and_events_are_ignored(session):
    assert session.send(len(LINES), "PostToolUse", "spawn_agent", "x") == {}
    assert session.send(len(LINES), "PreToolUse", "Bash", "x") == {}


def test_install_upgrade_uninstall(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("CODEX_HOME", str(tmp_path))
    f = tmp_path / "hooks.json"
    mine = {"hooks": {"PostToolUse": [{"matcher": "Bash", "hooks": [{"type": "command", "command": "my-lint"}]}]}}
    f.write_text(json.dumps(mine), encoding="utf-8")
    assert install.main(["codex"]) == 0 and "/hooks" in capsys.readouterr().out
    assert install.main(["codex", "--goal-check"]) == 0
    hooks = json.loads(f.read_text(encoding="utf-8"))["hooks"]
    assert [len(hooks[e]) for e in ("PreToolUse", "PostToolUse")] == [1, 2]
    assert hooks["PostToolUse"][1]["hooks"][0]["command"].endswith("codex --goal-check")
    assert install.main(["codex", "--uninstall"]) == 0 and json.loads(f.read_text(encoding="utf-8")) == mine
    f.unlink()
    install.main(["codex"])
    install.main(["codex", "--uninstall"])
    assert not f.exists()


def test_install_dry_run_and_missing_codex(tmp_path, monkeypatch):
    monkeypatch.setenv("CODEX_HOME", str(tmp_path))
    assert install.main(["codex", "--dry-run"]) == 0 and not (tmp_path / "hooks.json").exists()
    monkeypatch.setenv("CODEX_HOME", str(tmp_path / "none"))
    assert install.main(["codex"]) == 1


@pytest.mark.parametrize("folder", ["plain", "with space"])
def test_the_command_runs_in_the_shell_codex_uses(tmp_path, monkeypatch, folder):
    root = tmp_path / folder
    (root / "checkagent").mkdir(parents=True)
    (root / "checkagent" / "hook_start.py").write_text("import sys; print(sys.argv[1:], sys.stdin.read())", encoding="utf-8")
    monkeypatch.setattr(install, "ROOT", root)
    cmd = install.codex_command(goal_check=True)
    shell = ["powershell", "-NoProfile", "-Command", cmd] if os.name == "nt" else ["sh", "-c", cmd]
    r = subprocess.run(shell, input="event", capture_output=True, text=True)
    assert r.stdout.strip() == "['codex', '--goal-check'] event", r.stderr


def test_skipping_lines_changes_nothing():
    assert codex.read_file(FIXTURE) == codex.read_records(LINES)
