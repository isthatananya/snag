"""Recorded runs -> the session logs Claude Code and Codex would have left behind.

    python bench/recorded/logs.py <dataset folder> <output folder>

The runs are nebius/SWE-rebench-leaderboard-trajectories (CC BY 4.0). Snag then reads them with the
adapters it uses on real sessions, so a step it misreads here is one it misreads for a user.

Only runs of a task the same agent both solved and failed are written: with agent and task equal,
a hard task can't explain the result. Cursor and Junie are the final check, so they are never written.
"""
from __future__ import annotations

import json
import re
import shlex
import sys
from collections import defaultdict
from pathlib import Path

AGENTS = ("claude-code", "codex")
LABELS = ["trajectory_id", "instance_id", "repo", "agent_config_id", "scaffold", "run_index", "resolved", "programming_language"]


def mixed(rows: list[dict]) -> list[dict]:
    """Runs whose agent setup both solved and failed the task."""
    seen = defaultdict(set)
    for r in rows:
        seen[r["subset"], r["agent_config_id"], r["instance_id"]].add(bool(r["resolved"]))
    return [r for r in rows if len(seen[r["subset"], r["agent_config_id"], r["instance_id"]]) == 2]


def calls(events: list[dict]):
    """(call, result) in order. A call the run ended on has no result."""
    results = {e["tool_call_id"]: e for e in events if e["type"] == "tool_result"}
    for e in events:
        if e["type"] == "tool_call":
            yield e, results.get(e["tool_call_id"])
        elif e["type"] == "file_change":
            yield e, None


def request(events: list[dict]) -> str:
    return "\n".join(m["content"] for m in events[0].get("messages", []) if m["role"] == "user")


def claude_lines(run: dict, events: list[dict]):
    base = {"sessionId": run["trajectory_id"], "cwd": run["cwd"], "isSidechain": False}
    yield {**base, "type": "user", "message": {"role": "user", "content": request(events)}}
    for call, res in calls(events):
        i = call["tool_call_id"]
        yield {**base, "type": "assistant", "message": {"role": "assistant", "content": [
            {"type": "tool_use", "id": i, "name": call["tool"], "input": call["input"]}]}}
        if res:
            yield {**base, "type": "user", "message": {"role": "user", "content": [
                {"type": "tool_result", "tool_use_id": i, "content": res.get("content") or "", "is_error": res.get("status") == "error"}]}}


def argv(command: str) -> list[str]:
    """The dataset joined Codex's command into one string; the real log has it as a list."""
    try:
        parts = shlex.split(command)
    except ValueError:
        return [command]
    return parts if len(parts) == 3 and parts[1] in ("-lc", "-c") else [command]


def codex_lines(run: dict, events: list[dict]):
    yield {"type": "session_meta", "payload": {"id": run["trajectory_id"], "cwd": run["cwd"], "history_mode": "paginated"}}
    items = [{"type": "UserMessage", "id": "ask", "content": [{"type": "text", "text": request(events)}]}]
    for n, (call, res) in enumerate(calls(events)):
        if call["type"] == "file_change":
            items.append({"type": "FileChange", "id": f"patch_{n}", "status": call.get("status"),
                    "changes": {c["path"]: {"type": c["kind"]} for c in call["changes"]}})
        elif call["tool"] == "shell" and res:
            ok = res.get("status") == "success"
            items.append({"type": "CommandExecution", "id": call["tool_call_id"], "command": argv(call["input"]["command"]),
                    "aggregated_output": res.get("content") or "", "exit_code": res.get("exit_code") or 0,
                    "status": "completed" if ok else "failed"})
    for item in items:
        yield {"type": "event_msg", "payload": {"type": "item_completed", "item": item}}


def write_log(run: dict, events: list[dict], out: Path) -> Path:
    lines = (claude_lines if run["scaffold"] == "claude-code" else codex_lines)(run, events)
    path = out / run["scaffold"] / (re.sub(r"[^\w.-]", "_", run["trajectory_id"]) + ".jsonl")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("".join(json.dumps(x) + "\n" for x in lines), encoding="utf-8")
    return path


def main(src: str, dst: str) -> int:
    import pyarrow.parquet as pq
    files = sorted(Path(src).glob("data/*/*.parquet"))
    rows = [dict(r, subset=f.parent.name, file=f, row=i) for f in files
            for i, r in enumerate(pq.read_table(f, columns=LABELS).to_pylist())]
    keep = defaultdict(list)
    for r in mixed([r for r in rows if r["scaffold"] in AGENTS]):
        keep[r["file"]].append(r)
    out, index = Path(dst), []
    for f, rs in keep.items():
        t = pq.read_table(f, columns=["trajectory", "model_patch"])
        for r in rs:
            r["cwd"] = "/" + r["repo"].rsplit("/", 1)[-1]
            log = write_log(r, json.loads(t["trajectory"][r["row"]].as_py())["events"], out)
            changed = re.findall(r"^diff --git a/(\S+)", t["model_patch"][r["row"]].as_py() or "", re.M)
            index.append({"log": str(log.relative_to(out)), "task": r["instance_id"], "setup": r["agent_config_id"], "subset": r["subset"],
                          "agent": r["scaffold"], "language": r["programming_language"], "solved": bool(r["resolved"]), "changed": changed})
    index.sort(key=lambda r: r["log"])
    (out / "index.json").write_text(json.dumps(index, indent=0), encoding="utf-8")
    print(f"{len(index)} runs, {sum(not r['solved'] for r in index)} failed, in {out}")
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    raise SystemExit(main(*sys.argv[1:]))
