"""The MCP server end to end over stdio, and check_me's parity with query 09."""
import asyncio
import json
import os
import random
import sys
from pathlib import Path

import pytest

from checkagent import tools
from checkagent.check import check
from checkagent.grammar import walk_actions

ROOT = Path(__file__).resolve().parent.parent


def _call(name, args, cwd):
    from mcp import ClientSession
    from mcp.client.stdio import StdioServerParameters, stdio_client

    async def go():
        env = {**os.environ, "PYTHONPATH": str(ROOT), "CLAUDE_CONFIG_DIR": str(cwd / "cfg")}
        params = StdioServerParameters(command=sys.executable, args=["-m", "checkagent", "mcp"], env=env, cwd=str(cwd))
        async with stdio_client(params) as (r, w):
            async with ClientSession(r, w) as s:
                await s.initialize()
                listed = await s.list_tools()
                res = await s.call_tool(name, args)
                return [t.name for t in listed.tools], res
    return asyncio.run(go())


def _payload(res):
    for attr in ("structured_content", "structuredContent"):
        sc = getattr(res, attr, None)
        if sc is not None:
            # a str | dict return type is wrapped as {"result": ...}
            v = sc["result"] if set(sc) == {"result"} else sc
            return json.loads(v) if isinstance(v, str) else v
    return json.loads(res.content[0].text)


def test_server_lists_three_read_only_tools_and_answers(tmp_path):
    names, res = _call("check_me", {"steps": ["search", "view", "edit!", "edit!"], "detail": True}, tmp_path)
    assert sorted(names) == ["check_me", "explain", "wrong_turn"]
    v = _payload(res)
    assert v["state"] == "R0E1T0P0|edit|X1" and v["light"] == "amber"
    assert v["cypher"]["file"] == "queries/09_check_me.cypher" and "MATCH" in v["cypher"]["query"]
    assert any(h["id"] == "CA001" and h["active"] for h in v["rules_hit"])


def test_server_reads_the_current_session_with_no_arguments(tmp_path):
    from checkagent.adapters.claude_code import project_slug
    d = tmp_path / "cfg" / "projects" / project_slug(tmp_path)
    d.mkdir(parents=True)
    (d / "s.jsonl").write_text((ROOT / "tests" / "fixtures" / "claude_code_session.jsonl").read_text())
    _, res = _call("check_me", {"detail": True}, tmp_path)
    v = _payload(res)
    assert v["source"] == "session:s.jsonl" and v["steps"] == 7       # no trailing submit mid-session
    assert v["state"] == walk_actions(["search", "view", "create", "run_repro!", "edit!", "edit", "run_tests"])[-1]


def test_wrong_turn_and_explain(tmp_path):
    _, res = _call("wrong_turn", {"task_id": "ByteInternet__pip-install-privates-20", "detail": True}, tmp_path)
    w = _payload(res)
    assert w["found"] and w["losers_next_state"] == "R0E1T0P0|edit|X1" and "WRONG_TURN" in w["cypher"]["query"]
    e = tools.explain("R0E1T0P0|edit|X1", "ByteInternet__pip-install-privates-20")
    assert e["atlas"]["runs"] > 1000 and e["task"]["resolved_runs"] == 0 and len(e["cypher"]) == 2
    with pytest.raises(ValueError):
        tools.wrong_turn("../../etc/passwd")


def test_check_me_matches_query_09_on_real_prefixes():
    import pyarrow.parquet as pq
    rows = pq.read_table(ROOT / "data" / "paths.parquet", columns=["steps"]).column("steps").to_pylist()
    rng = random.Random(3)
    for steps in rng.sample(rows, 60):
        k = rng.randint(1, len(steps))
        pre = steps[:k]
        v = tools.check_me(pre)
        ref = check(pre)
        assert v["state"] == ref["state"] == walk_actions(pre)[-1]
        assert v["state_light"] == ref["light"]
        if not any(h["status"] == "passed" and h["active"] for h in v["rules_hit"]):
            assert v["light"] == ref["light"]


def _text(res):
    return res.content[0].text


def test_compact_default_is_three_lines_at_most(tmp_path):
    _, res = _call("check_me", {"steps": ["search", "view", "edit!", "edit!"]}, tmp_path)
    t = _text(res)
    assert not t.startswith("{")         # plain text, not a JSON wrapper
    lines = t.splitlines()
    assert 1 <= len(lines) <= 3 and lines[0].startswith("light: amber") and "CA001" in lines[-1]
    assert "MATCH" not in t and len(t) < 400
    for steps in (["search", "view"], ["search", "view", "edit", "run_tests", "submit"], ["other"] * 40):
        c = tools.compact_check(tools.check_me(steps))
        assert len(c.splitlines()) <= 3 and c.startswith("light: ")
    w = tools.compact_wrong_turn(tools.wrong_turn("ByteInternet__pip-install-privates-20"))
    e = tools.compact_explain(tools.explain("R0E1T0P0|edit|X1", "ByteInternet__pip-install-privates-20"))
    assert len(w.splitlines()) <= 3 and len(e.splitlines()) <= 3 and "0 of 11" in e


def test_hook_is_silent_when_green_and_speaks_once_when_not(tmp_path, monkeypatch):
    import io
    from checkagent import hook
    monkeypatch.setattr(hook, "SEEN", tmp_path / "seen")
    def run(ev, capsys=None):
        monkeypatch.setattr("sys.stdin", io.StringIO(json.dumps(ev)))
        buf = io.StringIO()
        monkeypatch.setattr("sys.stdout", buf)
        assert hook.main() == 0
        return buf.getvalue()
    green = {"session_id": "s", "tool_use_id": "a", "tool_name": "Grep", "tool_input": {"pattern": "x"},
             "tool_response": {"stdout": "a.py"}, "cwd": "/r"}
    assert run(green) == ""
    tr = tmp_path / "t.jsonl"
    lines = []
    for i in range(3):     # three rejected edits in a row: CA001 fires (a proven rule)
        lines.append(json.dumps({"type": "assistant", "message": {"content": [
            {"type": "tool_use", "id": f"e{i}", "name": "Edit", "input": {"file_path": "/r/src/a.py"}}]}}))
        lines.append(json.dumps({"type": "user", "message": {"content": [
            {"type": "tool_result", "tool_use_id": f"e{i}", "content": "String to replace not found", "is_error": True}]}}))
    tr.write_text("\n".join(lines) + "\n")
    ev = {"session_id": "s2", "tool_use_id": "e2", "transcript_path": str(tr), "tool_name": "Edit",
          "tool_input": {"file_path": "/r/src/a.py"}, "tool_response": {}, "cwd": "/r"}
    out = json.loads(run(ev))["hookSpecificOutput"]
    assert out["hookEventName"] == "PostToolUse" and "CA001" in out["additionalContext"]
    assert len(out["additionalContext"].splitlines()) <= 4
    assert run(ev) == ""                   # same state again: silent


def test_install_hook_merges_into_settings(tmp_path):
    from checkagent.install import add_hook
    st = tmp_path / "settings.json"
    st.write_text(json.dumps({"model": "x", "hooks": {"PostToolUse": [{"matcher": "Bash", "hooks": [{"type": "command", "command": "echo hi"}]}]}}))
    add_hook(st)
    add_hook(st)                     # idempotent
    cfg = json.loads(st.read_text())
    post = cfg["hooks"]["PostToolUse"]
    assert cfg["model"] == "x" and len(post) == 2 and post[0]["hooks"][0]["command"] == "echo hi"
    assert "hook_start.py" in post[1]["hooks"][0]["args"][-1]
