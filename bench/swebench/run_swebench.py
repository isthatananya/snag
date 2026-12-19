"""Lift on real tasks: Claude Code (Haiku) on a SWE-bench Verified subset, with vs without Snag.

"with" is the default install (the PostToolUse hook); "without" has no hook. Nothing else differs.

    python bench/swebench/run_swebench.py --select              60 pilot tasks (fixed rule, seed 0)
    python bench/swebench/run_swebench.py --pilot --seeds 2     "without" runs on the pilot tasks
    python bench/swebench/run_swebench.py --gold                grade each pilot task's reference patch (Modal)
    python bench/swebench/run_swebench.py --grade pilot         grade patches with the SWE-bench harness (Modal)
    python bench/swebench/run_swebench.py --freeze              reference patch passes, pilot pass rate in [20%, 80%] -> tasks.json
    python bench/swebench/run_swebench.py --main --seeds 3      with vs without on the frozen tasks (resumable)
    python bench/swebench/run_swebench.py --grade main
    python bench/swebench/run_swebench.py --summarize           results/lift_swebench.json

The agent works on a checkout of the repo at the task's base commit on this machine (no task environment is
installed; same for both arms). Its patch is the git diff of tracked files, excluding files the task's test
patch touches. Patches are graded by the official SWE-bench harness (swebench.harness.run_evaluation, on
Modal because the eval images don't fit this machine). Same prompt, same max turns, runs sequential.
Spend is the Claude Code reported cost; the runner stops at the cap and reports what it has.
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
from checkagent.adapters.claude_code import parse_events  # noqa: E402

WORK = ROOT / "work" / "swe"
VERIFIED = WORK / "verified.json"            # SWE-bench/SWE-bench_Verified test split, dumped by --fetch
REPOS = WORK / "repos"
RUNS_DIR = Path(tempfile.gettempdir()) / "checkagent-swe"
PILOT_TASKS = HERE / "pilot_tasks.json"
TASKS = HERE / "tasks.json"
RES = ROOT / "results"
PILOT_RUNS = RES / "swebench_pilot_runs.jsonl"
MAIN_RUNS = RES / "swebench_runs.jsonl"
OUT = RES / "lift_swebench.json"
SKILL = ROOT / "skill" / "check-agent" / "SKILL.md"
PY = sys.executable
SWE_PY = ROOT / "work" / "swe-venv" / "Scripts" / "python.exe"
MAX_TURNS, TIMEOUT, CAP_USD = 60, 1500, 40.0
REPO_POOL = {"sphinx-doc/sphinx", "pydata/xarray", "pytest-dev/pytest", "pylint-dev/pylint", "psf/requests",
             "mwaskom/seaborn", "pallets/flask"}
DIFFICULTY = {"<15 min fix", "15 min - 1 hour"}
N_PILOT, KEEP_MAX = 60, 30

PROMPT = """You are working in a checkout of the {repo} repository (the current directory).
A user filed this issue:

---
{issue}
---

Fix the issue by editing the source code. The project's dependencies may not be installed, so the full test
suite may not run here. Do not edit existing tests. When you are done, reply with one line saying what you changed."""
WITH_LINE = ("You can check yourself: the `checkagent` MCP server tells you how real agent runs in your current "
             "state fared and what winning runs did next. Instructions follow.\n\n")


def rows() -> dict:
    return {r["instance_id"]: r for r in json.loads(VERIFIED.read_text(encoding="utf-8"))}


def select() -> list[str]:
    """Fixed before any run: repos with lighter checkouts, easy and medium difficulty, seeded sample of 60."""
    pool = sorted(i for i, r in rows().items() if r["repo"] in REPO_POOL and r["difficulty"] in DIFFICULTY)
    pick = sorted(random.Random(0).sample(pool, min(N_PILOT, len(pool))))
    PILOT_TASKS.write_text(json.dumps({"rule": "repo in pool, difficulty <1h, random.Random(0).sample of 60",
                                       "pool_size": len(pool), "tasks": pick}, indent=1), encoding="utf-8")
    return pick


def checkout(r: dict, dest: Path) -> None:
    src = REPOS / r["repo"].replace("/", "__")
    if not src.exists():
        REPOS.mkdir(parents=True, exist_ok=True)
        subprocess.run(["git", "clone", "--filter=blob:none", "--no-checkout", f"https://github.com/{r['repo']}.git",
                        str(src)], check=True, capture_output=True)
    if dest.exists():
        subprocess.run(["git", "-C", str(src), "worktree", "remove", "--force", str(dest)], capture_output=True)
        shutil.rmtree(dest, ignore_errors=True)
    subprocess.run(["git", "-C", str(src), "worktree", "add", "--detach", str(dest), r["base_commit"]],
                   check=True, capture_output=True)


def patch_of(repo: Path, r: dict) -> str:
    touched = {l[6:].strip() for l in r["test_patch"].splitlines() if l.startswith("+++ b/")}
    files = [f for f in subprocess.run(["git", "-C", str(repo), "diff", "--name-only"], capture_output=True,
                                       text=True).stdout.split() if f not in touched]
    if not files:
        return ""
    return subprocess.run(["git", "-C", str(repo), "diff", "--", *files], capture_output=True, text=True,
                          encoding="utf-8", errors="replace").stdout


MODAL_SINCE = "2026-12-16"        # first SWE-bench grading on Modal (UTC); all of it counts toward the cap
MARGIN_USD = 2.0                   # Modal billing lags a little; stop this far short of the cap


def modal_spent() -> float:
    """Modal cost of SWE-bench grading so far, from Modal's own billing report (app 'swebench-evaluation')."""
    end = time.strftime("%Y-%m-%d", time.gmtime(time.time() + 2 * 86400))
    p = subprocess.run([str(SWE_PY), "-W", "ignore", "-m", "modal", "billing", "report", "--start", MODAL_SINCE,
                        "--end", end, "--json"], capture_output=True, text=True, encoding="utf-8", errors="replace")
    try:
        rows_ = json.loads(p.stdout)
    except json.JSONDecodeError:
        raise SystemExit("could not read Modal billing; stopping rather than run past the cap")
    return sum(float(r["cost"]) for r in rows_ if r.get("description") == "swebench-evaluation")


def total_spent() -> dict:
    agent, modal_ = spent(), modal_spent()
    return {"agent_usd": round(agent, 2), "modal_usd": round(modal_, 2), "total_usd": round(agent + modal_, 2)}


def over_cap() -> bool:
    t = total_spent()
    if t["total_usd"] + MARGIN_USD >= CAP_USD:
        print(f"spend cap: {t} (+${MARGIN_USD} margin) reached ${CAP_USD}; stopping", flush=True)
        return True
    return False


def spent() -> float:
    tot = 0.0
    for f in (PILOT_RUNS, MAIN_RUNS):
        if f.exists():
            tot += sum(json.loads(l).get("cost_usd") or 0 for l in f.read_text(encoding="utf-8").splitlines() if l.strip())
    return tot


def hook_stats(base: Path) -> dict:
    f = base / "hook.log"
    if not f.exists():
        return {}
    lights = [json.loads(x)["light"] for x in f.read_text(encoding="utf-8").splitlines() if x.strip()]
    return {"hook_calls": len(lights), "hook_lights": lights}


def run_one(iid: str, cond: str, seed: int, log: Path) -> dict:
    r = rows()[iid]
    run_id = f"swe:haiku:{iid}:{cond}:s{seed}"
    base = RUNS_DIR / run_id.replace(":", "_")
    repo = base / "repo"
    base.mkdir(parents=True, exist_ok=True)
    checkout(r, repo)
    cfg = base / "mcp.json"
    cfg.write_text(json.dumps({"mcpServers": {}}), encoding="utf-8")
    cmd = [shutil.which("claude"), "-p", PROMPT.format(repo=r["repo"], issue=r["problem_statement"].strip()),
           "--model", "haiku", "--max-turns", str(MAX_TURNS), "--output-format", "stream-json", "--verbose",
           "--permission-mode", "bypassPermissions", "--strict-mcp-config", "--mcp-config", str(cfg),
           "--disallowedTools", "WebSearch", "WebFetch", "Task", "Agent"]
    if cond == "with":
        # "with" = the default install: a PostToolUse hook, no MCP server, no skill, no prompt change
        hook_cmd = (f'CHECKAGENT_HOOK_LOG="{(base / "hook.log").as_posix()}" PYTHONPATH="{ROOT.as_posix()}" '
                    f'"{Path(PY).as_posix()}" -m checkagent hook')
        settings = {"hooks": {"PostToolUse": [{"matcher": "*", "hooks": [{"type": "command", "command": hook_cmd}]}]}}
        (base / "settings.json").write_text(json.dumps(settings), encoding="utf-8")
        cmd += ["--settings", str(base / "settings.json")]
    t0 = time.time()
    try:
        p = subprocess.run(cmd, cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace",
                           timeout=TIMEOUT, stdin=subprocess.DEVNULL)
        out, timed_out = p.stdout, False
    except subprocess.TimeoutExpired as e:
        out = e.stdout.decode("utf-8", "replace") if isinstance(e.stdout, bytes) else (e.stdout or "")
        timed_out = True
    kept = [l for l in out.splitlines() if l.startswith("{") and '"type":"system"' not in l[:40]]
    (HERE / "transcripts").mkdir(exist_ok=True)
    (HERE / "transcripts" / f"{run_id.replace(':', '_')}.jsonl").write_text("\n".join(kept) + "\n", encoding="utf-8")
    steps, stats = parse_events(out.splitlines())
    rec = {"id": run_id, "task": iid, "repo": r["repo"], "condition": cond, "seed": seed, "model": "haiku",
           "max_turns": MAX_TURNS, **{k: v for k, v in stats.items() if k != "cwd"}, "steps": len(steps),
           "tokens": " ".join(s.token for s in steps), "seconds": round(time.time() - t0, 1), "timed_out": timed_out,
           "model_patch": patch_of(repo, r), **hook_stats(base)}
    with log.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    print(f"{run_id:<70} steps={len(steps):<3} patch={len(rec['model_patch']):<6} ${rec['cost_usd'] or 0:.3f} "
          f"{rec['seconds']}s", flush=True)
    src = REPOS / r["repo"].replace("/", "__")
    subprocess.run(["git", "-C", str(src), "worktree", "remove", "--force", str(repo)], capture_output=True)
    shutil.rmtree(base, ignore_errors=True)
    return rec


def run_jobs(jobs, log: Path, max_minutes=None) -> None:
    done = {json.loads(l)["id"] for l in log.read_text(encoding="utf-8").splitlines() if l.strip()} if log.exists() else set()
    jobs = [j for j in jobs if f"swe:haiku:{j[0]}:{j[1]}:s{j[2]}" not in done]
    print(f"{len(jobs)} runs to go ({len(done)} done), spent so far {total_spent()} of ${CAP_USD}", flush=True)
    if over_cap():
        return
    t0 = time.time()
    for j in jobs:
        if (len(done) + jobs.index(j)) % 10 == 0 and over_cap():   # billing is slow to query: check every 10 runs
            return
        if max_minutes and time.time() - t0 > max_minutes * 60:
            print("time limit reached; rerun to resume", flush=True)
            return
        run_one(*j, log)


def harness(preds: Path, rid: str, gdir: Path, ids: list | None = None) -> dict:
    """Official SWE-bench grading on Modal, through grade_modal.py (prebuilt images; see that file)."""
    cmd = [str(SWE_PY), "-W", "ignore", str(HERE / "grade_modal.py"), "-d", "SWE-bench/SWE-bench_Verified",
           "-p", str(preds), "-id", rid, "--modal", "true", "--report_dir", str(gdir)]
    if ids:
        cmd += ["-i", *ids]
    with (gdir / f"{rid}.log").open("w", encoding="utf-8") as f:
        subprocess.run(cmd, cwd=gdir, stdout=f, stderr=subprocess.STDOUT)
    rep = next(gdir.glob(f"*{rid}*.json"), None)
    d = json.loads(rep.read_text(encoding="utf-8")) if rep else {}
    return {"completed": set(d.get("completed_ids", [])), "resolved": set(d.get("resolved_ids", [])),
            "errors": set(d.get("error_ids", []))}


def gold() -> None:
    """Grade each pilot task's reference patch. A task whose own fix doesn't pass here (network tests, image
    drift) can't measure anything, so freeze() drops it. Uses no agent runs; decided before any 'with' run."""
    ids = json.loads(PILOT_TASKS.read_text(encoding="utf-8"))["tasks"]
    gf = RES / "swebench_gold.json"
    done = json.loads(gf.read_text(encoding="utf-8")) if gf.exists() else {}
    todo = [i for i in ids if i not in done]
    gdir = WORK / "grade_gold"
    gdir.mkdir(parents=True, exist_ok=True)
    for k in range(0, len(todo), 20):
        if over_cap():
            break
        part = todo[k:k + 20]
        rep = harness(Path("gold"), f"gold_{k}_{int(time.time())}", gdir, part)
        for i in part:
            if i in rep["completed"]:
                done[i] = i in rep["resolved"]
        gf.write_text(json.dumps(done, indent=0), encoding="utf-8")
    print(f"gold graded {len(done)} of {len(ids)}; resolved {sum(done.values())}")


def grade(which: str) -> None:
    log = PILOT_RUNS if which == "pilot" else MAIN_RUNS
    runs = [json.loads(l) for l in log.read_text(encoding="utf-8").splitlines() if l.strip()]
    gdir = WORK / f"grade_{which}"
    gdir.mkdir(parents=True, exist_ok=True)
    graded = {}
    gf = RES / f"swebench_{which}_grades.json"
    if gf.exists():
        graded = json.loads(gf.read_text(encoding="utf-8"))
    todo = [r for r in runs if r["id"] not in graded]
    # the harness grades one prediction per instance per run id: one harness run per (condition, seed)
    groups: dict = {}
    for r in todo:
        groups.setdefault((r["condition"], r["seed"]), []).append(r)
    # chunks of 20 (about $1.20 of Modal each) so the cap check between chunks can't be overshot by much
    groups = {(c, sd, i): rs[i:i + 20] for (c, sd), rs in groups.items() for i in range(0, len(rs), 20)}
    for (cond, seed, part), rs in sorted(groups.items()):
        if over_cap():
            return
        rid = f"{which}_{cond}_s{seed}_{part}_{int(time.time())}"
        preds = gdir / f"{rid}.jsonl"
        preds.write_text("\n".join(json.dumps({"instance_id": r["task"], "model_name_or_path": f"{cond}_s{seed}",
                                               "model_patch": r["model_patch"]}) for r in rs) + "\n", encoding="utf-8")
        rep = harness(preds, rid, gdir)
        for r in rs:              # only instances the harness completed; errored ones are retried on the next call
            if r["task"] in rep["completed"]:
                graded[r["id"]] = r["task"] in rep["resolved"]
        gf.write_text(json.dumps(graded, indent=0), encoding="utf-8")
    print(f"graded {len(graded)} of {len(runs)} {which} runs; resolved {sum(graded.values())}")


def freeze() -> None:
    g = json.loads((RES / "swebench_pilot_grades.json").read_text(encoding="utf-8"))
    gold_ok = json.loads((RES / "swebench_gold.json").read_text(encoding="utf-8"))
    per: dict = {}
    for rid, ok in g.items():
        if not gold_ok.get(rid.split(":")[2]):
            continue
        per.setdefault(rid.split(":")[2], []).append(int(ok))
    keep = sorted(t for t, v in per.items() if 0.2 <= sum(v) / len(v) <= 0.8)
    keep = sorted(random.Random(1).sample(keep, KEEP_MAX)) if len(keep) > KEEP_MAX else keep
    TASKS.write_text(json.dumps({"rule": "reference patch passes on Modal; pilot pass rate in [0.2, 0.8] over 2 'without' runs; at most 30 (seeded)",
                                 "gold_failed": sorted(t for t, ok in gold_ok.items() if not ok),
                                 "frozen_at": time.strftime("%Y-%m-%d %H:%M"), "pilot_rates": {t: per[t] for t in sorted(per)},
                                 "tasks": keep}, indent=1), encoding="utf-8")
    print(f"froze {len(keep)} tasks")


def summarize() -> dict:
    runs = [json.loads(l) for l in MAIN_RUNS.read_text(encoding="utf-8").splitlines() if l.strip()]
    g = json.loads((RES / "swebench_main_grades.json").read_text(encoding="utf-8"))
    runs = [dict(r, resolved=g[r["id"]]) for r in runs if r["id"] in g]
    by: dict = {}
    for r in runs:
        by.setdefault((r["task"], r["seed"]), {})[r["condition"]] = r
    pairs = [(v["with"], v["without"]) for v in by.values() if len(v) == 2]
    tasks = sorted({a["task"] for a, _ in pairs})
    rng = random.Random(1)

    def boot(f):
        per = {t: [(a, b) for a, b in pairs if a["task"] == t] for t in tasks}
        bs = sorted(f([p for _ in tasks for p in per[rng.choice(tasks)]]) for _ in range(4000))
        return [round(bs[100], 3), round(bs[3899], 3)]
    mean = lambda xs: sum(xs) / len(xs)  # noqa: E731
    out = {"tasks": len(tasks), "pairs": len(pairs), "seeds": sorted({r["seed"] for r in runs}), "max_turns": MAX_TURNS,
           **total_spent(), "cap_usd": CAP_USD}
    for k in ("resolved", "steps", "input_tokens", "seconds"):
        fa = lambda ps, k=k: mean([float(a[k]) for a, _ in ps])  # noqa: E731
        fb = lambda ps, k=k: mean([float(b[k]) for _, b in ps])  # noqa: E731
        fd = lambda ps, k=k: mean([float(a[k]) - float(b[k]) for a, b in ps])  # noqa: E731
        out[k] = {"with": round(fa(pairs), 3), "without": round(fb(pairs), 3), "diff": round(fd(pairs), 3),
                  "diff_ci95": boot(fd)}
    out["note"] = ("Paired by (task, seed); CIs are a cluster bootstrap over tasks (4,000 resamples). Tasks frozen from "
                   "a 'without' pilot before any 'with' run. Graded by the SWE-bench harness.")
    OUT.write_text(json.dumps(out, indent=1), encoding="utf-8")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    for f in ("select", "pilot", "gold", "freeze", "main", "summarize", "all"):
        ap.add_argument(f"--{f}", action="store_true")
    ap.add_argument("--grade", choices=["pilot", "main"])
    ap.add_argument("--seeds", type=int, default=2)
    ap.add_argument("--max-minutes", type=float)
    a = ap.parse_args()
    if a.select:
        print(len(select()), "pilot tasks")
    elif a.pilot:
        ts = json.loads(PILOT_TASKS.read_text(encoding="utf-8"))["tasks"]
        run_jobs([(t, "without", s) for s in range(1, a.seeds + 1) for t in ts], PILOT_RUNS, a.max_minutes)
    elif a.gold:
        gold()
    elif a.grade:
        grade(a.grade)
    elif a.freeze:
        freeze()
    elif a.main:
        ts = json.loads(TASKS.read_text(encoding="utf-8"))["tasks"]
        run_jobs([(t, c, s) for s in range(1, a.seeds + 1) for i, t in enumerate(ts)
                  for c in (("without", "with") if (s + i) % 2 else ("with", "without"))], MAIN_RUNS, a.max_minutes)
    elif a.summarize:
        print(json.dumps(summarize(), indent=1))
    elif a.all:
        run_all()


def run_all() -> None:
    """The whole chain, unattended and resumable: gold check, pilot, grade, freeze, main, grade, summarize.
    Stops at the spend cap (agent plus Modal) and says where; rerun to resume."""
    def step(name, f):
        if over_cap():
            raise SystemExit(f"stopped before '{name}': spend cap")
        print(f"== {name} {total_spent()}", flush=True)
        f()

    ts = json.loads(PILOT_TASKS.read_text(encoding="utf-8"))["tasks"]
    step("gold", gold)
    step("pilot", lambda: run_jobs([(t, "without", sd) for sd in (1, 2) for t in ts], PILOT_RUNS))
    for _ in range(2):                         # a second pass retries instances the harness errored on
        step("grade pilot", lambda: grade("pilot"))
    if not TASKS.exists():
        step("freeze", freeze)
    mt = json.loads(TASKS.read_text(encoding="utf-8"))["tasks"]
    if not mt:
        raise SystemExit("no task passed the freeze rule; nothing to compare (see bench/swebench/tasks.json)")
    step("main", lambda: run_jobs([(t, c, sd) for sd in (1, 2, 3) for i, t in enumerate(mt)
                                   for c in (("without", "with") if (sd + i) % 2 else ("with", "without"))], MAIN_RUNS))
    for _ in range(2):
        step("grade main", lambda: grade("main"))
    step("summarize", lambda: print(json.dumps(summarize(), indent=1)))


if __name__ == "__main__":
    main()
