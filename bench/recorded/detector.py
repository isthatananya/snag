"""Could any light built on the shape of a run work? Learn one from the other 41 setups and see.

    python bench/recorded/detector.py <dataset folder>

Shape means what Snag's steps hold: how much was read, edited, tested, repeated and failed, and when.
The model only ever compares a failed run with a solved run of the same setup and task, and is tested on
tasks it has not seen. 0.5 is a coin flip: it ranks the failed run above the solved one half the time.
Claude Code, Codex, Cursor and Junie runs are not used.
"""
from __future__ import annotations

import json
import math
import re
import sys
from collections import Counter, defaultdict
from itertools import product
from multiprocessing import Pool
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parents[2]), str(Path(__file__).resolve().parent)]

import numpy as np  # noqa: E402

import logs  # noqa: E402
from checkagent.adapters.claude_code import parse_events  # noqa: E402

AGENTS = ("swelike", "swelike-py")
AT = (10, 20, 30, 50, 80)
ACTIONS = ("view", "search", "edit", "edit_test", "create", "run_tests", "run_repro", "other")
WRITES, CHECKS = ("edit", "edit_test", "create"), ("run_tests", "run_repro")

# These agents have one shell tool with a few commands of its own, often after "cd /repo &&" or a comment.
LEAD = re.compile(r"^(?:\s*(?:#[^\n]*\n|cd\s+[^\n;&]+(?:&&|;|\n)))+\s*")
TOOLS = {"edit": "Edit", "replace": "Edit", "create": "Write", "open": "Read", "goto": "Read", "scroll_down": "Read", "scroll_up": "Read"}
FILE = re.compile(r"(?:--file(?:name)?\s+)?(/?[\w.@+-]+(?:/[\w.@+-]+)*\.\w+)")


def as_claude(run: dict, events: list[dict]):
    """The run as Claude Code events, so Snag's own adapter reads it."""
    base, current = {"sessionId": "s", "cwd": "/" + run["repo"].rsplit("/", 1)[-1]}, ""
    results = {e["tool_call_id"]: e for e in events if e["type"] == "tool_result" and e.get("tool_call_id")}
    for n, call in enumerate(events):
        if call["type"] != "tool_call":
            continue
        inp = call["input"] or {}
        command = str(inp.get("command") or "")
        core = LEAD.sub("", command)
        word = call["tool"] if call["tool"] in TOOLS else (core.split() or [""])[0]
        if "submit" in (word, call["tool"]):
            continue
        if word in TOOLS:
            named = FILE.search(str(inp.get("file") or inp.get("FILE") or inp.get("filename") or core.split("<<")[0].removeprefix(word)))
            current = named[1] if named else current        # "edit 3:4" is about the open file
            use = {"name": TOOLS[word], "input": {"file_path": current}}
        else:
            use = {"name": "Bash", "input": {"command": command}}
        yield {**base, "type": "assistant", "message": {"content": [{"type": "tool_use", "id": str(n), **use}]}}
        res = results.get(call.get("tool_call_id"))
        if res:
            yield {**base, "type": "user", "message": {"content": [{"type": "tool_result", "tool_use_id": str(n), "content": res.get("content") or "",
                                                                     "is_error": res.get("status") == "error"}]}}


def shape(steps) -> list[float]:
    n, last = len(steps), steps[-10:]
    did = Counter(s.action for s in steps)
    edits = [i for i, s in enumerate(steps) if s.action in WRITES and not s.error]
    checks = [i for i, s in enumerate(steps) if s.action in CHECKS]
    files = Counter(steps[i].target for i in edits)
    errors = Counter(s.error_sig for s in steps if s.error_sig)
    again, seen = [], set()
    for s in steps:
        key = s.command or s.action + s.target
        again.append(key in seen)
        seen.add(key)
    first = next((i for i in edits if steps[i].action == "edit"), n)
    failing = 0
    for i in reversed(checks):
        if not steps[i].error:
            break
        failing += 1
    return [math.log(max(n, 1)), *[did[a] / max(n, 1) for a in ACTIONS], sum(s.error for s in steps) / max(n, 1), sum(s.error for s in last),
            len(edits), len(files), max(files.values(), default=0), n - 1 - edits[-1] if edits else n, first == n, first,
            len(checks), n - 1 - checks[-1] if checks else n, failing, sum(i > edits[-1] for i in checks) if edits else 0,
            sum(s.error for s in steps if s.action in WRITES), sum(again) / max(n, 1), sum(again[-10:]),
            max(errors.values(), default=0), len(errors), len({s.target for s in steps if s.action == "view"}),
            sum(s.action in ("view", "search") for s in last), sum(s.action in WRITES for s in last)]


def final_patch(patch: str, ask: str) -> list[float]:
    files = re.findall(r"^diff --git a/(\S+)", patch, re.M)
    source = [f for f in files if not re.search(r"test|spec|snap", f)]
    return [len(files), len(source), math.log1p(len(re.findall(r"^\+(?!\+\+)", patch, re.M))), math.log1p(len(re.findall(r"^-(?!--)", patch, re.M))),
            sum(f.rsplit("/", 1)[-1] in ask for f in source), patch.count("@@ ")]


def read(job) -> list[dict]:
    import pyarrow.parquet as pq
    file, runs = job
    t, out = pq.read_table(file, columns=["trajectory", "model_patch"]), []
    for r in runs:
        events = json.loads(t["trajectory"][r["row"]].as_py())["events"]
        steps = parse_events(as_claude(r, events), end_with_submit=False)[0]
        what = {f"shape of the run at step {k}": shape(steps[:k]) for k in AT if len(steps) >= k}
        what["shape of the whole run"] = shape(steps)
        what["the final patch"] = final_patch(t["model_patch"][r["row"]].as_py() or "", logs.request(events))
        out.append({"pair": (r["subset"], r["agent_config_id"], r["instance_id"]), "solved": bool(r["resolved"]), "what": what})
    return out


def ranks(runs: list[dict], what: str, clue: float = 0) -> dict:
    """How often the failed run of a pair ranks above the solved one, on tasks the model has not seen.
    `clue` plants a weak hint, to show that a real signal would be found."""
    from sklearn.linear_model import LogisticRegression
    rng, pairs = np.random.default_rng(7), defaultdict(lambda: ([], []))
    for r in runs:
        if what in r["what"]:
            hint = [clue * (not r["solved"]) + rng.normal()] if clue else []
            pairs[r["pair"]][r["solved"]].append(np.array(r["what"][what] + hint, dtype=float))
    pairs = {k: v for k, v in pairs.items() if v[0] and v[1]}
    spread = np.std([x for f, s in pairs.values() for x in f + s], axis=0) + 1e-9
    tasks = sorted({k[2] for k in pairs})
    fold, won = dict(zip(tasks, rng.integers(0, 5, len(tasks)), strict=True)), defaultdict(list)
    for q in range(5):
        diffs = [((a - b) / spread, 1 / len(f) / len(s)) for k, (f, s) in pairs.items() if fold[k[2]] != q for a, b in product(f, s)]
        x, w = np.array([d for d, _ in diffs]), np.array([w for _, w in diffs])
        model = LogisticRegression(alpha=100, fit_intercept=False).fit(np.r_[x, -x], np.r_[np.ones(len(x)), np.zeros(len(x))], sample_weight=np.r_[w, w])
        for k, (f, s) in pairs.items():
            if fold[k[2]] == q:
                d = [float((a - b) / spread @ model.coef_[0]) for a, b in product(f, s)]
                won[k[2]].append(np.mean([(v > 0) + 0.5 * (v == 0) for v in d]))
    per = np.array([(sum(v), len(v)) for v in won.values()])
    draws = rng.integers(0, len(per), (10000, len(per)))
    lo, hi = np.percentile(per[draws, 0].sum(1) / per[draws, 1].sum(1), [0.5, 99.5])
    return {"what": what, "right": round(float(per[:, 0].sum() / per[:, 1].sum()), 3), "ci99": [round(float(lo), 3), round(float(hi), 3)], "pairs": len(pairs)}


def main(argv: list[str]) -> int:
    import pyarrow.parquet as pq
    if not argv:
        raise SystemExit(__doc__)
    rows = [dict(r, subset=f.parent.name, file=f, row=i) for f in sorted(Path(argv[0]).glob("data/*/*.parquet"))
            for i, r in enumerate(pq.read_table(f, columns=logs.LABELS).to_pylist())]
    jobs = defaultdict(list)
    for r in logs.mixed([r for r in rows if r["scaffold"] in AGENTS]):
        jobs[r["file"]].append(r)
    with Pool() as pool:
        runs = [x for got in pool.imap(read, jobs.items()) for x in got]
    planted = ranks(runs, "shape of the run at step 30", clue=0.5)
    assert planted["ci99"][0] > 0.55, planted
    out = [ranks(runs, w) for w in [*[f"shape of the run at step {k}" for k in AT], "shape of the whole run", "the final patch"]]
    print(f"{len(runs)} runs. With a weak clue planted at step 30: {planted['right']:.3f}\n\n| the model sees | failed run ranked first (99% range) | pairs |\n|---|---|---|")
    for r in out:
        print(f"| {r['what']} | {r['right']:.3f} ({r['ci99'][0]:.3f} to {r['ci99'][1]:.3f}) | {r['pairs']} |")
    if "--json" in argv:
        Path(argv[argv.index("--json") + 1]).write_text(json.dumps({"runs": len(runs), "planted": planted, "results": out}, indent=1) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
