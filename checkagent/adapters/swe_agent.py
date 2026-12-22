"""SWE-agent adapter.

Reads SWE-agent logs in the forms we have seen:
  * nebius/SWE-agent-trajectories rows: {"trajectory": [{"role": "ai"|"user", "text"}]}
  * SWE-agent .traj files: {"trajectory": [{"action", "observation"}, ...]}
  * SWE-agent .traj "history": [{"role": "assistant"|"user", "content", "action"?}]
  * a bare list of either message form

Action types and errors come from the same Walker that built the dataset
graphs (checkagent.grammar), so `parse` agrees step for step with
`grammar.walk_messages`; tests/test_adapters.py checks it. On top, each Step
gets a repo-relative target and an error signature for the rulebook.
"""
from __future__ import annotations

import json
import re
import shlex
from pathlib import Path

from ..grammar import Walker, extract_command
from .base import Adapter, Step, error_line, error_signature, relative_target


def _args(first_line: str) -> list[str]:
    try:
        return shlex.split(first_line)[1:]
    except ValueError:
        return first_line.split()[1:]


_FILE = re.compile(r"^(?=.*[/.])[\w./@+-]*\w$")
_RANGE = re.compile(r"^\d+(:\d+)?$")


def _edited_file(verb: str, first_line: str, open_file: str) -> str:
    """The file an edit command names, or "" when the command does not say for certain."""
    if verb == "edit":                      # `edit <path>`; SWE-agent's own `edit 12:15` edits the open file
        args = [a for a in _args(first_line) if not a.startswith("-")]
        if args and not _RANGE.match(args[0]) and _FILE.match(args[0]):
            return args[0]
        return open_file
    if verb != "sed":
        return open_file
    files, script, skip = [], False, False
    for a in _args(first_line):
        if a in ("&&", "||", ";", "|", ">", ">>", "2>&1"):
            break
        if skip:
            skip = False
        elif a in ("-e", "--expression", "-f", "--file"):
            skip = script = True
        elif a.startswith("-"):
            continue
        elif not script:
            script = True
        else:
            files.append(a.rstrip(";"))
            if a.endswith(";"):
                break
    return files[0] if len(files) == 1 and _FILE.match(files[0]) else ""


def _target(action: str, first_line: str, open_file: str) -> str:
    args = [a for a in _args(first_line) if not a.startswith("-")]
    verb = first_line.split(" ", 1)[0] if first_line else ""
    if action == "view":
        if verb in ("goto", "scroll_up", "scroll_down"):
            return relative_target(open_file)
        return relative_target(args[0]) if args else relative_target(open_file)
    if action in ("edit", "edit_test"):
        return relative_target(_edited_file(verb, first_line, open_file))
    if action == "create":
        return relative_target(args[0]) if args else ""
    if action == "search":
        return " ".join(args)[:80]
    if action in ("run_repro", "run_tests"):
        return relative_target(first_line[:80]) if first_line.startswith("/") else first_line[:80]
    return ""


def steps_from_pairs(pairs) -> list[Step]:
    """(command, observation) pairs -> Steps, with the dataset's Walker."""
    w = Walker()
    out: list[Step] = []
    for cmd, obs in pairs:
        cmd, obs = cmd or "", obs or ""
        first = cmd.strip().split("\n", 1)[0].strip()
        open_before = w.open_file
        action, err = w.step(cmd, obs)
        out.append(Step(action=action, target=_target(action, first, open_before), error=err,
                        raw=cmd[:300], tokens=None, error_sig=error_signature(obs) if err else None,
                        error_line=error_line(obs) if err else None, command=cmd))
    return out


def steps_from_messages(messages) -> list[Step]:
    """Same pairing as grammar.walk_messages: AI turn i observes the next user message."""
    msgs = [m for m in messages if m.get("role") in ("ai", "user")]
    pairs = []
    for i, m in enumerate(msgs):
        if m["role"] != "ai":
            continue
        obs = msgs[i + 1].get("text") or "" if i + 1 < len(msgs) and msgs[i + 1]["role"] == "user" else ""
        pairs.append((extract_command(m.get("text") or ""), obs))
    return steps_from_pairs(pairs)


def steps_from_obj(d) -> list[Step]:
    traj = d if isinstance(d, list) else (d.get("trajectory") or d.get("history") or d.get("messages") or [])
    if not traj:
        return []
    first = traj[0]
    if "observation" in first and "action" in first:
        return steps_from_pairs((s.get("action") or "", s.get("observation") or "") for s in traj)
    msgs = []
    for m in traj:
        role = {"assistant": "ai"}.get(m.get("role"), m.get("role"))
        text = m.get("text")
        if text is None:
            c = m.get("content")
            text = c if isinstance(c, str) else "\n".join(x.get("text", "") for x in (c or []) if isinstance(x, dict))
        if role == "ai" and m.get("action") and "```" not in (text or ""):
            text = f"{text or ''}\n```\n{m['action']}\n```"
        msgs.append({"role": role, "text": text or ""})
    return steps_from_messages(msgs)


class SWEAgentAdapter(Adapter):
    name = "swe-agent"

    def detect(self, path: Path) -> bool:
        path = Path(path)
        if path.suffix not in (".traj", ".json"):
            return False
        try:
            d = json.loads(path.read_text(encoding="utf-8"))
        except (ValueError, OSError):
            return False
        traj = d if isinstance(d, list) else (d.get("trajectory") or d.get("history")) if isinstance(d, dict) else None
        return bool(traj) and isinstance(traj[0], dict) and ("role" in traj[0] or "observation" in traj[0])

    def parse(self, path: Path) -> list[Step]:
        return steps_from_obj(json.loads(Path(path).read_text(encoding="utf-8")))
