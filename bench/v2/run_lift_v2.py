"""Lift test v2: harder tasks, the new MCP tools, sequential runs.

For every task in bench/v2/tasks.py and every seed, run Claude Code headless
(`claude -p`) twice, identical except for one thing:
  without  no MCP servers (--strict-mcp-config with an empty config)
  with     the Snag MCP server (python -m checkagent mcp: check_me, wrong_turn,
           explain, read-only) + the check-agent skill appended to the system prompt
Same model, prompt, max turns and tools. The agent never sees the grading test: it is
copied in afterwards and the visible tests are restored first, so editing tests can't
game the score. Runs are strictly sequential (the v1 run hit memory limits).

v2 runs are not merged into data/atlas.rl, so every published atlas number stays as is.

Usage:
  python bench/v2/run_lift_v2.py --validate              hidden test fails on the bug, passes on the reference fix
  python bench/v2/run_lift_v2.py --pilot                 one "without" run per task (difficulty check, not scored)
  python bench/v2/run_lift_v2.py --seeds 3               the experiment (resumable)
  python bench/v2/run_lift_v2.py --summarize             results/lift_v2.json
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
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(HERE))

from checkagent.adapters.claude_code import parse_events  # noqa: E402
from checkagent.rules import fire  # noqa: E402
from tasks import TASKS  # noqa: E402

PY = sys.executable
RUNS = ROOT / "results" / "lift_v2_runs.jsonl"
PILOT = ROOT / "results" / "lift_v2_pilot.jsonl"
OUT = ROOT / "results" / "lift_v2.json"
TRANSCRIPTS = HERE / "transcripts"
SKILL = ROOT / "skill" / "check-agent" / "SKILL.md"
WORK = Path(tempfile.gettempdir()) / "checkagent-bench-v2"
MAX_TURNS = 40
TIMEOUT = 900
# The 15 scored tasks: 5 traps, 6 round-2 tasks, 4 round-1 tasks with the most pilot steps.
SCORED = ["config_cascade", "flaky_bucket", "misedit_formats", "import_cycle", "retry_backoff",
          "cron_next", "ledger_replay", "table_width", "stale_totals", "monthly_rrule", "resolver",
          "plugin_tags", "semver_range", "ttl_cache", "interpolate"]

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


def visible_tests(name: str) -> list[str]:
    return sorted(k for k in TASKS[name]["files"] if k.startswith("tests/") and k.endswith(".py"))


def grade(name: str, repo: Path) -> dict:
    t = TASKS[name]
    for rel in visible_tests(name):
        (repo / rel).write_text(t["files"][rel], encoding="utf-8")
    (repo / "tests" / "test_hidden.py").write_text(t["hidden"], encoding="utf-8")
    files = (t["grade"] if t["grade"] is not None else visible_tests(name)) + ["tests/test_hidden.py"]
    try:
        r = subprocess.run([PY, "-m", "pytest", "-q", "-p", "no:cacheprovider", *files], cwd=repo,
                           capture_output=True, text=True, timeout=120)
        ok, tail = r.returncode == 0, (r.stdout or "").strip().splitlines()[-1:]
    except subprocess.TimeoutExpired:
        ok, tail = False, ["timeout"]
    return {"resolved": ok, "pytest": tail[0] if tail else ""}


def validate() -> bool:
    good = True
    for name in TASKS:
        d = WORK / "validate" / name
        materialize(name, d)
        files = TASKS[name]["grade"] if TASKS[name]["grade"] is not None else visible_tests(name)
        vis = subprocess.run([PY, "-m", "pytest", "-q", "-p", "no:cacheprovider", *files], cwd=d,
                             capture_output=True, text=True, timeout=120).returncode == 0
        bug = grade(name, d)
        materialize(name, d, fixed=True)
        fix = grade(name, d)
        ok = vis and not bug["resolved"] and fix["resolved"]
        good &= ok
        print(f"{name:<16} visible-pass-on-bug={vis!s:<5} hidden-fails-on-bug={not bug['resolved']!s:<5} "
              f"passes-on-fix={fix['resolved']!s:<5} {'OK' if ok else 'BROKEN ' + fix['pytest']}")
    return good


def run_one(name: str, cond: str, seed: int, model: str, log: Path) -> dict:
    run_id = f"v2:{model}:{name}:{cond}:s{seed}"
    safe = run_id.replace(":", "_")
    base = WORK / safe
    repo = base / "repo"
    materialize(name, repo)
    cfg = base / "mcp.json"
    servers = {}
    if cond == "with":
        servers = {"checkagent": {"command": PY, "args": ["-m", "checkagent", "mcp"], "env": {"PYTHONPATH": str(ROOT)}}}
    cfg.write_text(json.dumps({"mcpServers": servers}), encoding="utf-8")
    cmd = [shutil.which("claude"), "-p", PROMPT.format(issue=TASKS[name]["issue"]),
           "--model", model, "--max-turns", str(MAX_TURNS), "--output-format", "stream-json", "--verbose",
           "--permission-mode", "bypassPermissions", "--strict-mcp-config", "--mcp-config", str(cfg),
           "--disallowedTools", "WebSearch", "WebFetch", "Task", "Agent"]
    if cond == "with":
        cmd += ["--append-system-prompt", WITH_LINE + SKILL.read_text(encoding="utf-8")]
    if cond == "hook":
        # no MCP server, no skill: a PostToolUse hook adds the compact answer only when the light is not green
        hook_cmd = (f'CHECKAGENT_HOOK_LOG="{(base / "hook.log").as_posix()}" PYTHONPATH="{ROOT.as_posix()}" '
                    f'"{Path(PY).as_posix()}" -m checkagent hook')
        settings = {"hooks": {"PostToolUse": [{"matcher": "*", "hooks": [{"type": "command", "command": hook_cmd}]}]}}
        (base / "settings.json").write_text(json.dumps(settings), encoding="utf-8")
        cmd += ["--settings", str(base / "settings.json")]
    env = {**os.environ, "PATH": str(Path(PY).parent) + os.pathsep + os.environ.get("PATH", "")}
    t0 = time.time()
    try:
        p = subprocess.run(cmd, cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace",
                           timeout=TIMEOUT, env=env, stdin=subprocess.DEVNULL)
        out, timed_out = p.stdout, False
    except subprocess.TimeoutExpired as e:
        out = e.stdout.decode("utf-8", "replace") if isinstance(e.stdout, bytes) else (e.stdout or "")
        timed_out = True
    secs = round(time.time() - t0, 1)
    kept = [l for l in out.splitlines() if l.startswith("{") and '"type":"system"' not in l[:40]]
    if log != PILOT:
        TRANSCRIPTS.mkdir(parents=True, exist_ok=True)
        (TRANSCRIPTS / f"{safe}.jsonl").write_text("\n".join(kept) + "\n", encoding="utf-8")
    steps, stats = parse_events(out.splitlines(), initial_files=set(TASKS[name]["files"]))
    model_ids = []
    for l in reversed(kept):
        try:
            ev = json.loads(l)
        except ValueError:
            continue
        if ev.get("type") == "result":
            model_ids = sorted((ev.get("modelUsage") or {}).keys())
            break
    hits = fire(steps)
    g = grade(name, repo)
    rec = {"id": run_id, "task": name, "trap": TASKS[name]["trap"], "condition": cond, "seed": seed,
           "model": model, "model_ids": model_ids, "max_turns": MAX_TURNS, **g,
           **{k: v for k, v in stats.items() if k != "cwd"},
           "steps": len(steps), "tokens": " ".join(s.token for s in steps),
           "rules_hit": {h["id"]: h["at_steps"][0] for h in hits}, "seconds": secs, "timed_out": timed_out,
           "hook_msgs": out.count("Snag:\\nlight") + out.count("check agent:\\nlight"),
           "hook_calls": len((base / "hook.log").read_text(encoding="utf-8").splitlines()) if (base / "hook.log").exists() else 0,
           "hook_lights": [json.loads(x)["light"] for x in (base / "hook.log").read_text(encoding="utf-8").splitlines()] if (base / "hook.log").exists() else []}
    with log.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    print(f"{run_id:<44} resolved={g['resolved']!s:<5} steps={len(steps):<3} checks={stats['checks']:<2} "
          f"rules={','.join(rec['rules_hit']) or '-':<12} {secs}s", flush=True)
    shutil.rmtree(base, ignore_errors=True)
    return rec


def _boot_mean(xs, n=4000, seed=0):
    xs = [x for x in xs if x is not None]
    if not xs:
        return [None, None]
    rng = random.Random(seed)
    bs = sorted(sum(rng.choice(xs) for _ in xs) / len(xs) for _ in range(n))
    return [round(bs[int(0.025 * n)], 3), round(bs[int(0.975 * n) - 1], 3)]


def summarize() -> dict:
    runs = [json.loads(l) for l in RUNS.read_text(encoding="utf-8").splitlines() if l.strip()]
    out = {"n_runs": len(runs), "tasks": sorted({r["task"] for r in runs}), "model": sorted({r["model"] for r in runs}),
           "model_ids": sorted({m for r in runs for m in r.get("model_ids", [])}),
           "seeds": sorted({r["seed"] for r in runs}), "max_turns": MAX_TURNS, "conditions": {}}
    for cond in ("without", "with", "hook"):
        rs = [r for r in runs if r["condition"] == cond]
        if not rs:
            continue
        res = [int(r["resolved"]) for r in rs]

        def stat(k):
            xs = [r.get(k) for r in rs if r.get(k) is not None]
            return {"mean": round(sum(xs) / len(xs), 1) if xs else None, "ci95": _boot_mean(xs)}
        out["conditions"][cond] = {
            "runs": len(rs), "resolved": sum(res), "resolve_rate": round(sum(res) / len(rs), 3),
            "resolve_rate_ci95": _boot_mean(res), "steps": stat("steps"), "input_tokens": stat("input_tokens"),
            "output_tokens": stat("output_tokens"), "seconds": stat("seconds"), "checks": stat("checks"),
            "cost_usd": stat("cost_usd"), "timed_out": sum(r["timed_out"] for r in rs),
            "per_task_resolved": {t: sum(r["resolved"] for r in rs if r["task"] == t) for t in sorted({r["task"] for r in rs})},
            "runs_hitting_rule": {rid: sum(rid in r["rules_hit"] for r in rs) for rid in sorted({k for r in runs for k in r["rules_hit"]})}}
    by = {}
    for r in runs:
        by.setdefault((r["task"], r["seed"]), {})[r["condition"]] = r
    pairs = [(v["with"], v["without"]) for v in by.values() if len(v) == 2]
    diffs = [int(a["resolved"]) - int(b["resolved"]) for a, b in pairs]
    out["pairs"] = len(pairs)
    if pairs:
        rng = random.Random(1)
        # cluster bootstrap over tasks (seeds of a task move together)
        tasks = sorted({a["task"] for a, _ in pairs})
        per = {t: [int(a["resolved"]) - int(b["resolved"]) for a, b in pairs if a["task"] == t] for t in tasks}
        bs = []
        for _ in range(4000):
            pick = [per[rng.choice(tasks)] for _ in tasks]
            flat = [x for p in pick for x in p]
            bs.append(sum(flat) / len(flat))
        bs.sort()
        out["lift_pts"] = round(100 * sum(diffs) / len(diffs), 1)
        out["lift_pts_ci95"] = [round(100 * bs[100], 1), round(100 * bs[3899], 1)]
        sd = [a["steps"] - b["steps"] for a, b in pairs]
        out["steps_diff_with_minus_without"] = {"mean": round(sum(sd) / len(sd), 1), "ci95": _boot_mean(sd)}
    out["note"] = ("Paired by (task, seed); lift CI is a cluster bootstrap over tasks. Hidden grading tests, visible "
                   "tests restored before grading. Runs sequential. Small n: read the CI, not the point estimate.")
    OUT.write_text(json.dumps(out, indent=1), encoding="utf-8")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--validate", action="store_true")
    ap.add_argument("--pilot", action="store_true")
    ap.add_argument("--summarize", action="store_true")
    ap.add_argument("--seeds", type=int, default=3)
    ap.add_argument("--model", default="haiku")
    ap.add_argument("--tasks", nargs="*")
    ap.add_argument("--max-minutes", type=float, default=None, help="start no new run after this long; rerun to resume")
    ap.add_argument("--conds", nargs="*", choices=["without", "with", "hook"], help="arms to run (default: without with)")
    ap.add_argument("--tag", default=None, help="write runs to results/lift_v2_<tag>_runs.jsonl (a re-run, e.g. compact)")
    ap.add_argument("--setup", nargs=2, metavar=("TASK", "DIR"), help="write one task's buggy repo to DIR (for demos)")
    a = ap.parse_args()
    if a.tag:
        global RUNS, OUT, TRANSCRIPTS
        RUNS = ROOT / "results" / f"lift_v2_{a.tag}_runs.jsonl"
        OUT = ROOT / "results" / f"lift_v2_{a.tag}.json"
        TRANSCRIPTS = HERE / f"transcripts_{a.tag}"
    if a.setup:
        materialize(a.setup[0], Path(a.setup[1]))
        print(f"{a.setup[0]} (buggy) written to {a.setup[1]}; issue text:\n{TASKS[a.setup[0]]['issue'].strip()}")
        sys.exit(0)
    if a.validate:
        raise SystemExit(0 if validate() else 1)
    if a.summarize:
        print(json.dumps(summarize(), indent=1))
        return
    log = PILOT if a.pilot else RUNS
    done = {json.loads(l)["id"] for l in log.read_text(encoding="utf-8").splitlines() if l.strip()} if log.exists() else set()
    if a.pilot:
        jobs = [(n, "without", 0) for n in (a.tasks or TASKS)]
    else:
        # interleave conditions within each (seed, task) so time-of-day effects hit both arms alike
        conds = a.conds or ["without", "with"]
        jobs = [(n, c, s) for s in range(1, a.seeds + 1) for n in (a.tasks or SCORED)
                for c in (conds if (s + SCORED.index(n)) % 2 else conds[::-1])]
    jobs = [j for j in jobs if f"v2:{a.model}:{j[0]}:{j[1]}:s{j[2]}" not in done]
    print(f"{len(jobs)} runs to go ({len(done)} already done)", flush=True)
    t_start = time.time()
    for j in jobs:
        if a.max_minutes and time.time() - t_start > a.max_minutes * 60:
            print("time limit reached; rerun to resume", flush=True)
            return
        run_one(*j, a.model, log)
    if not a.pilot:
        print(json.dumps(summarize(), indent=1))


if __name__ == "__main__":
    main()
