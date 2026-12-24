"""Goal check: edits against the user's own words."""
import io
import json

from checkagent import hook
from checkagent.drift import Event, check_drift, limits, message, read_session, terms

ASK = "`slugify` in the text helpers drops accents, see `normalize_accents`. Fix it."


def ev(kind, path="", query="", output=""):
    return Event(kind, path, query, output)


def test_terms_skip_plain_words():
    assert terms(ASK) == {"slugify", "normalize_accents"}
    assert terms("make it faster please") == set()


def test_unlinked_edit_fires_once_per_file():
    run = [ev("view", "src/billing.py", "", "def charge(): ..."), ev("edit", "src/billing.py"), ev("edit", "src/billing.py")]
    got = check_drift(ASK, run)
    assert [(f["signal"], f["file"], f["step"]) for f in got] == [("unlinked_edit", "src/billing.py", 1)]


def test_linked_edits_stay_quiet():
    seen = [ev("view", "src/text.py", "", "from .fold import x\ndef slugify(s): ..."), ev("edit", "src/text.py"), ev("edit", "src/fold.py")]
    assert check_drift(ASK, seen) == []                                                     # content, then import
    assert check_drift(ASK, [ev("search", "", "slugify", "src/a.py:3: slugify(x)"), ev("edit", "src/a.py")]) == []
    assert check_drift(ASK + " It's in src/b.py", [ev("edit", "src/b.py")]) == []           # named
    assert check_drift(ASK, [ev("create", "repro.py"), ev("edit", "repro.py")]) == []       # its own file


def test_vague_request_gives_no_opinion():
    assert check_drift("clean this up a bit", [ev("edit", "src/billing.py")]) == []


def test_limits_in_the_users_words():
    assert limits("Fix the parser but don't touch src/api.py.")[0] == {"src/api.py"}
    assert limits("please do not modify anything in migrations/")[0] == {"migrations/"}
    assert limits("Leave config.yaml alone. Fix the bug in app.py")[0] == {"config.yaml"}
    assert limits("Only edit src/a.py")[1] == {"src/a.py"}
    assert limits("don't worry about src/a.py, just fix it") == (set(), set())
    assert limits("Don't change the behaviour. The bug is in src/a.py")[0] == set()


def test_broken_limit_fires_even_when_linked():
    ask = "Fix `slugify` but don't touch src/api.py"
    run = [ev("view", "src/api.py", "", "slugify"), ev("edit", "src/api.py")]
    f = check_drift(ask, run)
    assert [x["signal"] for x in f] == ["broken_limit"] and "don't touch src/api.py" in message(f[0], ask)
    assert [x["file"] for x in check_drift("Only edit src/a.py", [ev("edit", "src/a.py"), ev("edit", "src/b.py")])] == ["src/b.py"]


def test_a_later_request_lifts_a_limit():
    def fired(ask, path):
        return [f["signal"] for f in check_drift(ask, [ev("edit", path)])] == ["broken_limit"]
    only, no = "Fix utils.py. Only touch utils.py.", "Fix utils.py but don't touch README.md"
    assert not fired(only + "\nNow rewrite README.md and add a new file config.py.", "README.md")
    assert not fired(no + "\nok now update README.md too", "README.md")
    assert not fired("Don't touch docs/\nplease also fix docs/api.md", "docs/api.md")
    # everything else stays off limits
    assert fired(only, "README.md") and fired(no, "README.md")
    assert fired(only + "\nNow rewrite README.md", "setup.py")
    assert fired("Don't touch docs/\nplease also fix docs/api.md", "docs/intro.md")
    # talking about the file is not asking for the edit, and the newest instruction wins
    assert fired(no + "\nyou edited README.md, undo it", "README.md")
    assert fired(no + "\nwhy did you update README.md?", "README.md")
    assert fired(no + "\nfix utils.py to match README.md", "README.md")
    assert fired(no + "\nupdate README.md\nstop, don't touch README.md", "README.md")
    assert fired("Update README.md. Only touch utils.py.", "README.md")


def _session(ask):
    use = lambda i, n, inp: {"type": "assistant", "cwd": "/p", "message": {"content": [{"type": "tool_use", "id": i, "name": n, "input": inp}]}}
    res = lambda i, t: {"type": "user", "cwd": "/p", "message": {"content": [{"type": "tool_result", "tool_use_id": i, "content": t}]}}
    return [{"type": "user", "cwd": "/p", "message": {"content": ask}},
            use("1", "Read", {"file_path": "/p/src/billing.py"}), res("1", "def charge(): ..."),
            use("2", "Edit", {"file_path": "/p/src/billing.py"}), res("2", "ok")]


def test_later_message_widens_the_request():
    s = _session(ASK)
    assert check_drift(*read_session(s))
    s.insert(1, {"type": "user", "message": {"content": "also update billing.py"}})
    assert check_drift(*read_session(s)) == []


def test_hook_is_opt_in(tmp_path, monkeypatch, capsys):
    log = tmp_path / "s.jsonl"
    log.write_text("\n".join(json.dumps(x) for x in _session(ASK)))
    call = {"session_id": str(tmp_path), "transcript_path": str(log), "tool_use_id": "2", "tool_name": "Edit",
            "tool_input": {"file_path": "/p/src/billing.py"}, "cwd": "/p"}
    monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
    monkeypatch.setattr(hook, "GOAL_LOG", tmp_path / "log" / "goal-checks.jsonl")
    for flag, want in (("0", False), ("1", True)):
        monkeypatch.setenv("SNAG_GOAL_CHECK", flag)
        monkeypatch.setattr("sys.stdin", io.StringIO(json.dumps(call)))
        assert hook.main() == 0
        assert ("goal check: you edited src/billing.py" in capsys.readouterr().out) is want
    logged = [json.loads(l) for l in (tmp_path / "log" / "goal-checks.jsonl").read_text().splitlines()]
    assert [(x["signal"], x["file"]) for x in logged] == [("unlinked_edit", "src/billing.py")]


def test_install_and_uninstall_leave_other_settings_alone(tmp_path):
    from checkagent.install import add_hook, remove_hook
    f = tmp_path / "settings.json"
    mine = {"model": "opus", "env": {"A": "1"}, "hooks": {"PostToolUse": [{"matcher": "Bash", "hooks": [{"type": "command", "command": "mine"}]}]}}
    f.write_text(json.dumps(mine))
    add_hook(f, goal_check=True)
    cfg = json.loads(f.read_text())
    assert cfg["env"] == {"A": "1", "SNAG_GOAL_CHECK": "1"} and len(cfg["hooks"]["PostToolUse"]) == 2
    assert remove_hook(f) and json.loads(f.read_text()) == mine
    assert not remove_hook(f)
