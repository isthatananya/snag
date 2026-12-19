"""Token overhead of Snag on bench v2, before and after the compact answers.

    python bench/v2/token_overhead.py        -> results/token_overhead.json

before: results/lift_v2_runs.jsonl          (full JSON answers, skill also called before the first edit)
after:  results/lift_v2_compact_runs.jsonl  (first try: 3-line answers still JSON-wrapped)
        results/lift_v2_compact2_runs.jsonl (3 arms: without, with = MCP and skill, hook = PostToolUse hook)

Overhead = mean input tokens with Snag / mean without - 1, over (task, seed) pairs that have both arms.
Input tokens = input + cache read + cache creation, as Claude Code reports them. 95% CI: cluster bootstrap over tasks.
"""
from __future__ import annotations

import json
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RES = ROOT / "results"
TARGET = 0.15


def load(name):
    return [json.loads(l) for l in (RES / name).read_text(encoding="utf-8").splitlines() if l.strip()]


def arm_has_hook(pairs):
    return any("hook_calls" in w for w, _ in pairs)


def arm_stats(runs, arm="with", boot=4000, seed=0):
    by = {}
    for r in runs:
        by.setdefault((r["task"], r["seed"]), {})[r["condition"]] = r
    pairs = [(v[arm], v["without"]) for v in by.values() if arm in v and "without" in v]
    tasks = sorted({w["task"] for w, _ in pairs})
    per = {t: [(w, o) for w, o in pairs if w["task"] == t] for t in tasks}

    def ratio(sel, key):
        num = sum(w[key] for p in sel for w, _ in p)
        den = sum(o[key] for p in sel for _, o in p)
        return num / den - 1

    def ci(key):
        rng = random.Random(seed)
        bs = sorted(ratio([per[rng.choice(tasks)] for _ in tasks], key) for _ in range(boot))
        return [round(100 * bs[int(0.025 * boot)], 1), round(100 * bs[int(0.975 * boot) - 1], 1)]

    mean = lambda xs: round(sum(xs) / len(xs), 1)  # noqa: E731
    return {
        "pairs": len(pairs), "tasks": len(tasks),
        "input_tokens_without": mean([o["input_tokens"] for _, o in pairs]),
        "input_tokens_with": mean([w["input_tokens"] for w, _ in pairs]),
        "input_overhead_pct": round(100 * ratio([p for p in per.values()], "input_tokens"), 1),
        "input_overhead_pct_ci95": ci("input_tokens"),
        "output_overhead_pct": round(100 * ratio([p for p in per.values()], "output_tokens"), 1),
        "cost_overhead_pct": round(100 * ratio([p for p in per.values()], "cost_usd"), 1),
        "turns_without": mean([o["turns"] for _, o in pairs if o.get("turns") is not None]),
        "turns_with": mean([w["turns"] for w, _ in pairs if w.get("turns") is not None]),
        "checks_per_run": mean([w["checks"] for w, _ in pairs]),
        **({"hook_calls_total": sum(w.get("hook_calls", 0) for w, _ in pairs),
            "hook_calls_not_green": sum(sum(l != "green" for l in w.get("hook_lights", [])) for w, _ in pairs),
            "runs_with_a_not_green_hook_call": sum(any(l != "green" for l in w.get("hook_lights", [])) for w, _ in pairs),
            "hook_note": "the hook speaks only when the light is not green or a proven rule fires, once per new state, so "
                         "it spoke at most hook_calls_not_green times; stream-json does not echo hook context, so the "
                         "exact count of messages is not recorded"} if arm_has_hook(pairs) else {}),
        "resolved_without": sum(o["resolved"] for _, o in pairs), "resolved_with": sum(w["resolved"] for w, _ in pairs),
        "cost_usd_total": round(sum(w["cost_usd"] + o["cost_usd"] for w, o in pairs), 2),
    }


def main():
    before = arm_stats(load("lift_v2_runs.jsonl"))
    first = arm_stats(load("lift_v2_compact_runs.jsonl"))
    final = load("lift_v2_compact2_runs.jsonl")
    after, hook = arm_stats(final, "with"), arm_stats(final, "hook")
    out = {
        "what": "Input-token overhead of Snag on bench v2, Claude Haiku via Claude Code headless, 15 tasks x 3 "
                "seeds, runs sequential, same prompt and max turns in every arm.",
        "definition": "mean input tokens with / without - 1 over (task, seed) pairs; input = input + cache read + cache "
                      "creation tokens; 95% CI = cluster bootstrap over tasks (4,000 resamples). Each arm is compared "
                      "with the 'without' runs of its own run file.",
        "target_pct": 100 * TARGET,
        "before": {"file": "results/lift_v2_runs.jsonl", "setup": "MCP server and skill; full JSON answers (CIs, "
                   "alternatives, rules, Cypher); skill: check before the first edit, after errors, before finishing",
                   **before},
        "after_mcp_first_try": {"file": "results/lift_v2_compact_runs.jsonl", "setup": "MCP server and skill; 3-line "
                                "answers (still wrapped in a JSON object by the str|dict return type); skill: check only "
                                "after a tool error and once before finishing", **first},
        "after_mcp": {"file": "results/lift_v2_compact2_runs.jsonl", "setup": "MCP server and skill; 3-line plain-text "
                      "answers; skill: check only after a tool error and once before finishing", **after},
        "after_hook": {"file": "results/lift_v2_compact2_runs.jsonl", "setup": "no MCP server, no skill: a PostToolUse "
                       "hook adds the 3-line answer only when the light is amber or red or a proven rule fires, once "
                       "per new state", **hook},
    }
    out["met_target"] = {"after_mcp": after["input_overhead_pct"] < 100 * TARGET,
                         "after_hook": hook["input_overhead_pct"] < 100 * TARGET}
    (RES / "token_overhead.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
    print(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
