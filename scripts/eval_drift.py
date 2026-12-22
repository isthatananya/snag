"""How often does the drift check fire when it shouldn't, and when it should?

  false alarms   recorded SWE-bench Verified runs that solved their task, checked against their own issue
  swapped issue  the same runs checked against a different issue from the same repo, a stand-in for an
                 agent that worked on the wrong thing

The rules were developed on the 5 smoke tasks (--dev). Reported numbers use the other tasks only.
Edits made through shell scripts are read from the final patch. Writes results/drift.json.
"""
import argparse, glob, json, re, sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from checkagent.drift import Event, _bash, check_drift, norm  # noqa: E402

RES = ROOT / "results" / "lift_swebench_v2"


def events(d):
    out = []
    for t in d["log"]:
        for x in t.get("tools", []):
            a, obs = x.get("args") or {}, str(x.get("obs") or "").replace("/testbed/", "")
            if x["name"] == "bash":
                out.append(_bash(str(a.get("command", "")), obs, "/testbed"))
            elif x["name"] in ("edit", "create"):
                out.append(Event(x["name"], norm(a.get("path", ""), "/testbed"), "", obs))
    seen = {e.path for e in out if e.kind == "edit"}
    for block in re.split(r"(?m)^diff --git ", d.get("model_patch") or "")[1:]:
        p = re.match(r"a/(\S+)", block).group(1)
        if "new file mode" not in block and p not in seen:
            out.append(Event("edit", p))
    return out


def ci(by_task):
    k, n = (sum(x) for x in zip(*by_task.values()))
    if k == 0:                       # a bootstrap can't see past zero events: exact upper bound, one run per task
        return [0.0, round(1 - 0.025 ** (1 / len(by_task)), 3)]
    a = np.array(list(by_task.values()), float)
    b = np.random.default_rng(20261222).multinomial(len(a), np.full(len(a), 1 / len(a)), 5000)
    return [round(float(x), 3) for x in np.percentile((b @ a[:, 0]) / (b @ a[:, 1]), [2.5, 97.5])]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dev", action="store_true")
    ap.add_argument("-v", action="store_true")
    a = ap.parse_args()
    full = [json.loads(l) for l in open(ROOT / "bench/swebench_v2/tasks_full.jsonl", encoding="utf-8")]
    ask = {t["instance_id"]: t["problem_statement"] for t in full}
    repo = {t["instance_id"]: t["repo"] for t in full}
    dev = set(json.load(open(ROOT / "bench/swebench_v2/tasks.json"))["smoke"])
    res = {}
    for f in RES.glob("*/runs.jsonl"):
        for l in open(f, encoding="utf-8"):
            r = json.loads(l)
            res[f.parent.name, r["id"]] = r.get("resolved")
    own = {"solved": {}, "failed": {}}
    swap, n, runs = {}, {"solved": [0, 0], "failed": [0, 0]}, 0
    for f in sorted(glob.glob(str(RES / "*/trajectories/*.json"))):
        d = json.load(open(f, encoding="utf-8"))
        t = d["task"]
        ok = res.get((Path(f).parts[-3], d["id"]))
        if (t in dev) != a.dev or t not in ask or ok is None:
            continue
        ev = events(d)
        if not any(e.kind == "edit" for e in ev):
            continue
        runs += 1
        k = "solved" if ok else "failed"
        hit = check_drift(ask[t], ev)
        n[k][0] += bool(hit); n[k][1] += 1
        c = own[k].setdefault(t, [0, 0]); c[0] += bool(hit); c[1] += 1
        if a.v and hit:
            print(k, t, [(h["signal"], h["file"]) for h in hit])
        for o in sorted(x for x in ask if repo[x] == repo[t] and x != t):
            h = bool(check_drift(ask[o], ev))
            c = swap.setdefault(t, [0, 0]); c[0] += h; c[1] += 1
    s = np.array(list(swap.values())).sum(0)
    out = {"split": "dev" if a.dev else "eval", "runs_with_edits": runs, "tasks": len(set(own["solved"]) | set(own["failed"])),
           "false_alarms_on_solved_runs": {"fired": n["solved"][0], "runs": n["solved"][1], "ci95": ci(own["solved"])},
           "fired_on_failed_runs": {"fired": n["failed"][0], "runs": n["failed"][1]},
           "caught_with_swapped_issue": {"fired": int(s[0]), "pairs": int(s[1]), "rate": round(float(s[0] / s[1]), 3), "ci95_by_task": ci(swap)}}
    print(json.dumps(out, indent=1))
    if not a.dev:
        (ROOT / "results/drift.json").write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
