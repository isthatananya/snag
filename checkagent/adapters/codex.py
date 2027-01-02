"""Codex adapter: the CLI, `codex exec` and the desktop app.

Reads the session logs Codex keeps at $CODEX_HOME/sessions/YYYY/MM/DD/rollout-*.jsonl
($CODEX_HOME is ~/.codex by default). OpenAI doesn't document this format and says it may
change; this follows what 0.177 to 0.179 write (`history_mode: paginated`).

The model mostly calls one tool, `exec`, with a script that calls the real tools. So steps come
from the `item_completed` records, which hold what actually ran, and not from the model's calls:

  CommandExecution    run_tests, run_repro, view, search or other, from the command. A non-zero exit
                      is an error, except looking for something that isn't there
  FileChange          one step per patch: create for new files, else edit or edit_test
  ImageView           view
  (a call the user declined is not an error)
  end of session      submit

A patch that doesn't match the file never becomes a FileChange. It shows only as
"apply_patch verification failed" in the output of the call, and counts as a failed edit.
Web searches, other MCP tools and subagent calls are skipped, as in the other adapters.
"""
from __future__ import annotations

import json
import re

from ..grammar import _PYTHON
from .base import (Adapter, Step, error_line, error_signature, fail_count, failed_tests, output_error, relative_target,
                   says_only_that_it_failed)
from .claude_code import bare, bash_action, is_test_file, runs_tests, shell_edit

TYPE_CHECKING = False
if TYPE_CHECKING:
    from pathlib import Path

_ITEMS = (b'"CommandExecution"', b'"FileChange"', b'"ImageView"', b'"checkagent"', b'"UserMessage"')
_CALLS = (b"apply_patch", b"Script running with cell ID", b'"wait"')
_REJECTED = re.compile(r"^(?:Script error:\s*)?(apply_patch verification failed: .*(?:\n.*)?)", re.M)
_PATCH_FILE = re.compile(r"\*\*\* (Add|Update|Delete) File: ((?:[^\\\r\n\"]|\\\\|\\[^nr\\])+)")
_CELL = re.compile(r"Script running with cell ID (\S+)")
_PS_VIEW = re.compile(r"^\(?(?:Get-Content|gc|type)\b", re.I)
_PS_SEARCH = re.compile(r"^(?:Get-ChildItem|gci|dir|Select-String|sls|Get-Location|Test-Path|git\s+grep)\b", re.I)
_PS_SETUP = re.compile(r"^(?:Set-Location|cd|pushd|Push-Location|\$env:\w+\s*=|\$\w+\s*=\s*@@|\$ErrorActionPreference\s*=|\$ProgressPreference\s*=|\[Console\]::)", re.I)
_HERE = re.compile(r"@(['\"])[ \t]*\r?\n.*?\n\1@", re.S)
_PS_NOISE = re.compile(r"^\s*(?:\+ .*|At (?:line:\d+|.+:\d+) char:\d+|Line \|)\s*$\n?", re.M)


def local_path(p: str) -> str:
    """Codex writes folders as file:// URIs, percent-encoded."""
    if p.startswith("file://"):
        from urllib.parse import unquote
        p = unquote(p[7:])
        p = p[1:] if re.match(r"/[A-Za-z]:", p) else p
    return p.replace("\\", "/")


def command_text(command) -> str:
    """["powershell.exe", "-Command", "pytest -q"] -> "pytest -q"."""
    if isinstance(command, str):
        return command
    if len(command) >= 3 and command[-2].lower() in ("-command", "-c", "-lc", "/c"):
        return command[-1]
    return " ".join(command)


def main_command(cmd: str) -> str:
    """The part that runs tests, else the first that does something: "Set-Location x; $env:A='1'; python r.py" -> "python r.py"."""
    cmd = _HERE.sub("@@", cmd.strip())          # @'...script...'@ | python -   ->   @@ | python -
    parts = [re.sub(r"^@@\s*\|\s*", "", p.strip()) for p in re.split(r";|&&|\n", cmd) if p.strip()]
    rest = [p for p in parts if not _PS_SETUP.match(p)]
    shell = cmd.split("<<", 1)[0]               # a script passed in with << can name a runner too
    tests = [p for p in rest if p in shell and runs_tests(p)]
    return (tests or rest or parts or [""])[0]


def command_action(cmd: str) -> str:
    main = bare(main_command(cmd))
    act = bash_action(main)
    if act != "other":
        return act
    if _PYTHON.match(main):
        return "run_repro"
    return "view" if _PS_VIEW.match(main) else "search" if _PS_SEARCH.match(main) else "other"


def request_text(text: str) -> str:
    """The user's own words: the app puts a list of attached files above them."""
    return text.rsplit("\n## My request:", 1)[-1].strip() if text.startswith("# Files mentioned") else text.strip()


def _output_text(out) -> str:
    if isinstance(out, list):
        return "\n".join(x.get("text") or "" for x in out if isinstance(x, dict))
    return out if isinstance(out, str) else ""


def _patch_files(script: str) -> dict[str, str]:
    kind = {"Add": "add", "Update": "update", "Delete": "delete"}
    return {p.replace("\\\\", "/").replace("\\", "/").strip(): kind[k] for k, p in _PATCH_FILE.findall(script)}


def read_records(lines) -> list[dict]:
    """Log lines -> what happened, in order. `type` is start, ask, command, patch, image or check."""
    out, calls, cells = [], {}, {}
    for line in lines:
        if not line.strip():
            continue
        try:
            ev = json.loads(line)
        except ValueError:          # the last line of a running session can be half written
            continue
        p = ev.get("payload") or {}
        kind = p.get("type")
        if ev.get("type") == "session_meta":
            if not out:
                if p.get("history_mode") != "paginated":
                    raise ValueError("this Codex log is in an older format that doesn't record what each command did; "
                                     "Snag reads logs from Codex 0.177 or newer")
                out.append({"type": "start", "cwd": local_path(p.get("cwd") or "")})
        elif kind == "item_completed":
            it = p.get("item") or {}
            t, rec = it.get("type"), {"id": it.get("id"), "ok": it.get("status") in (None, "completed"),
                                           "declined": it.get("status") == "declined"}
            if t == "UserMessage":
                text = request_text("\n".join(c.get("text") or "" for c in it.get("content") or []))
                if text:
                    out.append({"type": "ask", "text": text})
            elif t == "CommandExecution":
                out.append({**rec, "type": "command", "command": command_text(it.get("command") or []),
                            "output": it.get("aggregated_output") or "", "exit": it.get("exit_code")})
            elif t == "FileChange":
                files = {local_path(f): c.get("type") or "update" for f, c in (it.get("changes") or {}).items()}
                out.append({**rec, "type": "patch", "files": files, "output": it.get("stderr") or it.get("stdout") or ""})
            elif t == "ImageView":
                out.append({**rec, "type": "image", "path": local_path(it.get("path") or "")})
            elif t == "McpToolCall" and it.get("server") == "checkagent":
                out.append({**rec, "type": "check"})
        elif kind in ("custom_tool_call", "function_call"):
            script = p.get("input") or p.get("arguments") or ""
            if p.get("name") == "wait":         # a script that ran long: its output comes with this call
                m = re.search(r'"cell_id"\s*:\s*"?([^",}\s]+)', script)
                script = cells.get(m.group(1), "") if m else ""
            calls[p.get("call_id")] = script if "apply_patch" in script or p.get("name") == "apply_patch" else ""
        elif kind in ("custom_tool_call_output", "function_call_output"):
            script = calls.pop(p.get("call_id"), "")
            if not script:
                continue
            text = _output_text(p.get("output"))
            m = _CELL.search(text)
            if m:
                cells[m.group(1)] = script
            files = _patch_files(script)
            for n, why in enumerate(_REJECTED.findall(text)):
                named = {f: k for f, k in files.items() if f.rsplit("/", 1)[-1] in why.replace("\\", "/")}
                out.append({"type": "patch", "id": f"{p.get('call_id')}:{n}", "ok": False, "files": named or files, "output": why})
    return out


def _why(text: str, cwd: str | None) -> tuple[str | None, str | None]:
    """(error_sig, error_line). PowerShell adds lines about its own position; the first line says what failed."""
    text = _PS_NOISE.sub("", text)
    line = error_line(text, cwd)
    if line:
        return error_signature(text, cwd), line
    first = next((x.strip() for x in text.splitlines() if x.strip()), "")
    if not first or says_only_that_it_failed(text):
        return None, None
    return error_signature("error: " + first, cwd), (error_line("error: " + first, cwd) or "")[7:] or None


def to_steps(records: list[dict], end_with_submit: bool = True) -> list[Step]:
    steps, cwd, created = [], None, set()
    for r in records:
        t = r["type"]
        if t == "start":
            cwd = r["cwd"]
        elif t == "command":
            cmd = r["command"]
            act, target = command_action(cmd), main_command(cmd)[:80]
            wrote = shell_edit(cmd, cwd) if act != "run_tests" else None
            if wrote:
                target = relative_target(wrote[1], cwd)
                if wrote[0] == "create" and target not in created:
                    act = "create"
                    created.add(target)
                else:
                    act = "edit_test" if target and (is_test_file(target) or target in created) else "edit"
            looked = act in ("view", "search")
            if r.get("declined"):
                err = False
            elif looked:      # a file or a match that holds an error message is not an error; finding nothing isn't either
                err = not r["ok"] and not (r["exit"] == 1 and not r["output"].strip())
            elif wrote:     # the script may print the code it changed, error messages included
                err = not r["ok"]
            else:           # "pytest | tail" exits 0 whatever pytest did, so the text counts too
                err = not r["ok"] or output_error(r["output"])
            sig, line = _why(r["output"], cwd) if err else (None, None)
            steps.append(Step(action=act, target=target, error=err, raw=cmd[:300], error_sig=sig,
                              error_line=line, command=cmd, fails=fail_count(r["output"]) if err else None,
                              failed_tests=failed_tests(r["output"]) if err else ()))
        elif t == "patch":
            acts = {}
            for f, kind in r["files"].items():
                rel = relative_target(f, cwd)
                if kind == "add" and rel not in created:
                    acts.setdefault("create", rel)
                    if r["ok"]:
                        created.add(rel)
                else:
                    acts.setdefault("edit_test" if is_test_file(f) or rel in created else "edit", rel)
            act = next((a for a in ("edit", "edit_test", "create") if a in acts), "edit")   # one patch, one step
            err = not r["ok"] and not r.get("declined")
            sig, line = (None, None) if not err else _why(r["output"].replace("apply_patch verification failed: ", ""), cwd)
            line = line and line.rstrip(":")
            steps.append(Step(action=act, target=acts.get(act, ""), error=err, error_sig=sig, error_line=line,
                              raw=("apply_patch " + ", ".join(relative_target(f, cwd) for f in r["files"]))[:300]))
        elif t == "image":
            steps.append(Step(action="view", target=relative_target(r["path"], cwd), raw="view_image"))
    if end_with_submit:
        steps.append(Step(action="submit", raw="(end of session)"))
    return steps


def _wanted(line: bytes) -> bool:
    """Tell from the raw bytes; parsing the rest (reasoning, screenshots, every output a second time) is slow."""
    if b'"item_completed"' in line:
        return any(x in line for x in _ITEMS)
    if b'_call"' in line or b'_call_output"' in line:
        return any(x in line for x in _CALLS)
    return b'"session_meta"' in line


def read_file(path) -> list[dict]:
    if str(path).endswith(".zst"):
        try:
            from compression import zstd            # Python 3.14
        except ImportError:
            raise ValueError(f"{path} is compressed; unpack it first: zstd -d <file>") from None
        opener = zstd.open
    else:
        opener = open
    with opener(path, "rb") as f:
        return read_records(x for x in f if _wanted(x))


class CodexAdapter(Adapter):
    name = "codex"

    def detect(self, path: Path) -> bool:
        name = str(path)
        if name.endswith(".jsonl.zst"):
            return "rollout-" in name
        if not name.endswith(".jsonl"):
            return False
        try:
            with open(path, "rb") as f:
                head = f.readline(400)
        except OSError:
            return False
        return b'"session_meta"' in head

    def parse(self, path: Path) -> list[Step]:
        return to_steps(read_file(path))


def to_events(records: list[dict]) -> tuple[str, list]:
    """For the goal check: (everything the user asked for, drift events). A rejected patch changed nothing."""
    from ..drift import _FILE, Event, norm
    asks, evs, cwd = [], [], ""
    for r in records:
        t = r["type"]
        if t == "start":
            cwd = r["cwd"]
        elif t == "ask":
            asks.append(r["text"])
        elif t == "command":
            cmd, out = (re.sub(re.escape(cwd) + "/", "", x.replace("\\", "/"), flags=re.I) if cwd else x
                        for x in (r["command"], r["output"]))
            kind = {"view": "view", "search": "search"}.get(command_action(r["command"]), "run")
            f = _FILE.findall(main_command(cmd)) if kind == "view" else []
            evs.append(Event(kind, norm(f[-1], cwd) if f else "", cmd, out))
        elif t == "patch" and r["ok"]:
            evs += [Event("create" if k == "add" else "edit", norm(f, cwd)) for f, k in r["files"].items()]
    return "\n".join(asks), evs


def session_records(ev: dict) -> list[dict]:
    """The session up to the call a hook event is about; calls that finished later are left out."""
    try:
        records = read_file(ev["transcript_path"])
    except (OSError, KeyError, TypeError):      # no log (codex exec --ephemeral): this call is all we know
        records = [{"type": "start", "cwd": local_path(ev.get("cwd") or "")}]
    if ev.get("hook_event_name") == "PreToolUse":
        return records
    at = next((i for i, r in enumerate(records) if r.get("id") == ev.get("tool_use_id")), None)
    if at is not None:
        return records[:at + 1]
    cmd, out = str((ev.get("tool_input") or {}).get("command") or ""), ev.get("tool_response")
    out = out if isinstance(out, str) else json.dumps(out)
    if ev.get("tool_name") == "apply_patch":
        return [*records, {"type": "patch", "ok": True, "files": _patch_files(cmd), "output": out}]
    return [*records, {"type": "command", "ok": True, "command": cmd, "output": out, "exit": None}]


def sessions_dir() -> Path:
    import os
    from pathlib import Path
    return Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex") / "sessions"
