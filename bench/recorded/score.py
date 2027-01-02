"""Score rules on recorded Claude Code and Codex runs: does the light come on in the runs that fail?

    python bench/recorded/score.py <folder written by logs.py> [--json out.json]

Each run is replayed step by step, and a rule is asked what the live hook would ask it, so it never
sees what comes next. A run counts as warned from the first step at which the hook would speak.

A pair is one agent setup on one task, with at least one solved and one failed run. The score is the share
of failed runs warned minus the share of solved runs warned, averaged over pairs, in points. The range is a
bootstrap over tasks, because several setups share a task.

Pass marks, written down on 2 January 2027 before any of the four rules was scored. A rule needs all four:
  1. score of 10 points or more, with the 99% range above 0 (99%, as four rules get four chances to be lucky)
  2. warns in at most 15% of solved runs
  3. in half or more of the failed runs it warns in, a quarter of the run is still to come
  4. scores higher than a timer: a light that comes on at a fixed step, set to warn in as many runs
"""
from __future__ import annotations

import json
import random
import sys
from collections import defaultdict
from itertools import groupby
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parents[2]), str(Path(__file__).resolve().parent)]

import numpy as np  # noqa: E402

from candidates import CANDIDATES  # noqa: E402
from checkagent.adapters import parse  # noqa: E402
from checkagent.adapters.base import Step  # noqa: E402
from checkagent.adapters.codex import read_file, to_steps  # noqa: E402
from checkagent.hook import STEPS  # noqa: E402
from checkagent.rules import load_rules  # noqa: E402

END = {"CA005": [Step("submit")]}       # it can only fire as the run ends, so no hook runs in time. Scored anyway, and fails "early"
POINTS, SOLVED_MAX, LEFT, BOOT, SEED = 10, 0.15, 0.25, 10000, 7


def first_warning(rule, steps) -> int | None:
    """Where the hook would first speak: the rule fires at the latest step and is due."""
    for i in rule.detect(steps):
        if not hasattr(rule, "describe"):
            return i
        now = rule.describe(steps[:i + 1])
        if now is not False and (not now or now["due"]):
            return i
    return None


def outputs(log: Path) -> list[tuple[str, str]]:
    """(the call as its steps quote it, its result), in order. Steps don't keep the result, and a candidate may need it."""
    if log.parent.name == "codex":
        records = [r for r in read_file(log) if r["type"] in ("start", "command", "patch", "image")]
        out, cwd = [], None
        for r in records:
            if r["type"] == "start":
                cwd = r["cwd"]
                continue
            out.append((to_steps([{"type": "start", "cwd": cwd}, r], end_with_submit=False)[0].raw, r.get("output") or ""))
        return out
    found: dict[str, list[str]] = {}
    with open(log, encoding="utf-8") as f:
        for b in (b for line in f for b in json.loads(line)["message"]["content"] if isinstance(b, dict)):
            if b["type"] == "tool_use" and b["name"] in STEPS:
                found[b["id"]] = [f"{b['name']} {json.dumps(b['input'], ensure_ascii=False)}"[:300], ""]
            elif b["type"] == "tool_result" and b["tool_use_id"] in found:
                found[b["tool_use_id"]][1] = b["content"]
    return [tuple(v) for v in found.values()]


def attach(steps: list, calls: list[tuple[str, str]]) -> None:
    """Give each step its call's result. One call can be two steps, an edit and then a test run."""
    groups = [[raw, [text for _, text in g]] for raw, g in groupby(calls, key=lambda c: c[0])]
    mine = [(raw, list(g)) for raw, g in groupby(steps, key=lambda s: s.raw)]
    assert [raw for raw, _ in groups] == [raw for raw, _ in mine]
    for (_, texts), (_, ss) in zip(groups, mine):
        for j, s in enumerate(ss):
            s.output = texts[j * len(texts) // len(ss)]


def load(folder: Path) -> list[dict]:
    runs = json.loads((folder / "index.json").read_text(encoding="utf-8"))
    for r in runs:
        r["path"] = folder / r["log"]
        r["steps"] = parse(r["path"])[:-1]          # the last one, submit, is not a call, so no hook runs there
        attach(r["steps"], outputs(r["path"]))
        r["pair"] = (r["subset"], r["setup"], r["task"])
    return runs


def gap(runs: list[dict], warned: list[bool]) -> tuple[float, list[tuple[float, int]]]:
    """(score in points, [(sum over its pairs, number of pairs)] for each task)"""
    seen = defaultdict(lambda: ([], []))
    for r, w in zip(runs, warned):
        seen[r["pair"]][r["solved"]].append(w)
    tasks = defaultdict(lambda: [0.0, 0])
    for (_, _, task), (failed, solved) in seen.items():
        tasks[task][0] += 100 * (sum(failed) / len(failed) - sum(solved) / len(solved))
        tasks[task][1] += 1
    per_task = [tuple(v) for v in tasks.values()]
    return sum(s for s, _ in per_task) / sum(n for _, n in per_task), per_task


def score(runs: list[dict], at: list[int | None]) -> dict:
    """`at`: the step each run was first warned at, or None."""
    warned = [a is not None for a in at]
    points, per_task = gap(runs, warned)
    a = np.array(per_task, dtype=float)
    draws = np.random.default_rng(SEED).integers(0, len(a), (BOOT, len(a)))
    lo, hi = np.percentile(a[draws, 0].sum(1) / a[draws, 1].sum(1), [0.5, 99.5])
    solved = [w for r, w in zip(runs, warned) if r["solved"]]
    failed = [w for r, w in zip(runs, warned) if not r["solved"]]
    left = [1 - (i + 1) / max(len(r["steps"]), 1) for r, i in zip(runs, at) if i is not None and not r["solved"]]
    lengths = [len(r["steps"]) for r in runs]
    step = min(range(max(lengths) + 1), key=lambda t: abs(sum(n > t for n in lengths) - sum(warned)))
    timer = gap(runs, [n > step for n in lengths])[0]
    marks = {"gap": bool(points >= POINTS and lo > 0), "quiet": sum(solved) / len(solved) <= SOLVED_MAX,
             "early": bool(left) and sum(x >= LEFT for x in left) >= len(left) / 2, "beats_timer": bool(points > timer)}
    return {"points": round(points, 1), "ci99": [round(float(lo), 1), round(float(hi), 1)], "warned_failed": sum(failed), "failed": len(failed),
            "warned_solved": sum(solved), "solved": len(solved), "median_left": round(float(np.median(left)), 2) if left else None,
            "timer_step": step, "timer_points": round(timer, 1), "marks": marks, "passed": all(marks.values())}


def checks(runs: list[dict]) -> None:
    """The scorer itself: a rule that knows the answer gets 100, and one that guesses gets about 0."""
    knows = score(runs, [None if r["solved"] else 0 for r in runs])
    assert knows["points"] == 100 and knows["passed"], knows
    rng = random.Random(SEED)
    for share in (0.1, 0.5):
        guess = [score(runs, [0 if rng.random() < share else None for _ in runs])["points"] for _ in range(20)]
        assert abs(sum(guess) / len(guess)) < 3, guess


def main(argv: list[str]) -> int:
    if not argv:
        raise SystemExit(__doc__)
    runs = load(Path(argv[0]))
    checks(runs)
    out = {}
    print(f"{len(runs)} runs, {len({r['pair'] for r in runs})} pairs, {len({r['task'] for r in runs})} tasks\n")
    print("| rule | score (99% range) | failed runs warned | solved runs warned | run left (median) | timer | result |\n|---|---|---|---|---|---|---|")
    for rule in [*load_rules(), *CANDIDATES]:
        for group in ("all", "claude-code", "codex"):
            rs = [r for r in runs if group in ("all", r["agent"])]
            s = out.setdefault(rule.ID, {"name": rule.NAME})[group] = score(rs, [first_warning(rule, r["steps"] + END.get(rule.ID, [])) for r in rs])
            if group == "all":
                missed = ", ".join(k for k, ok in s["marks"].items() if not ok)
                print(f"| {rule.ID} {rule.NAME} | {s['points']:+} ({s['ci99'][0]:+} to {s['ci99'][1]:+}) | {s['warned_failed']} of {s['failed']} "
                      f"| {s['warned_solved']} of {s['solved']} | {s['median_left']} | {s['timer_points']:+} | {'pass' if s['passed'] else 'fail: ' + missed} |")
    if "--json" in argv:
        Path(argv[argv.index("--json") + 1]).write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
