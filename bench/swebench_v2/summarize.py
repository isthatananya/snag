"""Summarize a phase downloaded from the Modal volume.

    python bench/swebench_v2/summarize.py results/lift_swebench_v2/smoke

Writes summary.json next to runs.jsonl: solve rate per (model, arm) with a 95% Wilson interval; for each model the
paired differences (snag - base, nudge - base, snag - nudge) by (task, seed) with a 95% cluster bootstrap over tasks (10,000 resamples, seed 0) and
an exact McNemar test on discordant pairs; tasks where Snag changed the outcome; spend; and how runs ended.
Tasks whose reference patch did not pass our grader are excluded (listed).
"""
import json
import math
import random
import sys
from collections import defaultdict
from pathlib import Path


def wilson(k: int, n: int, z: float = 1.96) -> list:
    if n == 0:
        return [None, None]
    p = k / n
    d = 1 + z * z / n
    c = (p + z * z / (2 * n)) / d
    h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return [round(c - h, 3), round(c + h, 3)]


def mcnemar_p(b: int, c: int) -> float:
    n = b + c
    if n == 0:
        return 1.0
    k = min(b, c)
    return min(1.0, 2 * sum(math.comb(n, i) for i in range(k + 1)) / 2 ** n)


def paired(pairs: list, a: str, b: str) -> dict:
    tasks = sorted({x["task"] for x, _ in pairs})
    per = {t: [(int(x["resolved"]), int(y["resolved"])) for x, y in pairs if x["task"] == t] for t in tasks}
    diff = sum(x - y for v in per.values() for x, y in v) / len(pairs)
    rng = random.Random(0)
    boots = []
    for _ in range(10000):
        xs = [p for _ in tasks for p in per[rng.choice(tasks)]]
        boots.append(sum(x - y for x, y in xs) / len(xs))
    boots.sort()
    only_a = [(x["task"], x["seed"]) for x, y in pairs if x["resolved"] and not y["resolved"]]
    only_b = [(x["task"], x["seed"]) for x, y in pairs if y["resolved"] and not x["resolved"]]
    return {"pairs": len(pairs), "tasks": len(tasks), "diff": round(diff, 3),
            "cluster_bootstrap95": [round(boots[249], 3), round(boots[9749], 3)],
            f"{a}_only_solved": only_a, f"{b}_only_solved": only_b,
            "mcnemar_exact_p": round(mcnemar_p(len(only_a), len(only_b)), 4),
            "both_solved": sum(x["resolved"] and y["resolved"] for x, y in pairs),
            "neither_solved": sum(not x["resolved"] and not y["resolved"] for x, y in pairs)}


def list_usd(r: dict) -> float:
    """Fireworks (exact) + Modal at list price (the cap estimate divided by the safety factor it used)."""
    f = r.get("modal_factor", 6.5)       # runs before the factor was recorded used 6.5
    return r["fireworks_usd"] + (r["modal_usd_est"] + r["grade"]["modal_usd_est"]) / f


def main(d: Path) -> dict:
    runs = [json.loads(l) for l in (d / "runs.jsonl").read_text(encoding="utf-8").splitlines() if l.strip()]
    gold = {}
    if (d / "gold.jsonl").exists():
        for l in (d / "gold.jsonl").read_text(encoding="utf-8").splitlines():
            g = json.loads(l)
            gold[g["task"]] = g["resolved"]
    bad = sorted(t for t, ok in gold.items() if not ok)
    runs = [r for r in runs if r["task"] not in bad]
    out = {"runs": len(runs), "excluded_gold_failed": bad, "by_model_arm": {}, "paired": {}}
    for (m, a) in sorted({(r["model"], r["arm"]) for r in runs}):
        rs = [r for r in runs if r["model"] == m and r["arm"] == a]
        k = sum(r["resolved"] for r in rs)
        out["by_model_arm"][f"{m}/{a}"] = {
            "runs": len(rs), "resolved": k, "rate": round(k / len(rs), 3), "wilson95": wilson(k, len(rs)),
            "mean_turns": round(sum(r["turns"] for r in rs) / len(rs), 1),
            "mean_own_turns": round(sum(r.get("own_turns", r["turns"]) for r in rs) / len(rs), 1),
            "mean_harness_turns": round(sum(r.get("harness_turns", 0) for r in rs) / len(rs), 1),
            "mean_model_snag_calls": round(sum(r["snag_calls"] for r in rs) / len(rs), 2),
            "mean_checks_error": round(sum(r.get("checks_error", 0) for r in rs) / len(rs), 2),
            "checks_submit": sum(r.get("checks_submit", 0) for r in rs),
            "submitted_after_hold": sum(r.get("checks_submit", 0) > 0 and r["stop"] == "submit" for r in rs),
            "stops": dict(sorted(defaultdict(int, {s: sum(r["stop"].split(":")[0] == s for r in rs)
                                                   for s in {r["stop"].split(":")[0] for r in rs}}).items())),
            "empty_patches": sum(not r["model_patch"].strip() for r in rs),
            "mean_prompt_tokens": round(sum(r["prompt_tokens"] for r in rs) / len(rs)),
            "mean_completion_tokens": round(sum(r["completion_tokens"] for r in rs) / len(rs)),
            "fireworks_usd": round(sum(r["fireworks_usd"] for r in rs), 3),
            # secondary: all turns / all spend of the arm divided by tasks it solved (None if it solved none)
            "turns_per_solved": round(sum(r["turns"] for r in rs) / k, 1) if k else None,
            "own_turns_per_solved": round(sum(r.get("own_turns", r["turns"]) for r in rs) / k, 1) if k else None,
            "usd_list": round(sum(list_usd(r) for r in rs), 3),
            "usd_list_per_solved": round(sum(list_usd(r) for r in rs) / k, 4) if k else None,
            "usd_total_est": round(sum(r["usd_total_est"] for r in rs), 3)}
    for m in sorted({r["model"] for r in runs}):
        by = defaultdict(dict)
        for r in runs:
            if r["model"] == m:
                by[(r["task"], r["seed"])][r["arm"]] = r
        for a, b in (("snag", "base"), ("nudge", "base"), ("snag", "nudge")):
            pairs = [(v[a], v[b]) for v in by.values() if a in v and b in v]
            if pairs:
                out["paired"][f"{m}: {a} - {b}"] = paired(pairs, a, b)
    out["spend_usd_est"] = round(sum(r["usd_total_est"] for r in runs), 3)
    (d / "summary.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
    return out


if __name__ == "__main__":
    print(json.dumps(main(Path(sys.argv[1])), indent=1))
