"""The hook against the events Claude Code sends (field names from events recorded on 2.1.355), and the installer."""
import io
import json
import shutil
import subprocess

import pytest

from checkagent import hook
from checkagent.install import EVENTS, add_hook, event_command, remove_hook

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

    def fail(self, call, text, in_transcript=True):
        tid = self.use(call)
        if in_transcript:
            self.result(tid, text, True)
        return self.send("PostToolUseFailure", tool_name=call[0], tool_input=call[1], tool_use_id=tid, error=text, is_interrupt=False)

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


def test_batch_ignores_calls_that_sent_their_own_event(session):
    for _ in range(3):
        tid = session.use(BASH)
        session.result(tid, TB, True)
        assert session.send("PostToolBatch", tool_calls=[{"tool_name": "Bash", "tool_input": BASH[1], "tool_use_id": tid, "tool_response": TB}]) == {}


def test_success_event_keeps_its_name(session):
    session.fail(BASH, TB)
    tid = session.use(("Read", {"file_path": CWD + "\\app.py"}))
    out = session.send("PostToolUse", tool_name="Read", tool_input={"file_path": CWD + "\\app.py"}, tool_use_id=tid,
                       tool_response={"type": "text", "file": {"content": "x = 1"}})
    assert out["hookEventName"] == "PostToolUse"


def test_parallel_calls_are_judged_one_at_a_time(session):
    """Three failing calls in one batch: each hook must see its own call last, not its siblings'."""
    ids = [session.use(BASH) for _ in range(3)]
    out = []
    for i, tid in enumerate(ids):
        out.append(session.send("PostToolUseFailure", tool_name="Bash", tool_input=BASH[1], tool_use_id=tid, error=TB))
        session.result(tid, TB, True)
    assert ["same error" in o.get("additionalContext", "") for o in out] == [False, False, True]


def test_goal_check_only_looks_at_edits_that_happened(session, monkeypatch):
    monkeypatch.setenv("SNAG_GOAL_CHECK", "1")
    session.lines.append({"type": "user", "cwd": CWD, "message": {"content": "Fix `slugify`, see `normalize_accents`, don't touch app.py"}})
    assert "goal check" not in str(session.reject(EDIT)) + str(session.reject(EDIT))


# ---- installer ----

def ours(cfg):
    return {e: sum("checkagent hook" in x["command"] for h in hs for x in h["hooks"]) for e, hs in cfg.get("hooks", {}).items()}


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


def test_uninstall_leaves_nothing_behind(tmp_path):
    f = tmp_path / "settings.json"
    add_hook(f, goal_check=True)
    assert set(json.loads(f.read_text())["hooks"]) == set(EVENTS)
    assert remove_hook(f) and json.loads(f.read_text()) == {}


@pytest.mark.skipif(not shutil.which("bash"), reason="needs bash")
def test_batch_command_starts_python_only_for_a_rejected_call(monkeypatch):
    monkeypatch.setattr("checkagent.install.hook_command", lambda: "cat")
    run = lambda text: subprocess.run([shutil.which("bash"), "-c", event_command("PostToolBatch")], input=text.encode(), capture_output=True).stdout.decode()
    assert run('{"tool_response": "ok"}') == ""
    said = json.dumps({"tool_response": NOT_FOUND + " 100% \\n $HOME `x`"})
    assert run(said) == said
