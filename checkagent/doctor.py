"""python -m checkagent doctor    is Snag installed, and does the installed hook speak?
python -m checkagent log       the warnings it has given on this machine

doctor runs the exact command from your settings on a made-up session in which one command fails three
times with the same error. It costs no tokens, and leaves your settings and your log alone.
"""
from __future__ import annotations

import json
import os
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path

from . import hook
from .install import _is_ours, claude_version, codex_dir, config_dir

ERROR = "Traceback (most recent call last):\nTypeError: bad date\n"
WANT = "same error 3 times: TypeError: bad date"


def installed(path: Path, event: str) -> dict | None:
    """Snag's entry for `event` in a settings file."""
    try:
        cfg = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    return next((x for h in cfg.get("hooks", {}).get(event, []) for x in h.get("hooks", []) if _is_ours(x)), None)


def _claude_session(i: int) -> tuple[list[dict], dict]:
    lines = []
    for n in range(1, i + 1):
        lines += [{"type": "assistant", "cwd": "/snag-doctor", "message": {"content": [
                      {"type": "tool_use", "id": f"t{n}", "name": "Bash", "input": {"command": "python repro.py"}}]}},
                  {"type": "user", "message": {"content": [
                      {"type": "tool_result", "tool_use_id": f"t{n}", "content": ERROR, "is_error": True}]}}]
    return lines, {"hook_event_name": "PostToolUseFailure", "tool_name": "Bash", "tool_use_id": f"t{i}",
                   "tool_input": {"command": "python repro.py"}, "error": ERROR}


def _codex_session(i: int) -> tuple[list[dict], dict]:
    lines = [{"type": "session_meta", "payload": {"id": "doctor", "cwd": "/snag-doctor", "history_mode": "paginated"}}]
    lines += [{"type": "event_msg", "payload": {"type": "item_completed", "item": {
                  "type": "CommandExecution", "id": f"t{n}", "command": ["bash", "-lc", "python repro.py"],
                  "aggregated_output": ERROR, "exit_code": 1, "status": "failed"}}} for n in range(1, i + 1)]
    return lines, {"hook_event_name": "PostToolUse", "tool_name": "Bash", "tool_use_id": f"t{i}",
                   "tool_input": {"command": "python repro.py"}, "tool_response": ERROR}


def words(entry: dict) -> list[str]:
    """The command as a list. Codex's is one string: shell-quoted, or `& 'C:/my dir/python.exe' ...` for PowerShell."""
    if entry.get("args"):
        return [entry["command"], *entry["args"]]
    return shlex.split(entry["command"].removeprefix("& ").replace("''", "'\\''"))


def last_error(path: str) -> tuple[str, str] | None:
    """(when, what) from the file the hook keeps its latest failure in."""
    try:
        lines = Path(path).read_text(encoding="utf-8").splitlines()
    except (OSError, ValueError):
        return None
    return (lines[0], lines[-1]) if lines else None


def try_hook(entry: dict, make) -> tuple[bool, str]:
    """Send three failing calls. (quiet twice, then warned; what it said or why it didn't)"""
    cmd = words(entry)
    said = []
    with tempfile.TemporaryDirectory() as tmp:
        env = {**os.environ, "SNAG_LOG": os.path.join(tmp, "log.jsonl"), "TMPDIR": tmp, "TEMP": tmp, "TMP": tmp,
               "SNAG_TRIAL": "0"}
        log = Path(tmp) / "session.jsonl"
        for i in (1, 2, 3):
            lines, ev = make(i)
            log.write_text("\n".join(map(json.dumps, lines)), encoding="utf-8")
            ev = {"session_id": "snag-doctor", "transcript_path": str(log), "cwd": "/snag-doctor", **ev}
            try:
                r = subprocess.run(cmd, input=json.dumps(ev), capture_output=True,
                                   text=True, encoding="utf-8", env=env, timeout=60)
            except (OSError, subprocess.TimeoutExpired) as e:
                return False, f"the hook command didn't run: {e}"
            if r.returncode:
                return False, f"the hook command failed: {(r.stderr.strip().splitlines() or ['no message'])[-1]}"
            said.append(json.loads(r.stdout)["hookSpecificOutput"]["additionalContext"] if r.stdout.strip() else "")
        error = last_error(os.path.join(tmp, "last-error.txt"))
    if WANT in said[2] and not any("same error" in s for s in said[:2]):
        return True, said[2]
    return False, "it ran, but gave no warning on the third identical error" + (f": {error[1]}" if error else "")


def doctor() -> int:
    ok = True
    print(f"python     {sys.version.split()[0]} at {sys.executable}")
    v = claude_version()
    print("claude     " + (".".join(map(str, v)) if v else "command not found (fine if you only use Codex)"))
    found = 0
    for name, path, event, make in (("claude", config_dir() / "settings.json", "PostToolUseFailure", _claude_session),
                                    ("codex", codex_dir() / "hooks.json", "PostToolUse", _codex_session)):
        entry = installed(path, event)
        if not entry:
            print(f"{name:<10} hook not installed in {path}")
            continue
        found += 1
        works, text = try_hook(entry, make)
        ok = ok and works
        print(f"{name:<10} hook installed, " + ("and it warns on the third identical error. The agent would see:" if works else "but it doesn't work:"))
        print("\n".join("             " + x for x in text.splitlines()))
        if works and name == "codex":
            print("           Codex also needs your trust: start codex, type /hooks and trust Snag's two hooks.")
    if failure := last_error(hook.error_file()):
        print(f"\nlast hook failure, {failure[0]}: {failure[1]}\n           details in {hook.error_file()}")
    if not found:
        print("\nInstall it with: python -m checkagent install claude-code   (or codex)")
        return 1
    print("\nAll good. Restart Claude Code or Codex if it was already open." if ok else
          "\nSomething is wrong. Run the install command again, then doctor. If it still fails, send Ananya this output.")
    return 0 if ok else 1


def show_log(argv=None) -> int:
    path = Path(os.environ.get("SNAG_LOG") or hook.LOG)
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines() if path.exists() else ():
        try:
            rows.append(json.loads(line))
        except ValueError:
            continue
    if not rows:
        print("No warnings yet. Snag stays quiet while a run looks fine. To check that it works: python -m checkagent doctor")
        return 0
    for r in rows[-20:]:
        print(f"{r['time']}  {r['agent']}  {r['folder']}" + ("" if r.get("shown", True) else "  (trial: not shown to the agent)"))
        print("\n".join("  " + x for x in r["text"].splitlines()) + "\n")
    print(f"{len(rows)} warning{'s' * (len(rows) != 1)} in {path}" + (", last 20 shown" if len(rows) > 20 else ""))
    return 0
