"""Can a model tell a failing run by reading what it changed? The light would come on as the agent says it is done.

    python bench/recorded/reader.py <dataset> <folder for answers> --pairs 20 --set pilot
    python bench/recorded/reader.py <dataset> <folder for answers> --pairs 100 --set test

A pair is a solved and a failed run of one task by one setup, one pair per task, picked at random. The reader gets the
request and the final change of one run, never both runs, never the result. It is Codex in an empty folder, told to run
nothing; an answer that used a tool is dropped and counted.

`pilot` is for writing the prompt and picking the threshold. It uses other setups, on tasks that are not in `test`.
`test` is the Claude Code and Codex runs. Cursor and Junie stay unread.

Pass marks, written down on 2 January 2027 before any run was read. On `test`, with the prompt and threshold fixed:
  1. it warns in at least 10 points more failed runs than solved runs, with the 99% range above 0
  2. it warns in at most 15% of solved runs
  3. it scores higher than a light that warns on the largest changes, set to warn in as many runs
"How early" is not a mark here: the agent is still there to act on it, but the light can't come on sooner.
"""
from __future__ import annotations

import argparse
import json
import random
import subprocess
import sys
import tempfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parents[2]), str(Path(__file__).resolve().parent)]

import numpy as np  # noqa: E402

import logs  # noqa: E402

MODEL, EFFORT, MOST = "gpt-6.3-astra", "medium", 40000
SETS = {"pilot": ("swelike", "swelike-py"), "test": ("claude-code", "codex")}
PROMPT = """A coding agent was given the request below and says it is done. Its whole change is below that.
Judge only whether the change does what was asked. Hidden tests, written for the request, will decide.

Work out what the request needs, including cases it names only in passing. Then follow the changed code for each of them.
Do not run commands, open files or search the web: everything you get is here, and the rest of the code is as the change implies.
Many changes are right, and many that look tidy are wrong. Not having tests is not a problem by itself.

Answer with:
- fails: how likely it is that the hidden tests fail, 0 to 100
- problem: the most serious thing the change gets wrong or leaves out, in one sentence that names the code. Empty if you found none
- check: one command or input that would show the problem. Empty if you found none

<request>
{ask}
</request>

<change>
{patch}
</change>
"""
SCHEMA = {"type": "object", "additionalProperties": False, "required": ["fails", "problem", "check"],
          "properties": {"fails": {"type": "integer"}, "problem": {"type": "string"}, "check": {"type": "string"}}}


def pick(src: Path, which: str, pairs: int, seed: int = 7, only: set | None = None) -> list[dict]:
    """One solved and one failed run for each of `pairs` tasks."""
    import pyarrow.parquet as pq
    rows = [dict(r, subset=f.parent.name, file=f, row=i) for f in sorted(src.glob("data/*/*.parquet"))
            for i, r in enumerate(pq.read_table(f, columns=logs.LABELS).to_pylist())]
    kept = {k: logs.mixed([r for r in rows if r["scaffold"] in v]) for k, v in SETS.items()}
    tested, rng, by_task = {r["instance_id"] for r in kept["test"]}, random.Random(seed), defaultdict(lambda: defaultdict(list))
    for r in kept[which]:
        if (which == "test" or r["instance_id"] not in tested) and (only is None or r["instance_id"] in only):
            by_task[r["instance_id"]][r["subset"], r["agent_config_id"]].append(r)
    out = []
    for task in rng.sample(sorted(by_task), min(pairs, len(by_task))):
        runs = by_task[task][rng.choice(sorted(by_task[task]))]
        out += [rng.choice([r for r in runs if bool(r["resolved"]) == ok]) for ok in (True, False)]
    for r in out:
        t = pq.read_table(r["file"], columns=["trajectory", "model_patch"])
        r["ask"] = logs.request(json.loads(t["trajectory"][r["row"]].as_py())["events"])
        r["patch"] = t["model_patch"][r["row"]].as_py() or ""
    rng.shuffle(out)
    return out


def ask_codex(prompt: str) -> dict:
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "schema.json").write_text(json.dumps(SCHEMA))
        (Path(d) / "empty").mkdir()
        r = subprocess.run(["codex", "exec", "--skip-git-repo-check", "--ignore-user-config", "--ephemeral", "-s", "read-only", "-C", f"{d}/empty", "-m", MODEL,
                            "-c", f'model_reasoning_effort="{EFFORT}"', "-c", 'web_search="disabled"', "--output-schema", f"{d}/schema.json", "--json", "-"],
                           input=prompt, capture_output=True, text=True, timeout=600)
    events = [json.loads(x) for x in r.stdout.splitlines() if x.startswith("{")]
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    said = [i["text"] for i in items if i["type"] == "agent_message"]
    if not said:
        raise RuntimeError((r.stdout + r.stderr)[-600:])
    return {**json.loads(said[-1]), "tools": sum(i["type"] not in ("agent_message", "reasoning") for i in items),
            "usage": next((e["usage"] for e in events if e["type"] == "turn.completed"), {})}


def read(run: dict, out: Path) -> dict:
    """The saved answer, or a new one. A finished read is never paid for twice."""
    path = out / (run["trajectory_id"].replace("/", "_") + ".json")
    if not path.exists():
        cut = run["patch"][:MOST] + ("\n(the rest is cut)" if len(run["patch"]) > MOST else "")
        got = ask_codex(PROMPT.format(ask=run["ask"], patch=cut or "(no change)")) if cut else {"fails": 100, "problem": "nothing was changed", "check": "", "tools": 0, "usage": {}}
        path.write_text(json.dumps({**got, "task": run["instance_id"], "solved": bool(run["resolved"]), "size": len(run["patch"])}))
    return json.loads(path.read_text())


def gap(runs: list[dict], warned) -> tuple[float, list[float], list[float]]:
    """(points, 99% range, the difference in each pair)"""
    tasks = defaultdict(dict)
    for r, w in zip(runs, warned, strict=True):
        tasks[r["task"]][r["solved"]] = bool(w)
    d = np.array([100 * (t[False] - t[True]) for t in tasks.values() if len(t) == 2], dtype=float)
    lo, hi = np.percentile(d[np.random.default_rng(7).integers(0, len(d), (10000, len(d)))].mean(1), [0.5, 99.5])
    return float(d.mean()), [float(lo), float(hi)], d.tolist()


def card(runs: list[dict], threshold: int) -> dict:
    warned = [r["fails"] >= threshold for r in runs]
    points, ci, d = gap(runs, warned)
    largest = sorted(range(len(runs)), key=lambda i: -runs[i]["size"])[:sum(warned)]
    size = gap(runs, [i in largest for i in range(len(runs))])[0]
    failed, solved = ([w for r, w in zip(runs, warned, strict=True) if r["solved"] == ok] for ok in (False, True))
    marks = {"gap": points >= 10 and ci[0] > 0, "quiet": sum(solved) <= 0.15 * len(solved), "beats_size": points > size}
    return {"threshold": threshold, "pairs": len(d), "points": round(points, 1), "ci99": [round(x, 1) for x in ci], "warned_failed": sum(failed),
            "warned_solved": sum(solved), "size_points": round(size, 1), "marks": marks, "passed": all(marks.values())}


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("dataset", type=Path)
    p.add_argument("answers", type=Path)
    p.add_argument("--set", choices=SETS, required=True)
    p.add_argument("--pairs", type=int, default=20)
    p.add_argument("--threshold", type=int)
    a = p.parse_args()
    out = a.answers / a.set
    out.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(6) as pool:
        runs = list(pool.map(lambda r: read(r, out), pick(a.dataset, a.set, a.pairs)))
    used = {r["task"] for r in runs if r["tools"]}
    runs = [r for r in runs if r["task"] not in used]
    pairs = defaultdict(dict)
    for r in runs:
        pairs[r["task"]][r["solved"]] = r["fails"]
    right = np.mean([(t[False] > t[True]) + 0.5 * (t[False] == t[True]) for t in pairs.values()])
    print(f"{len(pairs)} pairs, {len(used)} dropped for using a tool. Failed run ranked first: {right:.2f}")
    for t in [a.threshold] if a.threshold else range(20, 100, 10):
        print(json.dumps(card(runs, t)))
    print("tokens:", {k: sum(r["usage"].get(k, 0) for r in runs) for k in ("input_tokens", "cached_input_tokens", "output_tokens")})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
