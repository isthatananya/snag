"""Fix the task list for the SWE-bench Verified lift run, before any agent run.

Rule: SWE-bench Verified test split, difficulty "<15 min fix" or "15 min - 1 hour" (455 of 500),
random.Random(20261221).sample of 50. No filtering on any agent's outcome. Smoke test: random.Random(1).sample
of 5 of those 50. Tasks whose reference patch fails our grader are replaced later, in the seeded order of
`reserve` (the rest of the pool, shuffled with the same seed), never by looking at agent results.

Writes tasks.json (ids, rule, reserve) and tasks_full.jsonl (full harness rows for the 50 plus 20 reserve tasks,
including eval_script and image; the agent only ever sees problem_statement).

    work/swe-venv/Scripts/python.exe bench/swebench_v2/select_tasks.py     (needs the swebench harness installed)
"""
import json
import random
from pathlib import Path

from swebench.harness.utils import load_swebench_dataset

HERE = Path(__file__).resolve().parent
DIFFICULTY = {"<15 min fix", "15 min - 1 hour"}
SEED, N, N_SMOKE, N_RESERVE = 20261221, 50, 5, 20


def main() -> None:
    rows = {r["instance_id"]: dict(r) for r in load_swebench_dataset("SWE-bench/SWE-bench_Verified", "test")}
    pool = sorted(i for i, r in rows.items() if r["difficulty"] in DIFFICULTY)
    tasks = sorted(random.Random(SEED).sample(pool, N))
    rest = [i for i in pool if i not in tasks]
    random.Random(SEED).shuffle(rest)
    reserve = rest[:N_RESERVE]
    smoke = sorted(random.Random(1).sample(tasks, N_SMOKE))
    (HERE / "tasks.json").write_text(json.dumps({
        "dataset": "SWE-bench/SWE-bench_Verified (test)",
        "rule": f"difficulty in {sorted(DIFFICULTY)}; random.Random({SEED}).sample({len(pool)} tasks, {N})",
        "smoke_rule": f"random.Random(1).sample(tasks, {N_SMOKE})",
        "reserve_rule": "rest of the pool shuffled with the same seed; replaces tasks whose reference patch fails, in order",
        "pool_size": len(pool), "tasks": tasks, "smoke": smoke, "reserve": reserve}, indent=1), encoding="utf-8")
    keep = ("instance_id", "repo", "base_commit", "problem_statement", "test_patch", "patch", "version", "image",
            "eval_script", "eval_type", "log_parser", "FAIL_TO_PASS", "PASS_TO_PASS", "difficulty",
            "environment_setup_commit", "image_assets")
    with (HERE / "tasks_full.jsonl").open("w", encoding="utf-8") as f:
        for i in tasks + reserve:
            f.write(json.dumps({k: rows[i].get(k) for k in keep}) + "\n")
    print(f"pool {len(pool)}, tasks {len(tasks)}, smoke {smoke}, reserve {len(reserve)}")


if __name__ == "__main__":
    main()
