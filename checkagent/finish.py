"""The finish check: when an agent says it is done, run its work and see whether it does what was asked.

    python -m checkagent finish [folder] --request "merge must drop empty items"

Codex gets the request and a throwaway copy of the folder, in its sandbox: no network, and it can write only to that copy and the temp folders.
It can read other files, as Codex always can.
It runs checks and may report one that fails. We don't take its word for it. The check has to be a command that Codex's own
log shows it ran, and the words it contradicts have to be in the request. Otherwise Snag says nothing.

Opt-in, because each check is a Codex session: it uses your allowance, and Codex sends what it reads to OpenAI.
"""
from __future__ import annotations

import argparse
import json
import os
import shlex
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

LIMIT = 300         # seconds
FIELDS = ("command", "requirement", "problem")
SCHEMA = {"type": "object", "additionalProperties": False, "required": list(FIELDS), "properties": {f: {"type": "string"} for f in FIELDS}}
PROMPT = """A coding agent says the request below is done. Its work is in this folder, which is a throwaway copy.
Find out whether it is done, by running things. Read what it changed, then run a small check of the behaviour for each thing the request asks for, including what it mentions only in passing and the cases it implies.
Don't change the project's code. Don't report style, missing tests, or anything the request doesn't ask for.

If a check you ran contradicts the request's own words, report the clearest one:
- command: exactly the command you ran, complete
- requirement: the words of the request it contradicts, copied exactly
- problem: what is wrong, in one sentence that names the code
If something is missing from this machine, such as a package, that is not a failing check. If all you were asked for works, leave all three empty.

<request>
{ask}
</request>
"""


def codex_command(folder: Path, schema: Path) -> list[str]:
    model = os.environ.get("SNAG_FINISH_MODEL")
    return [shutil.which("codex") or "codex", "exec", "--skip-git-repo-check", "--ignore-user-config", "--ephemeral", "-s", "workspace-write", "-C", str(folder),
            *(["-m", model] if model else []), "-c", 'model_reasoning_effort="medium"', "-c", 'web_search="disabled"', "--output-schema", str(schema), "--json", "-"]


def copy(folder: Path, to: Path) -> None:
    """cp clones files where the disk can, so a large project costs little. Links stay links."""
    flag = ["-c"] if sys.platform == "darwin" else ["--reflink=auto"]
    if os.name == "nt" or subprocess.run(["cp", "-R", *flag, str(folder), str(to)], capture_output=True, timeout=120).returncode:
        shutil.rmtree(to, ignore_errors=True)
        shutil.copytree(folder, to, symlinks=True)


def _plain(s: str) -> str:
    return " ".join(s.split())


def _ran(item: dict) -> str:
    """The command inside "/bin/zsh -lc '...'"."""
    try:
        parts = shlex.split(item.get("command") or "")
    except ValueError:
        return item.get("command") or ""
    return parts[-1] if len(parts) == 3 and parts[1] in ("-lc", "-c") else item["command"]


def proven(events: list[dict], ask: str) -> dict | None:
    """The reported problem, with the output from the log, or None when the log or the request doesn't back it."""
    items = [e["item"] for e in events if e.get("type") == "item.completed"]
    said = [i["text"] for i in items if i.get("type") == "agent_message"]
    try:
        got = {f: str(json.loads(said[-1])[f]).strip() for f in FIELDS}
    except (IndexError, ValueError, KeyError, TypeError):
        return None
    if not all(got.values()) or _plain(got["requirement"]).strip("\"'. ") not in _plain(ask):
        return None
    runs = [i for i in items if i.get("type") == "command_execution" and _plain(got["command"]) in _plain(_ran(i))]
    return {**got, "output": (runs[-1].get("aggregated_output") or "").strip(), "exit": runs[-1].get("exit_code")} if runs else None


def run(folder: Path, ask: str, env: dict | None = None) -> tuple[list[dict], str]:
    """(what Codex did in a copy of `folder`, where the copy was). Raises RuntimeError when Codex couldn't do it."""
    with tempfile.TemporaryDirectory(prefix="snag-finish-", ignore_cleanup_errors=True) as d:
        work, schema = Path(d).resolve() / folder.resolve().name, Path(d) / "schema.json"
        copy(folder.resolve(), work)
        schema.write_text(json.dumps(SCHEMA), encoding="utf-8")
        r = subprocess.run(codex_command(work, schema), input=PROMPT.format(ask=ask), capture_output=True, text=True, encoding="utf-8", timeout=LIMIT,
                           env={**os.environ, **(env or {}), "SNAG_CHECKING": "1"})
    events = [json.loads(x) for x in r.stdout.splitlines() if x.startswith("{")]
    if not any(e.get("type") == "turn.completed" for e in events):
        why = next((e.get("message") or (e.get("error") or {}).get("message") for e in reversed(events) if e.get("type") in ("error", "turn.failed")), None)
        raise RuntimeError(why or r.stderr.strip()[-300:] or "Codex stopped without an answer")
    return events, str(work)


def find(folder: Path, ask: str) -> dict | None:
    """Run the finish check on `folder`. The paths in the answer are the real ones, not the copy's."""
    events, work = run(folder, ask)
    got = proven(events, ask)
    return got and {k: v.replace(work, str(folder)) if isinstance(v, str) else v for k, v in got.items()}


def message(got: dict) -> str:
    out = got["output"] or "(no output)"
    out = out if len(out) <= 800 else "..." + out[-800:]
    return (f"Before you finish: one thing you were asked for doesn't work yet.\nasked: {got['requirement']}\nran: {got['command']}\ngot: {out}\n"
            f"problem: {got['problem']}\nnext: run that command yourself. Fix the problem, or say why this result is right, then finish.")


def main(argv=None) -> int:
    p = argparse.ArgumentParser(prog="checkagent finish", description="Run finished work and see whether it does what was asked. Uses Codex.")
    p.add_argument("folder", nargs="?", type=Path, default=Path("."))
    p.add_argument("--request", required=True, help="what was asked for, in the words it was asked in, or @file")
    a = p.parse_args(argv)
    ask = Path(a.request[1:]).read_text(encoding="utf-8") if a.request.startswith("@") else a.request
    try:
        got = find(a.folder, ask)
    except (RuntimeError, OSError, subprocess.TimeoutExpired) as e:
        print(f"The check didn't run: {e}")
        return 2
    print(message(got) if got else "Nothing found. Codex ran the work and no check contradicted the request. That isn't proof that it's right.")
    return 1 if got else 0
