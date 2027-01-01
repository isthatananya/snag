"""The hook against the events Claude Code sends (field names from events recorded on 2.1.355), and the installer."""
import io
import json
import os
import subprocess
from pathlib import Path

import pytest

from checkagent import hook, install
from checkagent.adapters.claude_code import parse_events
from checkagent.install import EVENTS, add_hook, hook_entry, remove_hook

CWD = "C:\\work\\shop"
TB = 'Exit code 1\nTraceback (most recent call last):\r\n  File "C:\\work\\shop\\repro.py", line 1\r\nTypeError: bad date'
NOT_FOUND = "<tool_use_error>String to replace not found in file.\nString: x</tool_use_error>"
BASH = ("Bash", {"command": "python repro.py"})
EDIT = ("Edit", {"file_path": CWD + "\\app.py", "old_string": "x", "new_string": "y"})


class Session:
    """Writes the transcript and sends the hook what Claude Code would."""

    def __init__(self, tmp_path, monkeypatch):
        self.log, self.mp, self.lines, self.n = tmp_path / "s.jsonl", monkeypatch, [], 0
        monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
        monkeypatch.setenv("SNAG_GOAL_CHECK", "0")

    def use(self, call):
        self.n += 1
        self.lines.append({"type": "assistant", "cwd": CWD, "message": {"content": [
            {"type": "tool_use", "id": f"t{self.n}", "name": call[0], "input": call[1]}]}})
        return f"t{self.n}"

    def result(self, tid, text, err):
        self.lines.append({"type": "user", "message": {"content": [
            {"type": "tool_result", "tool_use_id": tid, "content": text, "is_error": err}]}})

    def send(self, event, **fields):
        self.log.write_text("\n".join(map(json.dumps, self.lines)), encoding="utf-8")
        ev = {"session_id": "s", "transcript_path": str(self.log), "cwd": CWD, "hook_event_name": event, **fields}
        self.mp.setattr("sys.stdin", io.StringIO(json.dumps(ev)))
        buf = io.StringIO()
        self.mp.setattr("sys.stdout", buf)
        assert hook.main() == 0
        return json.loads(buf.getvalue())["hookSpecificOutput"] if buf.getvalue() else {}

    def fail(self, call, text, in_transcript=True, **fields):
        tid = self.use(call)
        if in_transcript:
            self.result(tid, text, True)
        return self.send("PostToolUseFailure", tool_name=call[0], tool_input=call[1], tool_use_id=tid, error=text, is_interrupt=False, **fields)

    def succeed(self, call, text):
        tid = self.use(call)
        self.result(tid, text, False)
        return self.send("PostToolUse", tool_name=call[0], tool_input=call[1], tool_use_id=tid, tool_response=text)

    def reject(self, call, text=NOT_FOUND):
        tid = self.use(call)
        self.result(tid, text, True)
        return self.send("PostToolBatch", tool_calls=[{"tool_name": call[0], "tool_input": call[1], "tool_use_id": tid, "tool_response": text}])


@pytest.fixture
def session(tmp_path, monkeypatch):
    return Session(tmp_path, monkeypatch)


@pytest.mark.parametrize("in_transcript", [True, False])
def test_failed_commands_reach_the_loop_warning(session, in_transcript):
    out = []
    for _ in range(3):
        out.append(session.fail(BASH, TB, in_transcript))
        if not in_transcript:                   # it lands there before the next call
            session.result(f"t{session.n}", TB, True)
    assert "same error 3 times: TypeError: bad date" in out[2]["additionalContext"]
    assert out[2]["hookEventName"] == "PostToolUseFailure"          # the name received, or Claude Code drops it


def test_rejected_edits_come_in_the_batch_event(session):
    assert session.reject(EDIT) == {}                               # one rejection: nothing, not even the light
    out = session.reject(EDIT)
    assert out["hookEventName"] == "PostToolBatch"
    assert "2 failed edits in a row on app.py: String to replace not found in file." in out["additionalContext"]


def test_calls_repeated_in_the_transcript_count_once(session):
    """Claude Code also logs each API request, which holds the same tool calls and results again."""
    for _ in range(2):
        out = session.fail(BASH, TB)
        session.lines += [{"type": "api-request-blob", "message": e["message"]} for e in session.lines[-2:]]
    assert "same error" not in str(out)
    assert "same error 3 times" in session.fail(BASH, TB)["additionalContext"]
    assert [s.token for s in parse_events(session.lines, end_with_submit=False)[0]] == ["run_repro!"] * 3


def test_batch_ignores_calls_that_sent_their_own_event(session):
    for _ in range(3):
        tid = session.use(BASH)
        session.result(tid, TB, True)
        assert session.send("PostToolBatch", tool_calls=[{"tool_name": "Bash", "tool_input": BASH[1], "tool_use_id": tid, "tool_response": TB}]) == {}


def test_an_amber_light_alone_is_silent(session):
    """check_me has odds and a next move for these states; the hook keeps them to itself."""
    from checkagent.tools import check_steps, compact_check
    assert session.succeed(EDIT, "ok") == {} and session.succeed(("Grep", {"pattern": "x"}), "app.py") == {}
    t = compact_check(check_steps(parse_events(session.lines, end_with_submit=False)[0]))
    assert "light: amber" in t and "odds:" in t and "next: runs that ran the tests next did better" in t


def test_parallel_calls_are_judged_one_at_a_time(session):
    """Three failing calls in one batch: each hook must see its own call last, not its siblings'."""
    ids = [session.use(BASH) for _ in range(3)]
    out = []
    for i, tid in enumerate(ids):
        out.append(session.send("PostToolUseFailure", tool_name="Bash", tool_input=BASH[1], tool_use_id=tid, error=TB))
        session.result(tid, TB, True)
    assert ["same error" in o.get("additionalContext", "") for o in out] == [False, False, True]


def test_a_subagent_has_its_own_history(session):
    """Hooks for a subagent's calls name the session's transcript, but its calls are logged beside it."""
    def subagent_fails(n):
        lines = [{"type": kind, "isSidechain": True, "agentId": "a1", "cwd": CWD, "message": {"content": [block]}}
                 for i in range(n) for kind, block in (
                     ("assistant", {"type": "tool_use", "id": f"sub{i}", "name": "Bash", "input": BASH[1]}),
                     ("user", {"type": "tool_result", "tool_use_id": f"sub{i}", "content": TB, "is_error": True}))]
        log = session.log.with_suffix("") / "subagents" / "agent-a1.jsonl"
        log.parent.mkdir(parents=True, exist_ok=True)
        log.write_text("\n".join(json.dumps(x, separators=(",", ":")) for x in lines), encoding="utf-8")      # as Claude Code writes it
        return session.send("PostToolUseFailure", agent_id="a1", tool_name="Bash", tool_input=BASH[1], tool_use_id=f"sub{n - 1}", error=TB)

    session.fail(BASH, TB)
    session.fail(BASH, TB)
    assert subagent_fails(1) == {}                                  # the session's two errors are not its own
    assert "same error 3 times" in session.fail(BASH, TB)["additionalContext"]
    assert subagent_fails(2) == {}
    assert "same error 3 times" in subagent_fails(3)["additionalContext"]       # the session hearing this is no reason to skip it


def test_a_warning_is_given_even_if_it_cannot_be_remembered(session):
    hook.SEEN.write_text("a file where the folder should go")
    session.fail(BASH, TB)
    session.fail(BASH, TB)
    assert "same error 3 times" in session.fail(BASH, TB)["additionalContext"]
    assert "FileExistsError" in Path(hook.error_file()).read_text(encoding="utf-8")


@pytest.mark.parametrize("argv", [[], ["codex"]])
def test_a_crash_is_silent_but_kept(argv, monkeypatch, capsys):
    monkeypatch.setattr("sys.stdin", io.StringIO(json.dumps({"tool_name": "Bash", "tool_input": {"command": "ls"}, "tool_response": "x"})))
    monkeypatch.setattr(hook, "speak", lambda *a, **k: 1 / 0)
    assert hook.main(argv) == 0 and capsys.readouterr().out == ""
    assert "ZeroDivisionError" in Path(hook.error_file()).read_text(encoding="utf-8")


def test_goal_check_only_looks_at_edits_that_happened(session, monkeypatch):
    monkeypatch.setenv("SNAG_GOAL_CHECK", "1")
    session.lines.append({"type": "user", "cwd": CWD, "message": {"content": "Fix `slugify`, see `normalize_accents`, don't touch app.py"}})
    assert "goal check" not in str(session.reject(EDIT)) + str(session.reject(EDIT))


def test_a_trial_logs_every_warning_and_shows_half_of_the_sessions(tmp_path, monkeypatch):
    log = tmp_path / "warnings.jsonl"
    monkeypatch.setenv("SNAG_LOG", str(log))
    monkeypatch.setenv("SNAG_TRIAL", "1")
    shown = {}
    for i in range(40):
        s = Session(tmp_path, monkeypatch)
        said = ["same error" in str(s.fail(BASH, TB, session_id=f"s{i}")) for _ in range(5)]
        shown[f"s{i}"] = said[2]
        assert said == [False, False, said[2], False, said[2]]           # 3 and 5, both or neither
    rows = [json.loads(x) for x in log.read_text(encoding="utf-8").splitlines()]
    assert len(rows) == 80 and all(r["shown"] == shown[r["session"]] and r["rule"] == "CA003" for r in rows)
    assert [r["step"] for r in rows[:2]] == [3, 5]
    assert 10 <= sum(shown.values()) <= 30


def test_without_a_trial_every_session_is_warned(tmp_path, monkeypatch):
    for i in range(10):
        s = Session(tmp_path, monkeypatch)
        assert "same error" in str([s.fail(BASH, TB, session_id=f"s{i}") for _ in range(3)])


# ---- installer ----

def ours(cfg):
    return {e: sum(install._is_ours(x) for h in hs for x in h["hooks"]) for e, hs in cfg.get("hooks", {}).items()}


def test_install_upgrades_a_post_tool_use_only_install(tmp_path):
    f = tmp_path / "settings.json"
    mine = {"matcher": "Bash", "hooks": [{"type": "command", "command": "mine"}]}
    old = {"matcher": "*", "hooks": [{"type": "command", "command": 'PYTHONPATH="/old" "py" -m checkagent hook', "timeout": 30}]}
    f.write_text(json.dumps({"note": "a — b", "hooks": {"PostToolUse": [mine, old], "Stop": [mine]}}), encoding="utf-8")
    add_hook(f)
    add_hook(f)
    cfg = json.loads(f.read_text(encoding="utf-8"))
    assert ours(cfg) == {"PostToolUse": 1, "Stop": 0, "PostToolUseFailure": 1, "PostToolBatch": 1}
    assert mine in cfg["hooks"]["PostToolUse"] and "/old" not in f.read_text(encoding="utf-8")
    assert "a — b" in f.read_text(encoding="utf-8")                # other settings are not re-escaped
    assert remove_hook(f)
    assert json.loads(f.read_text(encoding="utf-8")) == {"note": "a — b", "hooks": {"PostToolUse": [mine], "Stop": [mine]}}
    assert not remove_hook(f)


@pytest.mark.parametrize("end", [b"\n", b"\r\n"])
def test_install_keeps_line_endings(tmp_path, end):
    f = tmp_path / "settings.json"
    before = json.dumps({"a": 1, "b": 2}, indent=2).encode().replace(b"\n", end) + end
    f.write_bytes(before)
    add_hook(f)
    assert f.read_bytes().count(b"\n") == f.read_bytes().count(end) and b"\r\r" not in f.read_bytes()
    assert remove_hook(f) and f.read_bytes() == before


def test_a_plain_install_turns_the_goal_check_off(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path))
    monkeypatch.setattr(install, "claude_version", lambda: None)
    f = tmp_path / "settings.json"
    env = lambda: json.loads(f.read_text(encoding="utf-8")).get("env")
    f.write_text(json.dumps({"env": {"A": "1"}}), encoding="utf-8")
    assert install.main(["claude-code", "--goal-check"]) == 0 and env() == {"A": "1", "SNAG_GOAL_CHECK": "1"}
    assert install.main(["claude-code", "--dry-run"]) == 0 and "SNAG_GOAL_CHECK" in env()      # a dry run changes nothing
    capsys.readouterr()
    assert install.main(["claude-code"]) == 0 and env() == {"A": "1"}
    assert "goal check: off" in capsys.readouterr().out
    assert set(json.loads(f.read_text(encoding="utf-8"))["hooks"]) == set(EVENTS)              # the hook itself stays
    f.unlink()
    add_hook(f, goal_check=True)
    add_hook(f)
    assert env() is None                                            # nor an empty block of our own


def test_uninstall_leaves_nothing_behind(tmp_path):
    f = tmp_path / "settings.json"
    add_hook(f, goal_check=True)
    assert set(json.loads(f.read_text())["hooks"]) == set(EVENTS)
    assert remove_hook(f) and json.loads(f.read_text()) == {}


@pytest.mark.parametrize("text", ['{\n  // my notes\n  "a": 1\n}', '{"a": 1,}', "", "[]", '{"hooks": []}'])
def test_settings_we_cannot_read_are_left_alone(tmp_path, monkeypatch, text):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path))
    monkeypatch.setattr(install, "claude_version", lambda: None)
    f = tmp_path / "settings.json"
    f.write_text(text, encoding="utf-8")
    for args in (["claude-code"], ["claude-code", "--uninstall"]):
        with pytest.raises(SystemExit) as e:
            install.main(args)
        assert str(f) in str(e.value) and "Nothing was changed" in str(e.value)
    assert f.read_text(encoding="utf-8") == text and os.listdir(tmp_path) == ["settings.json"]


def test_a_failed_save_keeps_the_old_settings(tmp_path, monkeypatch):
    f = tmp_path / "settings.json"
    f.write_text('{"a": 1}', encoding="utf-8")

    def full_disk(*_):
        raise OSError("disk full")
    monkeypatch.setattr(install.os, "replace", full_disk)
    with pytest.raises(SystemExit) as e:
        add_hook(f)
    assert "disk full" in str(e.value)
    assert f.read_text(encoding="utf-8") == '{"a": 1}' and not list(tmp_path.glob("*.snag-tmp"))


@pytest.mark.skipif(os.name == "nt", reason="needs POSIX links and permissions")
def test_saving_keeps_links_permissions_and_a_copy(tmp_path):
    real, f = tmp_path / "dotfiles.json", tmp_path / "settings.json"
    real.write_text('{"a": 1}', encoding="utf-8")
    real.chmod(0o600)
    f.symlink_to(real)
    add_hook(f)
    assert f.is_symlink() and "hook_start.py" in real.read_text(encoding="utf-8") and real.stat().st_mode & 0o777 == 0o600
    backup = tmp_path / "dotfiles.json.snag-backup"
    assert backup.read_text(encoding="utf-8") == '{"a": 1}' and backup.stat().st_mode & 0o777 == 0o600


@pytest.mark.parametrize("args", [["claude-code", "--scope", "project"], ["claude-code", "--uninstall", "--dry-run"]])
def test_an_option_that_would_be_ignored_is_refused(tmp_path, monkeypatch, args):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path))
    with pytest.raises(SystemExit) as e:
        install.main(args)
    assert e.value.code == 2 and not os.listdir(tmp_path)


def test_uninstalling_mcp_removes_the_server_and_only_our_skill_files(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path))
    monkeypatch.setattr(install.shutil, "which", lambda _: "claude")
    ran = []
    monkeypatch.setattr(install.subprocess, "run", lambda cmd, **_: ran.append(cmd) or subprocess.CompletedProcess(cmd, 0))
    skill = tmp_path / "skills" / "check-agent"
    install.shutil.copytree(install.SKILL, skill)
    (skill / "mine.md").write_text("x")
    assert install.main(["claude-code", "--mcp", "--uninstall", "--scope", "project"]) == 0
    assert ran == [["claude", "mcp", "remove", "checkagent", "--scope", "project"]] and os.listdir(skill) == ["mine.md"]
    (skill / "mine.md").unlink()
    install.main(["claude-code", "--mcp", "--uninstall"])
    assert not skill.exists()


def launch(ev: dict, home, **env):
    """The installed command, run the way Claude Code runs it."""
    e = hook_entry()
    return subprocess.run([e["command"], *e["args"]], input=json.dumps(ev, ensure_ascii=False).encode(), capture_output=True,
                          env={**os.environ, "HOME": str(home), "USERPROFILE": str(home), "TMPDIR": str(home), **env})


def test_installed_command_end_to_end(tmp_path):
    """From a bare home: it builds its table without site-packages, then answers; non-ASCII input is UTF-8."""
    calls = [{"tool_name": "Edit", "tool_input": {**EDIT[1], "new_string": "naïve “ł” 日本"}, "tool_use_id": i, "tool_response": NOT_FOUND} for i in "ab"]
    ev = {"session_id": "s", "cwd": CWD, "hook_event_name": "PostToolBatch", "tool_calls": calls[1:]}
    log = tmp_path / "s.jsonl"
    log.write_text("\n".join(json.dumps(x) for c in calls for x in (
        {"message": {"content": [{"type": "tool_use", "id": c["tool_use_id"], "name": "Edit", "input": c["tool_input"]}]}},
        {"message": {"content": [{"type": "tool_result", "tool_use_id": c["tool_use_id"], "content": NOT_FOUND, "is_error": True}]}})), encoding="utf-8")
    r = launch({**ev, "transcript_path": str(log)}, tmp_path)
    assert "2 failed edits in a row" in r.stdout.decode(), r.stderr.decode()
    assert (tmp_path / ".snag" / "lights.json").exists()


def test_batch_without_a_rejection_stops_at_once(tmp_path):
    r = launch({"hook_event_name": "PostToolBatch", "tool_calls": [{"tool_name": "Bash", "tool_response": "ok"}]}, tmp_path)
    assert (r.returncode, r.stdout, r.stderr) == (0, b"", b"") and not (tmp_path / ".snag").exists()


def test_install_refuses_a_claude_code_without_exec_hooks(tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("CLAUDE_CONFIG_DIR", str(tmp_path))
    monkeypatch.setattr(install, "claude_version", lambda: (2, 1, 100))
    assert install.main(["claude-code"]) == 1 and "too old" in capsys.readouterr().out
    assert not (tmp_path / "settings.json").exists()
