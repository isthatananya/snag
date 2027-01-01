"""doctor, log, and what a first-time user sees when something is missing."""
import json
import os
from pathlib import Path

import pytest

from checkagent import doctor, hook
from checkagent.__main__ import main as cli
from checkagent.install import add_codex_hook, add_hook


@pytest.fixture
def home(tmp_path, monkeypatch):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path / "claude"))
    monkeypatch.setenv("CODEX_HOME", str(tmp_path / "codex"))
    monkeypatch.setenv("HOME", str(tmp_path))            # doctor runs the real hook, which writes ~/.snag
    monkeypatch.setenv("USERPROFILE", str(tmp_path))
    monkeypatch.setattr(doctor, "claude_version", lambda: (2, 1, 355))
    return tmp_path


def test_doctor_before_and_after_install(home, capsys):
    assert doctor.doctor() == 1 and "Install it with" in capsys.readouterr().out
    add_hook(home / "claude" / "settings.json")
    add_codex_hook(home / "codex" / "hooks.json")
    before = (home / "claude" / "settings.json").read_text()
    assert doctor.doctor() == 0
    out = capsys.readouterr().out
    assert out.count("same error 3 times: TypeError: bad date") == 2 and "/hooks" in out
    assert (home / "claude" / "settings.json").read_text() == before
    assert not os.path.exists(os.environ["SNAG_LOG"])               # the check is not a warning


def test_windows_commands_are_split():
    assert doctor.words({"command": "& 'C:/Jo''s dir/python.exe' -S C:/snag/hook_start.py codex"}) == [
        "C:/Jo's dir/python.exe", "-S", "C:/snag/hook_start.py", "codex"]
    assert doctor.words({"command": "C:/py/python.exe -S C:/a.py codex"})[0] == "C:/py/python.exe"


def test_a_missing_package_says_what_to_run(monkeypatch, capsys):
    from checkagent import __main__ as entry

    def gone():
        raise ModuleNotFoundError("No module named 'mcp'", name="mcp")
    monkeypatch.setattr(entry, "main", gone)
    assert entry.run() == 1 and "requirements-dev.txt" in capsys.readouterr().err


def test_doctor_reports_a_moved_folder(home, capsys):
    f = home / "claude" / "settings.json"
    add_hook(f)
    f.write_text(f.read_text().replace("hook_start.py", "gone/hook_start.py").replace("checkagent/gone", "gone/checkagent"))
    assert doctor.doctor() == 1 and "doesn't work" in capsys.readouterr().out


def test_doctor_shows_why_the_hook_failed(home, capsys):
    add_hook(home / "claude" / "settings.json")
    (home / ".snag").write_text("a file where the folder should go")        # the light table can't be saved
    assert doctor.doctor() == 1
    assert "no warning on the third identical error: FileExistsError" in capsys.readouterr().out


def test_doctor_shows_the_last_real_failure(home, capsys):
    add_hook(home / "claude" / "settings.json")
    Path(hook.error_file()).write_text("2027-01-02 10:00\nTraceback (most recent call last):\nKeyError: 'state'\n")
    assert doctor.doctor() == 0
    out = capsys.readouterr().out
    assert "last hook failure, 2027-01-02 10:00: KeyError: 'state'" in out and hook.error_file() in out


def test_warnings_reach_the_person_and_the_log(capsys):
    assert doctor.show_log() == 0 and "No warnings yet" in capsys.readouterr().out
    ev = {"hook_event_name": "PostToolUseFailure", "cwd": "C:\\work\\shop"}
    hook._say(ev, "light: amber (x)\nsame error 3 times: boom\nnext: stop")
    hook._log(ev, "light: amber (x)\nsame error 3 times: boom\nnext: stop", "claude-code")
    assert json.loads(capsys.readouterr().out)["systemMessage"] == "Snag: same error 3 times: boom"
    hook._say(ev, "light: red (x)", "codex")
    hook._log(ev, "light: red (x)", "codex", shown=False)
    assert "systemMessage" not in json.loads(capsys.readouterr().out)
    doctor.show_log()
    out = capsys.readouterr().out
    assert "claude-code  shop" in out and "same error 3 times: boom" in out and "2 warnings in" in out
    assert out.count("not shown to the agent") == 1


def test_a_missing_log_is_not_a_traceback(capsys, monkeypatch):
    monkeypatch.setattr("sys.argv", ["checkagent", "check", "--log", "nope.jsonl"])
    with pytest.raises(SystemExit) as e:
        cli()
    assert e.value.code == 2 and "no such file: nope.jsonl" in capsys.readouterr().err
