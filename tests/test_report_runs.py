"""Which logs count as runs in `report`: forks once, subagents on their own, empty logs not at all."""
import json
from pathlib import Path

from checkagent.report import main


def claude_log(path, ids, **event):
    """A Claude Code log with one failing command per call id."""
    path.parent.mkdir(parents=True, exist_ok=True)
    rows = [{"type": "user", "sessionId": "s", **event, "message": {"content": "fix it"}}]
    for i in ids:
        rows += [{"type": "assistant", **event, "message": {"content": [{"type": "tool_use", "id": i, "name": "Bash", "input": {"command": "python a.py"}}]}},
                 {"type": "user", **event, "message": {"content": [{"type": "tool_result", "tool_use_id": i, "content": "TypeError: bad", "is_error": True}]}}]
    path.write_text("\n".join(map(json.dumps, rows)), encoding="utf-8")


def report(folder, capsys, *args):
    main([str(folder), "--format", "json", *args])
    out = capsys.readouterr()
    r = json.loads(out.out)
    return r["summary"], {Path(x["file"]).stem: x for x in r["runs"]}, out.err


def test_a_forked_session_counts_once(tmp_path, capsys):
    claude_log(tmp_path / "long.jsonl", ["a", "b", "c", "d", "e"])
    claude_log(tmp_path / "fork.jsonl", ["a", "b", "x"])                 # went its own way after two shared calls
    claude_log(tmp_path / "mostly_new.jsonl", ["a", "v", "w", "y", "z"])
    claude_log(tmp_path / "same_steps.jsonl", ["m", "n", "o"])           # the same actions, but its own calls
    s, runs, _ = report(tmp_path, capsys)
    assert {n: r["copy_of"] for n, r in runs.items()} == {
        "long": None, "fork": "long.jsonl", "mostly_new": None, "same_steps": None}
    assert s["runs"] == 3 and s["copies"] == 1
    assert main([str(tmp_path), "--fail-on", "CA003>3"]) == 0             # the gate doesn't count the copy either
    assert "fork.jsonl (copy of long.jsonl)" in capsys.readouterr().out


def test_subagents_are_runs_of_their_own(tmp_path, capsys):
    claude_log(tmp_path / "main.jsonl", ["a", "b"])
    claude_log(tmp_path / "main" / "subagents" / "agent-1.jsonl", ["p", "q", "r"], isSidechain=True)
    (tmp_path / "main" / "subagents" / "agent-1.meta.json").write_text('{"agentType": "Explore"}')
    s, runs, err = report(tmp_path, capsys)
    assert s["runs"] == 2 and s["subagent_runs"] == 1
    assert runs["agent-1"]["subagent_of"] == "main" and runs["agent-1"]["rules_hit"]["CA003"] == [3]
    assert "CA003" not in runs["main"]["rules_hit"]
    assert err == "skipped 1 files in these folders that are not agent logs (--format json lists them)\n"


def test_logs_without_steps_are_left_out(tmp_path, capsys):
    claude_log(tmp_path / "chat.jsonl", [])
    claude_log(tmp_path / "work.jsonl", ["a"])
    s, runs, err = report(tmp_path, capsys)
    assert list(runs) == ["work"] and s["runs"] == 1 and "1 logs in which the agent took no steps" in err
