"""Summarize a phase downloaded from the Modal volume.

    python bench/swebench_v2/summarize.py results/lift_swebench_v2/smoke

Writes summary.json next to runs.jsonl: solve rate per (model, arm) with a 95% Wilson interval; for each model the
paired difference snag - base by (task, seed) with a 95% cluster bootstrap over tasks (10,000 resamples, seed 0) and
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
            "mean_snag_calls": round(sum(r["snag_calls"] for r in rs) / len(rs), 2),
            "stops": dict(sorted(defaultdict(int, {s: sum(r["stop"].split(":")[0] == s for r in rs)
                                                   for s in {r["stop"].split(":")[0] for r in rs}}).items())),
            "empty_patches": sum(not r["model_patch"].strip() for r in rs),
            "mean_prompt_tokens": round(sum(r["prompt_tokens"] for r in rs) / len(rs)),
            "mean_completion_tokens": round(sum(r["completion_tokens"] for r in rs) / len(rs)),
            "fireworks_usd": round(sum(r["fireworks_usd"] for r in rs), 3),
            "usd_total_est": round(sum(r["usd_total_est"] for r in rs), 3)}
    for m in sorted({r["model"] for r in runs}):
        by = defaultdict(dict)
        for r in runs:
            if r["model"] == m:
                by[(r["task"], r["seed"])][r["arm"]] = r
        pairs = [(v["snag"], v["base"]) for v in by.values() if "snag" in v and "base" in v]
        if not pairs:
            continue
        tasks = sorted({s["task"] for s, _ in pairs})
        per = {t: [(int(s["resolved"]), int(b["resolved"])) for s, b in pairs if s["task"] == t] for t in tasks}
        diff = sum(s - b for v in per.values() for s, b in v) / len(pairs)
        rng = random.Random(0)
        boots = []
        for _ in range(10000):
            xs = [p for _ in tasks for p in per[rng.choice(tasks)]]
            boots.append(sum(s - b for s, b in xs) / len(xs))
        boots.sort()
        helped = [(s["task"], s["seed"]) for s, b in pairs if s["resolved"] and not b["resolved"]]
        hurt = [(s["task"], s["seed"]) for s, b in pairs if b["resolved"] and not s["resolved"]]
        out["paired"][m] = {
            "pairs": len(pairs), "tasks": len(tasks), "snag_minus_base": round(diff, 3),
            "cluster_bootstrap95": [round(boots[249], 3), round(boots[9749], 3)],
            "snag_only_solved": helped, "base_only_solved": hurt,
            "mcnemar_exact_p": round(mcnemar_p(len(helped), len(hurt)), 4),
            "both_solved": sum(s["resolved"] and b["resolved"] for s, b in pairs),
            "neither_solved": sum(not s["resolved"] and not b["resolved"] for s, b in pairs)}
    out["spend_usd_est"] = round(sum(r["usd_total_est"] for r in runs), 3)
    (d / "summary.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
    return out


if __name__ == "__main__":
    print(json.dumps(main(Path(sys.argv[1])), indent=1))
