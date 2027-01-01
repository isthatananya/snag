"""How much do the lights and the wrong turns say beyond chance?

    python scripts/check_claims.py          reads data/paths.parquet and data/atlas.rl, writes results/claims.json

Lights: how often held-out runs see amber, and how much better runs on green do than runs of the same task on amber.
Wrong turns: how many tasks would show one if outcomes were shuffled between the runs of each task.
"""
from __future__ import annotations

import json
import math
import random
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from checkagent.grammar import walk_actions  # noqa: E402
from checkagent.report import AtlasLights  # noqa: E402

STEP, SHUFFLES, RESAMPLES = 10, 20, 2000


def green_minus_amber(tasks: list[dict]) -> float:
    """Solve rate on green minus amber within each task, weighted by how much the task can tell us."""
    diff = weight = 0.0
    for t in tasks:
        g, a = t["green"], t["amber"]
        if g and a:
            w = len(g) * len(a) / (len(g) + len(a))
            diff += w * (sum(g) / len(g) - sum(a) / len(a))
            weight += w
    return diff / weight


def lights(runs: list[dict]) -> dict:
    look = AtlasLights()
    seen = {True: [0, 0], False: [0, 0]}                # solved -> [runs, runs that saw amber]
    at_step = defaultdict(lambda: defaultdict(list))    # task -> light at STEP -> outcomes
    for r in runs:
        seq = [look.light(k) for k in r["keys"]]
        seen[r["resolved"]][0] += 1
        seen[r["resolved"]][1] += "amber" in seq
        if len(seq) > STEP:                             # still going, so the light could have mattered
            at_step[r["task"]][seq[STEP - 1]].append(r["resolved"])
    tasks, rng = list(at_step.values()), random.Random(7)
    boot = sorted(green_minus_amber(rng.choices(tasks, k=len(tasks))) for _ in range(RESAMPLES))
    return {"runs": len(runs),
            "pct_solved_runs_that_saw_amber": round(100 * seen[True][1] / seen[True][0], 1),
            "pct_failed_runs_that_saw_amber": round(100 * seen[False][1] / seen[False][0], 1),
            f"green_minus_amber_at_step_{STEP}_pts": round(100 * green_minus_amber(tasks), 1),
            "ci95_by_task": [round(100 * boot[int(RESAMPLES * q)], 1) for q in (0.025, 0.975)]}


def wilson(k: int, n: int) -> tuple[float, float]:
    p, z = k / n, 1.96
    mid, half = p + z * z / (2 * n), z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))
    return (mid - half) / (1 + z * z / n), (mid + half) / (1 + z * z / n)


def has_wrong_turn(moves: list[set], solved: list[bool]) -> bool:
    """The stored graphs' test: a state's best and worst next steps, 5+ runs each, have 95% intervals that don't overlap.

    Ties go to the step with the tighter interval. The graphs take the first one, so they find 133 tasks and this 135."""
    count = defaultdict(lambda: [0, 0])
    for m, y in zip(moves, solved):
        for edge in m:
            count[edge][0] += 1
            count[edge][1] += y
    after = defaultdict(list)
    for (a, _), (n, k) in count.items():
        if n >= 5:
            after[a].append((k / n, wilson(k, n)))
    return any(max(v)[1][0] > min(v)[1][1] for v in after.values())


def wrong_turns(runs: list[dict]) -> dict:
    by_task = defaultdict(list)
    for r in runs:
        path = ["start", *r["keys"]]
        by_task[r["task"]].append((set(zip(path, path[1:])), r["resolved"]))
    found, shuffled, rng = 0, [0] * SHUFFLES, random.Random(7)
    for rows in by_task.values():
        moves, solved = map(list, zip(*rows))
        found += has_wrong_turn(moves, solved)
        for i in range(SHUFFLES):
            rng.shuffle(solved)
            shuffled[i] += has_wrong_turn(moves, solved)
    return {"tasks": len(by_task), "with_a_wrong_turn": found, "shuffles": SHUFFLES,
            "by_chance_mean": round(sum(shuffled) / SHUFFLES, 1), "by_chance_range": [min(shuffled), max(shuffled)]}


def claims() -> dict:
    import pyarrow.parquet as pq
    runs = pq.read_table(ROOT / "data" / "paths.parquet", columns=["task", "split", "resolved", "steps"]).to_pylist()
    for r in runs:
        r["keys"] = walk_actions(r["steps"])
    return {"lights_on_held_out_runs": lights([r for r in runs if r["split"] == "test"]), "wrong_turns": wrong_turns(runs)}


def main() -> None:
    out = claims()
    (ROOT / "results" / "claims.json").write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
