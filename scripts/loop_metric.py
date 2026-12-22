"""Do agents get out of a loop? Of the runs that hit the same error 3 times with steps left, how many hit it again.

    python scripts/loop_metric.py                          the training runs in data/paths.parquet
    python scripts/loop_metric.py 'results/lift_*/*/trajectories/*.json'    benchmark runs, per model and arm

This is the number a loop warning should lower. It needs fewer runs to read than solve rate, but only runs
that reach a loop count, and an arm that avoids loops altogether changes who is in the denominator, so
`reached` is reported next to it.
"""
from __future__ import annotations

import glob
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))


def loop(steps) -> tuple[bool, int] | None:
    """(hit it again, how many more times) after the third time, or None if there was no loop with steps left."""
    n: dict = {}
    for i, s in enumerate(steps):
        if s.error and s.error_sig:
            n[s.error_sig] = n.get(s.error_sig, 0) + 1
            if n[s.error_sig] == 3:
                rest = steps[i + 1:]
                more = sum(1 for x in rest if x.error_sig == s.error_sig)
                return (more > 0, more) if rest else None
    return None


def summary(runs) -> dict:
    got = [x for x in map(loop, runs) if x]
    k = len(got)
    return {"runs": len(runs), "reached": k, "hit_again": sum(a for a, _ in got),
            "hit_again_rate": round(sum(a for a, _ in got) / k, 4) if k else None,
            "mean_more_times": round(sum(m for _, m in got) / k, 2) if k else None}


def main() -> int:
    groups: dict[str, list] = {}
    if len(sys.argv) > 1:
        from checkagent.adapters.swe_agent import steps_from_obj
        for f in sorted(glob.glob(sys.argv[1])):
            d = json.loads(Path(f).read_text(encoding="utf-8"))
            groups.setdefault(f"{d.get('model')}/{d.get('arm')}", []).append(steps_from_obj(d["traj"]))
    else:
        from checkagent.rules import load_runs
        groups["train"] = [r["step_objs"] for r in load_runs() if r["split"] == "train"]
    print(json.dumps({k: summary(v) for k, v in groups.items()}, indent=1))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
