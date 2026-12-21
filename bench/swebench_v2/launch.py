"""Start a phase of the lift run on Modal and return at once (the deployed `orchestrate` does the work).

    modal deploy bench/swebench_v2/modal_app.py
    python bench/swebench_v2/launch.py selftest      (waits; no model calls)
    python bench/swebench_v2/launch.py smoke         (first smoke test, 2 arms, 40 turns; kept for the record)
    python bench/swebench_v2/launch.py smoke2        Nemotron, 5 smoke tasks x {base, snag, nudge} x seed 1,
                                                     plus GLM 5.3 Flash x base x the same 5 tasks
    python bench/swebench_v2/launch.py snagcheck     Nemotron, snag arm only, 5 smoke tasks, seed 1 (cd-prefix fix check)
    python bench/swebench_v2/launch.py calib         Nemotron, base arm only, all 50 tasks, seed 0, + gold check;
                                                     excluded from the final analysis
    python bench/swebench_v2/launch.py full          Nemotron, 50 tasks x {base, snag, nudge} x seeds 1-4, + gold check

The order of arms rotates per (task, seed) so no arm always starts first.
"""
import json
import sys
from pathlib import Path

import modal

HERE = Path(__file__).resolve().parent
APP = "snag-lift-v2"


ARMS = ("base", "snag", "nudge")


def jobs_for(tasks, seeds, models, arms=ARMS):
    out = []
    for model in models:
        for s in seeds:
            for i, t in enumerate(tasks):
                k = (s + i) % len(arms)
                out += [[t, a, s, model] for a in arms[k:] + arms[:k]]
    return out


def main() -> None:
    phase = sys.argv[1]
    spec = json.loads((HERE / "tasks.json").read_text(encoding="utf-8"))
    if phase == "selftest":
        print(json.dumps(modal.Function.from_name(APP, "selftest").remote(spec["smoke"][0]), indent=1))
        return
    if phase == "smoke2":
        tasks, gold = spec["smoke"], []          # reference patches of these 5 already passed in "smoke"
        jobs = jobs_for(tasks, [1], ["nemotron"]) + jobs_for(tasks, [1], ["glm"], arms=("base",))
    elif phase == "snagcheck":                     # snag arm only, after the cd-prefix fix; same seed as smoke2
        gold, jobs = [], [[t, "snag", 1, "nemotron"] for t in spec["smoke"]]
    elif phase == "calib":                         # difficulty check: base arm, seed 0 (never used in the main run)
        gold = spec["tasks"]
        jobs = [[t, "base", 0, "nemotron"] for t in spec["tasks"]]
    elif phase == "full":                          # final list; its reference patches all passed already
        tasks, gold = spec["final"], []
        jobs = jobs_for(tasks, [1, 2, 3, 4], ["nemotron"])
    else:
        raise SystemExit(f"unknown phase {phase}")
    call = modal.Function.from_name(APP, "orchestrate").spawn(phase, jobs, gold)
    print(f"spawned orchestrate({phase}): {len(jobs)} runs, {len(gold)} gold checks; call id {call.object_id}")


if __name__ == "__main__":
    main()
