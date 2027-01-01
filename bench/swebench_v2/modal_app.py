"""SWE-bench Verified lift run, entirely on Modal (the laptop only deploys and launches).

    modal deploy bench/swebench_v2/modal_app.py
    python bench/swebench_v2/launch.py smoke             spawns `orchestrate` and returns; it runs on Modal
    modal volume get snag-lift-v2 smoke results/lift_swebench_v2/

Functions:
  run_job      one agent run (agent.py) against a Modal Sandbox built from the task's SWE-bench image.
  grade_job    grades one patch with the SWE-bench harness's own `run_instance_modal` (called in-process with
               .local(), from the same patched swebench 5.0.2 copy attempt 1 graded with; see grade_modal.py).
  orchestrate  gold check, runs and grading for one phase, at most CONCURRENCY at a time, under the spend cap.
               Everything it learns goes to the `snag-lift-v2` Volume as it happens.

Spend cap: Fireworks cost is exact from token usage. Modal cost is estimated from wall time at sandbox rates
(an over-estimate; checked against Modal's billing report after each phase). Before each new job the orchestrator
adds what is spent, a reserve for jobs in flight, and a margin; past the cap it starts nothing new and says so.
The ledger spans all phases, so smoke-test spend counts toward the cap too.
"""
from __future__ import annotations

import json
import os
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import modal

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP = "snag-lift-v2"
CAP_USD, MARGIN_USD, RESERVE_PER_JOB = 60.0, 2.0, 0.6
CONCURRENCY = 8
# Modal list prices, USD/s; sandboxes billed at their (higher) sandbox rate. Over-estimates on purpose.
SB_CORE_S, SB_GIB_S, FN_CORE_S, FN_GIB_S = 0.00003942, 0.00000672, 0.0000131, 0.00000222
# Estimates are scaled up by this factor so the cap check errs high (image pulls and container overheads are not in
# per-run wall time). The first smoke tests' bills were inflated by leaked grading sandboxes (fixed in grade_job);
# the ledger was synced to Modal's billing report after them, and the report is re-read between chunks.
MODAL_FACTOR = 2.0
AGENT_SB = {"cpu": 1.0, "memory": 4096}
GRADE_SB_CPU = 4            # the harness's own setting

app = modal.App(APP)
vol = modal.Volume.from_name(APP, create_if_missing=True)
fireworks = modal.Secret.from_dotenv(path=ROOT, filename=".env.local")

SWE_SRC = Path(os.environ.get("SWEBENCH_SRC", ROOT.parent / "check-agent" / "work" / "swe-venv" / "Lib" /
                              "site-packages" / "swebench"))

agent_image = (
    modal.Image.debian_slim(python_version="3.12")
    .pip_install("openai>=1.50", "mcp>=2.3", "relate-db>=1.6", "numpy>=2.0", "scikit-learn>=1.5")
    .env({"SNAG_ROOT": "/root/snag", "PYTHONPATH": "/root/snag:/root"})
    .add_local_dir(ROOT / "checkagent", "/root/snag/checkagent", ignore=["**/__pycache__"])
    .add_local_dir(ROOT / "rules", "/root/snag/rules", ignore=["**/__pycache__"])
    .add_local_dir(ROOT / "queries", "/root/snag/queries")
    .add_local_file(ROOT / "data" / "atlas.rl", "/root/snag/data/atlas.rl")
    .add_local_file(ROOT / "data" / "manifest.json", "/root/snag/data/manifest.json")
    .add_local_file(ROOT / "results" / "rules.json", "/root/snag/results/rules.json")
    .add_local_file(HERE / "agent.py", "/root/agent.py")
    .add_local_file(HERE / "tasks.json", "/root/tasks.json")
    .add_local_file(HERE / "tasks_full.jsonl", "/root/tasks_full.jsonl")
)

grade_image = (
    modal.Image.debian_slim(python_version="3.11")
    .pip_install("beautifulsoup4", "chardet", "datasets", "docker", "ghapi", "GitPython", "python-dotenv", "PyYAML",
                 "requests", "rich", "tenacity", "tqdm", "typer", "unidiff")
    .env({"PYTHONPATH": "/root/pkgs:/root"})
    .add_local_dir(SWE_SRC, "/root/pkgs/swebench", ignore=["**/__pycache__"])
    .add_local_file(SWE_SRC / "harness" / "modal_eval" / "run_evaluation_modal_entrypoint.py",
                    "/root/run_evaluation_modal_entrypoint.py")
    .add_local_file(HERE / "tasks_full.jsonl", "/root/tasks_full.jsonl")
)


def _rows() -> dict:
    return {r["instance_id"]: r for r in map(json.loads, Path("/root/tasks_full.jsonl").read_text().splitlines())}


def _sandbox(image_name: str, cpu: float, memory: int, timeout: int) -> modal.Sandbox:
    img = modal.Image.from_registry(image_name, add_python="3.11")
    sb_app = modal.App.lookup(APP, create_if_missing=True)
    return modal.Sandbox.create("sleep", "infinity", image=img, app=sb_app, cpu=cpu, memory=memory, timeout=timeout)


@app.function(image=agent_image, secrets=[fireworks], cpu=0.5, memory=1024, timeout=55 * 60, volumes={"/vol": vol})
def run_job(task: str, arm: str, seed: int, model: str, phase: str) -> dict:
    import asyncio

    from openai import AsyncOpenAI

    import agent
    row = _rows()[task]
    rid = f"{model}:{task}:{arm}:s{seed}"
    t0 = time.time()
    sb = _sandbox(row["image"], AGENT_SB["cpu"], AGENT_SB["memory"], timeout=50 * 60)
    t_sb = time.time()
    try:
        client = AsyncOpenAI(base_url="https://api.fireworks.ai/inference/v1", api_key=os.environ["FIREWORKS_API_KEY"],
                             timeout=300, max_retries=6)
        rec = asyncio.run(agent.run(row, arm, seed, model, agent.Box(sb), client, Path("/tmp") / rid.replace(":", "_")))
    finally:
        sb.terminate()
    sb_s = time.time() - t_sb
    fn_s = time.time() - t0
    modal_usd = MODAL_FACTOR * sb_s * (AGENT_SB["cpu"] * SB_CORE_S + AGENT_SB["memory"] / 1024 * SB_GIB_S) + fn_s * (0.5 * FN_CORE_S + FN_GIB_S)
    rec.update({"id": rid, "task": task, "arm": arm, "seed": seed, "model": model, "model_id": agent.MODELS[model]["id"],
                "max_turns": agent.MAX_TURNS, "max_total_turns": agent.MAX_TOTAL_TURNS, "sandbox_startup_s": round(t_sb - t0, 1),
                "modal_usd_est": round(modal_usd, 5), "modal_factor": MODAL_FACTOR})
    # full trajectory to the volume; the orchestrator keeps the slim record
    d = Path("/vol") / phase / "trajectories"
    d.mkdir(parents=True, exist_ok=True)
    (d / f"{rid.replace(':', '__')}.json").write_text(json.dumps(rec, indent=1))
    vol.commit()
    return {k: v for k, v in rec.items() if k not in ("log", "traj", "system_prompt")}


@app.function(image=grade_image, cpu=0.5, memory=2048, timeout=60 * 60)
def grade_job(task: str, patch: str, label: str) -> dict:
    from swebench.harness.modal_eval import run_evaluation_modal as rem
    from swebench.harness.utils import make_test_spec

    # The harness never terminates its sandbox (it builds ModalSandboxRuntime outside a `with`, and __exit__ only
    # terminates while output streams are open); under its own short-lived app, app shutdown cleaned up. Under this
    # deployed app each one billed 4 CPUs until its 30-minute timeout. Record and terminate them; grading unchanged.
    made = []
    if not getattr(rem.ModalSandboxRuntime, "_lift_tracked", False):
        orig_init = rem.ModalSandboxRuntime.__init__

        def init(self, *a, **k):
            orig_init(self, *a, **k)
            rem.ModalSandboxRuntime._lift_made.append(self)
        rem.ModalSandboxRuntime.__init__ = init
        rem.ModalSandboxRuntime._lift_tracked = True
    rem.ModalSandboxRuntime._lift_made = made
    t0 = time.time()
    if not patch.strip():
        return {"task": task, "label": label, "resolved": False, "empty_patch": True, "errored": False, "seconds": 0,
                "modal_usd_est": 0.0}
    ts = make_test_spec(_rows()[task])
    pred = {"instance_id": task, "model_name_or_path": label, "model_patch": patch}
    try:
        out = rem.run_instance_modal.local(ts, pred, f"{label}_{int(t0)}")
    finally:
        for r in made:
            try:
                r.sandbox.terminate()
            except Exception:  # noqa: BLE001
                pass
    secs = time.time() - t0
    rep = json.loads(out.report_json_str) if out.report_json_str else {}
    r = rep.get(task, {})
    return {"task": task, "label": label, "resolved": bool(r.get("resolved")), "empty_patch": False,
            "patch_applied": r.get("patch_successfully_applied"), "errored": bool(out.errored),
            "tests_status": r.get("tests_status"), "test_output_tail": (out.test_output or "")[-3000:],
            "seconds": round(secs, 1),
            "modal_usd_est": round(MODAL_FACTOR * secs * (GRADE_SB_CPU * SB_CORE_S + 4 * SB_GIB_S + 0.5 * FN_CORE_S + 2 * FN_GIB_S), 5)}


@app.function(image=agent_image, cpu=0.5, memory=1024, timeout=20 * 60)
def selftest(task: str) -> dict:
    """No model calls: Snag's MCP server answers over stdio, and the task's sandbox has the repo and its env."""
    import asyncio
    import tempfile

    import agent
    out = {}

    async def snag_check():
        s = agent.Snag()
        await s.start()
        p = Path(tempfile.mkdtemp()) / "t.traj"
        p.write_text(json.dumps({"trajectory": [
            {"action": "grep -rn foo src", "observation": "src/a.py:1: foo"},
            {"action": "python reproduce.py", "observation": "Traceback (most recent call last):\nValueError: x"}]}))
        r = {"instructions": s.instructions, "tools": [t["function"]["name"] for t in s.tools],
             "descriptions": [t["function"]["description"] for t in s.tools],
             "check_me": await s.call("check_me", {}, p),
             "explain": await s.call("explain", {"state": "R1E0T0P0|run_repro|X1"}, p)}
        await s.close()
        return r
    out["snag"] = asyncio.run(snag_check())
    row = _rows()[task]
    t0 = time.time()
    sb = _sandbox(row["image"], AGENT_SB["cpu"], AGENT_SB["memory"], timeout=15 * 60)
    out["sandbox_startup_s"] = round(time.time() - t0, 1)
    try:
        box = agent.Box(sb)
        out["env"] = box.exec("python --version; which python; git status --short | head -5; git log --oneline -1")
        out["edit"] = agent.do_tool(box, "create", {"path": "zz_probe.txt", "content": "hello\n"})[0]
        out["patch_preview"] = box.exec("git add -A && git diff --cached --stat")
    finally:
        sb.terminate()
    return out


class Ledger:
    """Spend so far, across phases, on the volume. Thread-safe within one orchestrator."""

    def __init__(self, phase: str):
        self.f = Path("/vol/ledger.jsonl")
        self.lock = threading.Lock()
        self.phase = phase
        self.in_flight = 0

    def total(self) -> float:
        if not self.f.exists():
            return 0.0
        return sum(e["usd"] for e in map(json.loads, self.f.read_text().splitlines()))

    def add(self, kind: str, rid: str, usd: float) -> None:
        with self.lock:
            with self.f.open("a") as f:
                f.write(json.dumps({"phase": self.phase, "kind": kind, "id": rid, "usd": round(usd, 5),
                                    "at": time.strftime("%Y-%m-%d %H:%M:%S")}) + "\n")

    def may_start(self) -> bool:
        with self.lock:
            ok = self.total() + (self.in_flight + 1) * RESERVE_PER_JOB + MARGIN_USD < CAP_USD
            if ok:
                self.in_flight += 1
            return ok

    def done(self) -> None:
        with self.lock:
            self.in_flight -= 1


@app.function(image=agent_image, cpu=0.25, memory=512, timeout=24 * 60 * 60, volumes={"/vol": vol})
def orchestrate(phase: str, jobs: list, gold: list) -> dict:
    out = Path("/vol") / phase
    out.mkdir(parents=True, exist_ok=True)
    lock = threading.Lock()
    ledger = Ledger(phase)
    stopped = {"cap": False}

    def log(msg: str) -> None:
        line = f"{time.strftime('%H:%M:%S')} {msg}"
        print(line, flush=True)
        with lock:
            with (out / "progress.log").open("a") as f:
                f.write(line + "\n")
            vol.commit()

    def append(name: str, rec: dict) -> None:
        with lock:
            with (out / name).open("a") as f:
                f.write(json.dumps(rec) + "\n")
            vol.commit()

    def grade(task: str, patch: str, label: str) -> dict:
        g = {}
        for attempt in range(3):            # the harness's own errors (not test failures) are retried
            g = grade_job.remote(task, patch, label)
            ledger.add("grade", f"{label}:{task}", g["modal_usd_est"])
            if not g["errored"]:
                break
            log(f"grade error {label} {task}, attempt {attempt + 1}")
        return g

    def gold_one(task: str) -> None:
        if not ledger.may_start():
            stopped["cap"] = True
            return
        try:
            row = {r["instance_id"]: r for r in map(json.loads, Path("/root/tasks_full.jsonl").read_text().splitlines())}[task]
            g = grade(task, row["patch"], "gold")
            append("gold.jsonl", {k: v for k, v in g.items() if k != "test_output_tail"} | {"tail": g.get("test_output_tail", "")[-800:]})
            log(f"gold {task}: resolved={g['resolved']} errored={g['errored']} {g['seconds']}s ~${g['modal_usd_est']:.3f}")
        finally:
            ledger.done()

    def job_one(j: list) -> None:
        task, arm, seed, model = j
        rid = f"{model}:{task}:{arm}:s{seed}"
        if not ledger.may_start():
            stopped["cap"] = True
            log(f"not started (spend cap): {rid}")
            return
        try:
            try:
                rec = run_job.remote(task, arm, seed, model, phase)
            except Exception as e:  # noqa: BLE001
                log(f"run failed {rid}: {type(e).__name__}: {e}")
                append("failures.jsonl", {"id": rid, "error": f"{type(e).__name__}: {e}"[:500]})
                return
            ledger.add("run", rid, rec["fireworks_usd"] + rec["modal_usd_est"])
            g = grade(task, rec["model_patch"], f"{model}_{arm}_s{seed}")
            rec |= {"resolved": g["resolved"], "grade": {k: v for k, v in g.items() if k != "test_output_tail"}}
            rec["usd_total_est"] = round(rec["fireworks_usd"] + rec["modal_usd_est"] + g["modal_usd_est"], 4)
            append("runs.jsonl", rec)
            log(f"{rid:<62} resolved={str(g['resolved']):<5} stop={rec['stop']:<11} turns={rec['own_turns']}+{rec['harness_turns']} "
                f"checks={rec['checks_error']}err/{rec['checks_submit']}sub selfcalls={rec['snag_calls']} tok={rec['prompt_tokens']}/{rec['completion_tokens']} "
                f"fw=${rec['fireworks_usd']:.4f} modal~${rec['modal_usd_est'] + g['modal_usd_est']:.4f} {rec['wall_s']}s")
        finally:
            ledger.done()

    log(f"phase {phase}: {len(gold)} gold checks, {len(jobs)} runs; ledger ${ledger.total():.2f} of ${CAP_USD}")
    with ThreadPoolExecutor(CONCURRENCY) as ex:
        list(ex.map(gold_one, gold))
        list(ex.map(job_one, jobs))
    # safety net: nothing of this app's should still be running when a phase ends
    leaked = 0
    for sb in modal.Sandbox.list(app_id=modal.App.lookup(APP).app_id):
        if sb.poll() is None:
            sb.terminate()
            leaked += 1
    log(f"sandboxes still running at end of phase, terminated: {leaked}")
    summary = {"phase": phase, "sandboxes_terminated_at_end": leaked, "ledger_usd_all_phases": round(ledger.total(), 3), "cap_usd": CAP_USD,
               "stopped_by_cap": stopped["cap"], "finished_at": time.strftime("%Y-%m-%d %H:%M:%S")}
    (out / "orchestrator_summary.json").write_text(json.dumps(summary, indent=1))
    vol.commit()
    log(f"done: {json.dumps(summary)}")
    return summary
