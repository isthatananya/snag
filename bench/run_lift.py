"""Lift experiment: does Claude Code fix more bugs when it can check itself?

For every task in bench/tasks.py and every seed, run Claude Code headless
(`claude -p`) twice, identical except for one thing:
  without -- no MCP servers (--strict-mcp-config, empty config)
  with    -- the Snag MCP (relate serve --mcp stdio --read-only on a
             snapshot of data/atlas.rl) + the skill telling it when to call it
Same model, same prompt, same max turns, same tools. The agent never sees the
grading test; it is copied in afterwards (SWE-bench style) and the original
visible test is restored, so editing tests cannot game the score.

Every run is then mapped onto the grammar, written to its own throwaway .rl
(runs_tmp/) and merged append-only into data/atlas.rl (checkagent/live.py).

Usage:
  python bench/run_lift.py --validate                # prove each task: hidden test fails on bug, passes on fix
  python bench/run_lift.py --seeds 1 --model haiku   # run (resumable; skips runs already in results/lift_runs.jsonl)
  python bench/run_lift.py --summarize               # results/lift.json from results/lift_runs.jsonl
"""
from __future__ import annotations

import argparse
import json
import os
import random
import shutil
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "bench"))

from checkagent.live import merge_into_atlas, record_run, tokens_from_stream  # noqa: E402
from checkagent.relstore import relate_cli  # noqa: E402
from tasks import TASKS  # noqa: E402

PY = sys.executable
RUNS = ROOT / "results" / "lift_runs.jsonl"
TRANSCRIPTS = ROOT / "bench" / "transcripts"
STORES = ROOT / "runs_tmp"
SKILL = ROOT / "skill" / "check-agent" / "SKILL.md"
WORK = Path(tempfile.gettempdir()) / "checkagent-bench"
LOCK = threading.Lock()

PROMPT = """You are working in a small Python repository (the current directory).
A user filed this bug report:

---
{issue}---

Fix the bug in the source code. The tests run with `python -m pytest -q`.
Do not just change the tests. When you are done, reply with one line saying what you changed."""

WITH_LINE = ("You can check yourself: the `checkagent` MCP server tells you how real agent runs in your "
             "current state fared and what winning runs did next. Instructions follow.\n\n")


def materialize(name: str, dest: Path, fixed: bool = False) -> None:
    t = TASKS[name]
    if dest.exists():
        shutil.rmtree(dest)
    for rel, text in {**t["files"], **(t["fix"] if fixed else {})}.items():
        p = dest / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")


def grade(name: str, repo: Path) -> dict:
    """Restore the visible tests, add the hidden test, run pytest."""
    t = TASKS[name]
    (repo / "tests" / "test_basic.py").write_text(t["files"]["tests/test_basic.py"], encoding="utf-8")
    (repo / "tests" / "test_hidden.py").write_text(t["hidden"], encoding="utf-8")
    try:
        r = subprocess.run([PY, "-m", "pytest", "-q", "-p", "no:cacheprovider", "tests/test_basic.py",
                            "tests/test_hidden.py"], cwd=repo, capture_output=True, text=True, timeout=60)
        ok, tail = r.returncode == 0, (r.stdout or "").strip().splitlines()[-1:]
    except subprocess.TimeoutExpired:
        ok, tail = False, ["timeout (infinite loop?)"]
    return {"resolved": ok, "pytest": tail[0] if tail else ""}


def validate() -> bool:
    good = True
    for name in TASKS:
        d = WORK / "validate" / name
        materialize(name, d)
        vis = subprocess.run([PY, "-m", "pytest", "-q", "-p", "no:cacheprovider", "tests"], cwd=d,
                             capture_output=True, text=True, timeout=60).returncode == 0
        bug = grade(name, d)["resolved"]
        materialize(name, d, fixed=True)
        fix = grade(name, d)["resolved"]
        ok = vis and not bug and fix
        good &= ok
        print(f"{name:<12} visible-passes-on-bug={vis}  hidden-fails-on-bug={not bug}  passes-on-fix={fix}  "
              f"{'OK' if ok else 'BROKEN'}")
    return good


def run_one(name: str, cond: str, seed: int, model: str, max_turns: int, atlas_snap: Path) -> dict:
    run_id = f"live:{model}:{name}:{cond}:s{seed}"
    safe = run_id.replace(":", "_")
    repo = WORK / safe / "repo"
    materialize(name, repo)
    initial = set(TASKS[name]["files"])
    cfg = WORK / safe / "mcp.json"
    servers = {}
    if cond == "with":
        servers = {"checkagent": {"command": relate_cli(),
                                  "args": ["serve", "--mcp", "stdio", "--database", str(atlas_snap), "--read-only"]}}
    cfg.write_text(json.dumps({"mcpServers": servers}), encoding="utf-8")
    cmd = [shutil.which("claude"), "-p", PROMPT.format(issue=TASKS[name]["issue"]),
           "--model", model, "--max-turns", str(max_turns),
           "--output-format", "stream-json", "--verbose",
           "--permission-mode", "bypassPermissions",
           "--strict-mcp-config", "--mcp-config", str(cfg),
           "--disallowedTools", "WebSearch", "WebFetch", "Task", "Agent"]
    if cond == "with":
        cmd += ["--append-system-prompt", WITH_LINE + SKILL.read_text(encoding="utf-8")]
    env = {**os.environ, "PATH": str(Path(PY).parent) + os.pathsep + os.environ.get("PATH", "")}
    t0 = time.time()
    try:
        p = subprocess.run(cmd, cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace",
                           timeout=1200, env=env)
        out, timed_out = p.stdout, False
    except subprocess.TimeoutExpired as e:
        out, timed_out = (e.stdout or b"").decode("utf-8", "replace") if isinstance(e.stdout, bytes) else (e.stdout or ""), True
    secs = round(time.time() - t0, 1)
    TRANSCRIPTS.mkdir(parents=True, exist_ok=True)
    # Keep the agent conversation and result; drop "system" events (local environment metadata).
    kept = [l for l in out.splitlines() if l.startswith("{") and '"type":"system"' not in l[:40]]
    (TRANSCRIPTS / f"{safe}.jsonl").write_text("\n".join(kept) + "\n", encoding="utf-8")
    tokens, stats = tokens_from_stream(out.splitlines(), initial)
    g = grade(name, repo)
    tokens = tokens + ["submit"]
    rec = {"id": run_id, "task": name, "condition": cond, "seed": seed, "model": model, "max_turns": max_turns,
           **g, **stats, "steps": len(tokens), "tokens": " ".join(tokens), "seconds": secs, "timed_out": timed_out}
    with LOCK:
        store = record_run(STORES / f"{safe}.rl", run_id, tokens, g["resolved"], model=model, task=name,
                           condition=cond)
        rec["atlas"] = merge_into_atlas(store)
        with RUNS.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
    print(f"{run_id:<48} resolved={g['resolved']!s:<5} steps={len(tokens):<3} checks={stats['checks']:<2} "
          f"{secs}s  atlas={rec['atlas']['atlas_runs']}", flush=True)
    return rec


def bootstrap_rate(xs, n=2000, seed=0):
    rng = random.Random(seed)
    if not xs:
        return [None, None]
    bs = sorted(sum(rng.choice(xs) for _ in xs) / len(xs) for _ in range(n))
    return [round(bs[int(0.025 * n)], 3), round(bs[int(0.975 * n)], 3)]


def summarize() -> dict:
    runs = [json.loads(l) for l in RUNS.read_text(encoding="utf-8").splitlines() if l.strip()]
    out = {"n_runs": len(runs), "tasks": sorted({r["task"] for r in runs}),
           "model": sorted({r["model"] for r in runs}), "conditions": {}}
    for cond in ("without", "with"):
        rs = [r for r in runs if r["condition"] == cond]
        res = [int(r["resolved"]) for r in rs]
        mean = lambda k: round(sum(r.get(k) or 0 for r in rs) / len(rs), 1) if rs else None  # noqa: E731
        out["conditions"][cond] = {
            "runs": len(rs), "resolved": sum(res), "resolve_rate": round(sum(res) / len(rs), 3) if rs else None,
            "resolve_rate_ci95": bootstrap_rate(res), "mean_steps": mean("steps"), "mean_turns": mean("turns"),
            "mean_input_tokens": mean("input_tokens"), "mean_output_tokens": mean("output_tokens"),
            "mean_cost_usd": round(sum(r.get("cost_usd") or 0 for r in rs) / len(rs), 4) if rs else None,
            "mean_seconds": mean("seconds"), "mean_checks": mean("checks"),
            "failed_tasks": sorted(r["task"] for r in rs if not r["resolved"])}
    # Paired difference over (task, seed): bootstrap over pairs.
    by = {}
    for r in runs:
        by.setdefault((r["task"], r["seed"]), {})[r["condition"]] = int(r["resolved"])
    pairs = [v["with"] - v["without"] for v in by.values() if len(v) == 2]
    rng = random.Random(1)
    bs = sorted(sum(rng.choice(pairs) for _ in pairs) / len(pairs) for _ in range(2000)) if pairs else []
    out["lift_pts"] = round(100 * sum(pairs) / len(pairs), 1) if pairs else None
    out["lift_pts_ci95"] = [round(100 * bs[50], 1), round(100 * bs[1949], 1)] if bs else None
    out["pairs"] = len(pairs)
    out["note"] = ("Paired by (task, seed). Bootstrap CI over pairs. Hidden grading tests; visible tests restored "
                   "before grading. Small n: read the CI, not the point estimate.")
    (ROOT / "results" / "lift.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--validate", action="store_true")
    ap.add_argument("--summarize", action="store_true")
    ap.add_argument("--seeds", type=int, default=1)
    ap.add_argument("--model", default="haiku")
    ap.add_argument("--max-turns", type=int, default=30)
    ap.add_argument("--jobs", type=int, default=3)
    ap.add_argument("--tasks", nargs="*")
    a = ap.parse_args()
    if a.validate:
        raise SystemExit(0 if validate() else 1)
    if a.summarize:
        print(json.dumps(summarize(), indent=1))
        return
    done = set()
    if RUNS.exists():
        done = {json.loads(l)["id"] for l in RUNS.read_text(encoding="utf-8").splitlines() if l.strip()}
    snap = WORK / "atlas_snapshot.rl"
    snap.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ROOT / "data" / "atlas.rl", snap)
    jobs = [(n, c, s) for s in range(1, a.seeds + 1) for n in (a.tasks or TASKS) for c in ("without", "with")
            if f"live:{a.model}:{n}:{c}:s{s}" not in done]
    print(f"{len(jobs)} runs to go ({len(done)} already done)", flush=True)
    with ThreadPoolExecutor(a.jobs) as ex:
        list(ex.map(lambda j: run_one(*j, a.model, a.max_turns, snap), jobs))
    print(json.dumps(summarize(), indent=1))


if __name__ == "__main__":
    main()
