"""Start a phase of the lift run on Modal and return at once (the deployed `orchestrate` does the work).

    modal deploy bench/swebench_v2/modal_app.py
    python bench/swebench_v2/launch.py selftest      (waits; no model calls)
    python bench/swebench_v2/launch.py smoke         Nemotron, 5 smoke tasks x {base, snag} x seed 1, + gold check
    python bench/swebench_v2/launch.py full          Nemotron, 50 tasks x {base, snag} x seeds 1-3, + gold check

Arms alternate per (task, seed) so neither arm always starts first.
"""
import json
import sys
from pathlib import Path

import modal

HERE = Path(__file__).resolve().parent
APP = "snag-lift-v2"


def jobs_for(tasks, seeds, models, arms=("base", "snag")):
    out = []
    for model in models:
        for s in seeds:
            for i, t in enumerate(tasks):
                order = arms if (s + i) % 2 else tuple(reversed(arms))
                out += [[t, a, s, model] for a in order]
    return out


def main() -> None:
    phase = sys.argv[1]
    spec = json.loads((HERE / "tasks.json").read_text(encoding="utf-8"))
    if phase == "selftest":
        print(json.dumps(modal.Function.from_name(APP, "selftest").remote(spec["smoke"][0]), indent=1))
        return
    if phase == "smoke":
        tasks, seeds = spec["smoke"], [1]
    elif phase == "full":
        tasks, seeds = spec["tasks"], [1, 2, 3]
    else:
        raise SystemExit(f"unknown phase {phase}")
    jobs = jobs_for(tasks, seeds, ["nemotron"])
    call = modal.Function.from_name(APP, "orchestrate").spawn(phase, jobs, tasks)
    print(f"spawned orchestrate({phase}): {len(jobs)} runs, {len(tasks)} gold checks; call id {call.object_id}")


if __name__ == "__main__":
    main()
