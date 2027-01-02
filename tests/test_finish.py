"""The finish check: what it takes for Snag to say that finished work isn't finished."""
import io
import json
import os
import subprocess
import sys

import pytest

from checkagent import finish, hook, install

ASK = "In cart.py, merge must drop\nitems whose quantity ends at zero or below."
CHECK = "python3 -c 'from cart import merge; print(merge({\"a\": 1}, {\"a\": -3}))'"
FOUND = {"command": CHECK, "requirement": "merge must drop items whose quantity ends at zero or below", "problem": "merge keeps a at -2."}


def codex_log(said, command=CHECK, output="{'a': -2}"):
    import shlex
    return [{"type": "item.completed", "item": {"type": "command_execution", "command": shlex.join(["/bin/zsh", "-lc", command]), "aggregated_output": output, "exit_code": 0}},
            {"type": "item.completed", "item": {"type": "agent_message", "text": json.dumps(said)}}, {"type": "turn.completed", "usage": {}}]


def test_a_check_that_ran_and_contradicts_the_request_is_passed_on_with_its_real_output():
    got = finish.proven(codex_log(FOUND), ASK)
    assert got["output"] == "{'a': -2}"
    assert f"ran: {CHECK}\ngot: {{'a': -2}}" in finish.message(got)


@pytest.mark.parametrize("log", [
    codex_log(FOUND, command="cat cart.py"),                                            # it never ran that check
    codex_log({**FOUND, "requirement": "merge must keep the order of items"}),          # nobody asked for that
    codex_log({"command": "", "requirement": "", "problem": ""}),
    codex_log({**FOUND, "command": ""}),
    codex_log("I think it works"), []])
def test_anything_less_is_silence(log):
    assert finish.proven(log, ASK) is None


@pytest.fixture
def fake(tmp_path, monkeypatch):
    """A codex command that writes into the folder it was given, then reports the problem."""
    work, bin_ = tmp_path / "shop", tmp_path / "bin"
    work.mkdir()
    bin_.mkdir()
    (work / "cart.py").write_text("x = 1\n")
    script = bin_ / "codex"
    script.write_text(f"#!/usr/bin/env python3\nimport sys, pathlib, os\nd = pathlib.Path(sys.argv[sys.argv.index('-C') + 1])\n"
                      f"assert (d / 'cart.py').read_text() == 'x = 1\\n' and os.environ['SNAG_CHECKING'] and {ASK!r} in sys.stdin.read()\n"
                      f"(d / 'cart.py').write_text('broken')\nprint({chr(10).join(map(json.dumps, codex_log(FOUND)))!r})\n")
    script.chmod(0o755)
    monkeypatch.setenv("PATH", f"{bin_}{os.pathsep}{os.environ['PATH']}")
    monkeypatch.setenv("SNAG_FINISH_CHECK", "1")
    monkeypatch.setenv("SNAG_LOG", str(tmp_path / "log.jsonl"))
    return work


unix = pytest.mark.skipif(os.name == "nt", reason="the stand-in for codex is a script")


@unix
def test_the_check_works_on_a_copy(fake):
    assert finish.find(fake, ASK)["problem"] == FOUND["problem"]
    assert (fake / "cart.py").read_text() == "x = 1\n"


def stop(monkeypatch, tmp_path, folder, calls, **more):
    log = tmp_path / "t.jsonl"
    rows = [{"type": "user", "cwd": str(folder), "message": {"role": "user", "content": ASK}}]
    for i, (name, inp) in enumerate(calls):
        rows += [{"type": "assistant", "message": {"content": [{"type": "tool_use", "id": str(i), "name": name, "input": inp}]}},
                 {"type": "user", "message": {"content": [{"type": "tool_result", "tool_use_id": str(i), "content": "ok"}]}}]
    log.write_text("\n".join(map(json.dumps, rows)))
    out = io.StringIO()
    monkeypatch.setattr(sys, "stdin", io.StringIO(json.dumps({"hook_event_name": "Stop", "cwd": str(folder), "transcript_path": str(log), "session_id": "s", **more})))
    monkeypatch.setattr(sys, "stdout", out)
    assert hook.main([]) == 0
    return json.loads(out.getvalue()) if out.getvalue() else None


@unix
def test_the_hook_holds_the_finish_once(fake, monkeypatch, tmp_path):
    edit = ("Edit", {"file_path": str(fake / "cart.py")})
    said = stop(monkeypatch, tmp_path, fake, [edit])
    assert said["decision"] == "block" and FOUND["problem"] in said["reason"]
    assert stop(monkeypatch, tmp_path, fake, [edit], stop_hook_active=True) is None
    assert stop(monkeypatch, tmp_path, fake, [("Read", {"file_path": "cart.py"})]) is None       # it changed nothing
    monkeypatch.setenv("SNAG_CHECKING", "1")
    assert stop(monkeypatch, tmp_path, fake, [edit]) is None
    monkeypatch.delenv("SNAG_CHECKING")
    monkeypatch.delenv("SNAG_FINISH_CHECK")
    assert stop(monkeypatch, tmp_path, fake, [edit]) is None


@unix
def test_when_codex_cannot_run_the_agent_finishes_as_usual(fake, monkeypatch, tmp_path, capsys):
    (tmp_path / "bin" / "codex").write_text('#!/bin/sh\necho \'{"type":"turn.failed","error":{"message":"usage limit reached"}}\'\n')
    assert stop(monkeypatch, tmp_path, fake, [("Edit", {"file_path": "cart.py"})]) is None
    assert "usage limit reached" in (tmp_path / "last-error.txt").read_text()


def test_install_adds_one_event_and_a_plain_install_removes_it(tmp_path):
    f = tmp_path / "settings.json"
    f.write_text('{"env": {"A": "1"}}')
    cfg = install.add_hook(f, finish_check=True)
    assert cfg["env"] == {"A": "1", "SNAG_FINISH_CHECK": "1"} and cfg["hooks"]["Stop"][0]["hooks"][0]["timeout"] > hook.FINISH_LIMIT
    cfg = install.add_hook(f)
    assert "Stop" not in cfg["hooks"] and cfg["env"] == {"A": "1"}
