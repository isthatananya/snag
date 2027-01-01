"""Export viewer/site data from the Relate stores (every number comes out of a .rl file).

Writes site/data/ (read by site/index.html and site/explore.html):
  summary.json        counters, atlas behaviours and states, results, the Cypher behind each
  tasks.json          tasks that have a wrong turn
  task/<id>.json      per-task subway map: stations (states), tracks (NEXT), runs, wrong turn
  replay.json         the hero demo: a held-out failed run, checked step by step against the atlas

Usage: python scripts/export_viewer.py
"""
from __future__ import annotations

import json
import statistics
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import relate

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from checkagent.build_task_graphs import manifest, task_path  # noqa: E402
from checkagent.check import check  # noqa: E402

OUT = ROOT / "site" / "data"
ATLAS = ROOT / "data" / "atlas.rl"
Q_WRONG = (ROOT / "queries" / "01_wrong_turn.cypher").read_text(encoding="utf-8")

Q_TASK = "MATCH (t:Task) RETURN t.id AS id, t.n_runs AS n_runs, t.n_resolved AS n_resolved, t.base_rate AS base_rate, t.ci_lo AS ci_lo, t.ci_hi AS ci_hi"
Q_NODES = """MATCH (s:State)<-[v:VISITS]-(:Run)
RETURN s.key AS key, s.label AS label, s.n_runs AS n, s.n_resolved AS k, s.rate AS rate, s.adv AS adv,
       s.ci_lo AS lo, s.ci_hi AS hi, s.dead AS dead, s.low_support AS low, collect(v.step) AS steps"""
Q_EDGES = """MATCH (a:State)-[e:NEXT]->(b:State)
RETURN a.key AS a, b.key AS b, e.action AS action, e.n AS n, e.n_resolved AS k, e.rate AS rate,
       e.adv AS adv, e.ci_lo AS lo, e.ci_hi AS hi"""
Q_RUNS = """MATCH (r:Run)-[v:VISITS]->(s:State)
WITH r, v.step AS step, s.key AS key ORDER BY step
RETURN r.id AS id, r.resolved AS resolved, r.model AS model, collect(key) AS path"""
Q_COUNTS = "MATCH (n) WITH count(n) AS nodes OPTIONAL MATCH ()-[r]->() RETURN nodes, count(r) AS rels"
Q_STATES = "MATCH (s:State) RETURN count(s) AS n"

CYPHER_SHOWN = {
    # per-step counts in a task's graph, this run left out (the replay and the log checker)
    "state_loo": "MATCH (r:Run)-[:VISITS]->(s:State {key: $key})\nWHERE r.id <> $run\nWITH DISTINCT r\n"
                 "RETURN count(r) AS runs, sum(CASE WHEN r.resolved THEN 1 ELSE 0 END) AS won",
    "station": "MATCH (s:State {key: $key})\nRETURN s.rate, s.adv, s.ci_lo, s.ci_hi, s.n_runs, s.dead",
    "winners_next": (ROOT / "queries" / "04_what_winners_did_next.cypher").read_text(encoding="utf-8"),
    "wrong_turn": Q_WRONG,
    "check_me": (ROOT / "queries" / "09_check_me.cypher").read_text(encoding="utf-8"),
    "behaviors": (ROOT / "queries" / "03_behaviors.cypher").read_text(encoding="utf-8"),
    "atlas_states": (ROOT / "queries" / "02_top_atlas_states.cypher").read_text(encoding="utf-8"),
    "no_return": (ROOT / "queries" / "06_point_of_no_return.cypher").read_text(encoding="utf-8"),
}


def r3(x):
    return None if x is None else round(float(x), 3)


def count_store(task: str) -> dict:
    with relate.connect(str(task_path(task)), read_only=True) as c:
        d = c.execute(Q_COUNTS).single().data()
        d["states"] = c.execute(Q_STATES).single().data()["n"]
        w = c.execute(Q_WRONG).fetchall()
        t = c.execute(Q_TASK).single().data()
    return {"task": task, **d, "wrong": w[0].data() if w else None, "meta": t}


def export_task(task: str) -> dict:
    with relate.connect(str(task_path(task)), read_only=True) as c:
        t = c.execute(Q_TASK).single().data()
        nodes = [r.data() for r in c.execute(Q_NODES).fetchall()]
        edges = [r.data() for r in c.execute(Q_EDGES).fetchall()]
        runs = [r.data() for r in c.execute(Q_RUNS).fetchall()]
        w = c.execute(Q_WRONG).fetchall()
    for n in nodes:
        n["x"] = statistics.median(n.pop("steps"))
        for k in ("rate", "adv", "lo", "hi"):
            n[k] = r3(n[k])
    idx = {n["key"]: i for i, n in enumerate(nodes)}
    for e in edges:
        for k in ("rate", "adv", "lo", "hi"):
            e[k] = r3(e[k])
        e["a"], e["b"] = idx[e["a"]], idx[e["b"]]
    for r in runs:
        r["path"] = [idx[k] for k in r["path"]]
    return {"task": {**t, "base_rate": r3(t["base_rate"]), "ci_lo": r3(t["ci_lo"]), "ci_hi": r3(t["ci_hi"])},
            "nodes": nodes, "edges": edges, "runs": runs, "wrong_turn": w[0].data() if w else None}


def tokens_of(path_keys):
    return [k.split("|")[1] + ("!" if k.endswith("X1") else "") for k in path_keys if k != "start"]


def loo_lights(d: dict, i: int) -> list[dict]:
    """Leave-one-run-out light for run i of a task: each state's resolve rate among the
    task's OTHER runs, against the task's base rate without run i."""
    runs = d["runs"]
    base = (sum(r["resolved"] for r in runs) - runs[i]["resolved"]) / (len(runs) - 1)
    visit = {}
    for j, r in enumerate(runs):
        if j != i:
            for s in set(r["path"]):
                visit.setdefault(s, []).append(r["resolved"])
    out, last = [], "green"
    for s in runs[i]["path"]:
        v = visit.get(s, [])
        n, k = len(v), sum(v)
        if n < 5:          # too little support: keep the previous light
            out.append({"light": last, "n": n, "k": k, "rate": None})
            continue
        rate = k / n
        last = "red" if n >= 10 and rate < 0.05 else "amber" if rate < base else "green"
        out.append({"light": last, "n": n, "k": k, "rate": round(rate, 3)})
    return out, round(base, 3)


def pick_replay(task_data: dict[str, dict], split: dict) -> dict:
    """The hero demo: a held-out (test split) failed run that took its task's losing
    branch at the wrong turn. An illustration, chosen by a rule fixed in code: an easy
    task (base rate >= 50%), light mostly green before the turn, red after it and
    mostly non-green until the end; rank by steps spent after the turn."""
    best = None
    for tid in sorted(task_data):
        d = task_data[tid]
        if split.get(tid) != "test" or not d["wrong_turn"]:
            continue
        w = d["wrong_turn"]
        keys = [n["key"] for n in d["nodes"]]
        wt = keys.index(w["wrong_turn_state"])
        for i, r in enumerate(d["runs"]):
            p = r["path"]
            if r["resolved"] or not (10 <= len(p) <= 32):
                continue
            hits = [j for j in range(len(p) - 1) if p[j] == wt and keys[p[j + 1]] == w["losers_next_state"]]
            if not hits or hits[0] < 2:
                continue
            lights, _ = loo_lights(d, i)
            t = hits[0] + 1
            pre, post = [x["light"] for x in lights[:t]], [x["light"] for x in lights[t:]]
            if "red" not in post:
                continue
            pre_g = sum(x == "green" for x in pre) / len(pre)
            post_ng = sum(x != "green" for x in post) / len(post)
            if pre_g < 0.75 or post_ng < 0.9 or d["task"]["base_rate"] < 0.5:
                continue
            score = (sum(x != "green" for x in post), pre_g, -hits[0], d["task"]["n_runs"])
            if best is None or score > best[0]:
                best = (score, tid, i, hits[0])
    _, tid, i, turn = best
    d = task_data[tid]
    run = d["runs"][i]
    keys = [n["key"] for n in d["nodes"]]
    path_keys = [keys[j] for j in run["path"]]
    lights, base = loo_lights(d, i)
    toks = tokens_of(path_keys)
    steps = []
    for j, k in enumerate(path_keys):
        a = check(toks[:j]) if j else None
        steps.append({"state": k, "label": d["nodes"][run["path"][j]]["label"], **lights[j],
                      "atlas_light": a["light"] if a else "green",
                      "atlas_adv": (a["adv_vs_task_base_rate"] if a["enough_runs"] else None)
                      if a else 0.0})
    w = d["wrong_turn"]
    ghosts = [r for r in d["runs"] if r["resolved"] and any(
        r["path"][j] == keys.index(w["wrong_turn_state"]) and keys[r["path"][j + 1]] == w["winners_next_state"]
        for j in range(len(r["path"]) - 1))]
    ghosts.sort(key=lambda r: (abs(len(r["path"]) - len(run["path"])), r["id"]))
    g = ghosts[0]
    ghost_lights, _ = loo_lights(d, d["runs"].index(g))
    first_red = next(j for j, x in enumerate(lights) if x["light"] == "red")
    wasted = len(path_keys) - 1 - first_red
    return {"task": tid, "run": run["id"], "model": run["model"], "path": path_keys, "path_idx": run["path"],
            "base_rate_excl_this_run": base, "n_runs": d["task"]["n_runs"],
            "wrong_turn_step": turn, "first_red_step": first_red, "steps_after_red": wasted,
            "wrong_turn": w, "steps": steps,
            "ghost": {"run": g["id"], "path": [keys[j] for j in g["path"]], "path_idx": g["path"],
                      "lights": ghost_lights}, "n_ghosts": len(ghosts),
            "note": ("Chosen illustration (rule in scripts/export_viewer.py). Held-out task (test split). Light per step = resolve rate of the task's OTHER runs "
                     "at that state vs the task's base rate without this run (leave-one-run-out); red = under 5% "
                     "of at least 10 other runs resolved. atlas_light = the cross-task atlas verdict (train tasks only).")}


def atlas_tables() -> dict:
    with relate.connect(str(ATLAS), read_only=True) as c:
        meta = c.execute("MATCH (a:Atlas) RETURN a{.*} AS a").single().data()["a"]
        beh = [r.data() for r in c.execute(
            "MATCH (p:Pattern {kind: 'behavior'}) RETURN p.key AS key, p.label AS label, p.n_tasks AS tasks, "
            "p.n_runs AS runs, p.mean_adv AS adv, p.ci_lo AS lo, p.ci_hi AS hi ORDER BY adv DESC").fetchall()]
        states = [r.data() for r in c.execute(
            "MATCH (p:Pattern {kind: 'state'}) WHERE NOT p.low_support AND p.n_tasks >= 10 "
            "RETURN p.key AS key, p.label AS label, p.n_tasks AS tasks, p.n_runs AS runs, p.mean_adv AS adv, "
            "p.ci_lo AS lo, p.ci_hi AS hi, p.pooled_rate AS rate, p.dead AS dead ORDER BY adv DESC").fetchall()]
        counts = c.execute(Q_COUNTS).single().data()
        kinds = {r["kind"]: r["n"] for r in c.execute(
            "MATCH (p:Pattern) RETURN p.kind AS kind, count(*) AS n").fetchall()}
        dead = c.execute("MATCH (p:Pattern {kind: 'state', dead: true}) RETURN count(p) AS n").single().data()["n"]
    for row in beh + states:
        for k in ("adv", "lo", "hi", "rate"):
            if k in row:
                row[k] = r3(row[k])
    return {"meta": meta, "behaviors": beh, "states_best": states[:8], "states_worst": states[-8:][::-1],
            "counts": counts, "pattern_kinds": kinds, "dead_states": dead}


# Canned questions for the "Ask" panel: each is a real query run against data/atlas.rl at export time.
ASKS = [
    {"q": "What do winning runs do after a failing test?", "words": ["fail", "test"],
     "file": "09_check_me.cypher", "params": {"actions": ["search", "view", "edit", "run_tests!"]}},
    {"q": "My edit was just rejected. What now?", "words": ["reject", "syntax", "edit"],
     "file": "04_what_winners_did_next.cypher", "params": {}},
    {"q": "Can I submit without touching the source code?", "words": ["submit", "safe", "finish", "done"],
     "file": "09_check_me.cypher", "params": {"actions": ["search", "view", "view", "submit"]}},
    {"q": "Which habits change the odds, measured within task?", "words": ["habit", "behav", "help", "matter", "reproduc"],
     "file": "03_behaviors.cypher", "params": {}},
    {"q": "Which states predict failure across tasks?", "words": ["state", "predict", "worst", "die", "dead"],
     "file": "02_top_atlas_states.cypher", "params": {}, "reverse": True},
]


def run_asks() -> list[dict]:
    out = []
    with relate.connect(str(ATLAS), read_only=True) as c:
        for a in ASKS:
            q = (ROOT / "queries" / a["file"]).read_text(encoding="utf-8")
            rows = [r.data() for r in c.execute(q.rstrip().rstrip(";"), a["params"]).fetchall()]
            if a.get("reverse"):
                rows = rows[::-1]
            out.append({**a, "cypher": q, "rows": rows[:8]})
    return out


def atlas_for_browser() -> dict:
    """The parts of the atlas the in-browser check needs, same filters as queries/09_check_me.cypher.
    Plus self-test vectors: verdicts from the real Cypher query, which the page re-derives and compares."""
    import random
    with relate.connect(str(ATLAS), read_only=True) as c:
        states = {r["key"]: {k: (round(v, 9) if isinstance(v, float) else v) for k, v in r.data().items() if k != "key"}
                  for r in c.execute(
            "MATCH (p:Pattern {kind: 'state'}) RETURN p.key AS key, p.label AS label, p.n_runs AS n, "
            "p.n_tasks AS tasks, p.mean_adv AS adv, p.ci_lo AS lo, p.ci_hi AS hi, p.pooled_rate AS rate, "
            "p.dead AS dead, p.low_support AS low, p.n_resolved AS k").fetchall()}
        leads = {}
        for r in c.execute(
            "MATCH (a:Pattern)-[l:LEADS_TO]->(b:Pattern) WHERE l.n >= 10 AND l.n_tasks >= 3 "
            "RETURN a.key AS a, l.action AS action, b.key AS b, l.n AS n, l.n_tasks AS tasks, "
            "l.mean_adv AS adv, l.ci_lo AS lo, l.ci_hi AS hi, l.n_resolved AS k").fetchall():
            d = r.data()
            leads.setdefault(d.pop("a"), []).append({k: (round(v, 9) if isinstance(v, float) else v) for k, v in d.items()})
    rng = random.Random(3)
    acts = ["search", "view", "create", "edit", "edit_test", "run_repro", "run_tests", "submit", "other"]
    tests = []
    for _ in range(60):
        h = [rng.choice(acts) + ("!" if rng.random() < 0.3 else "") for _ in range(rng.randint(0, 9))]
        v = check(h)
        tests.append({"actions": h, "state": v["state"], "light": v["light"],
                      "best": [m["action"] + ">" + m["next_state"] for m in v["best_next"]]})
    return {"states": states, "leads": leads, "selftest": tests}


Q_SPHERE_NODES = """MATCH (p:Pattern {kind: 'state'})
RETURN p.key AS key, p.n_runs AS runs, p.n_tasks AS tasks, p.mean_adv AS adv, p.dead AS dead
ORDER BY p.n_runs DESC LIMIT $limit"""
Q_SPHERE_LINKS = """MATCH (a:Pattern {kind: 'state'})-[l:LEADS_TO]->(b:Pattern {kind: 'state'})
WHERE a.key IN $keys AND b.key IN $keys AND a.key <> b.key
RETURN a.key AS a, b.key AS b, sum(l.n) AS n ORDER BY n DESC"""


def sphere_data(limit: int = 170, max_links: int = 320) -> dict:
    """The landing page's sphere: the atlas's top states by run count (size = runs, brightness = within-task
    advantage, red = dead) and the strongest LEADS_TO links between them. Positions are a deterministic
    spring layout on the unit sphere (linked states sit near each other); only the layout is not data."""
    import math
    import random
    with relate.connect(str(ATLAS), read_only=True) as c:
        nodes = [r.data() for r in c.execute(Q_SPHERE_NODES, {"limit": limit}).fetchall()]
        keys = [n["key"] for n in nodes]
        links = [r.data() for r in c.execute(Q_SPHERE_LINKS, {"keys": keys}).fetchall()]
    kept = links[:max_links]  # directed a -> b, summed over actions, strongest first
    idx = {k: i for i, k in enumerate(keys)}
    E = [(idx[l["a"]], idx[l["b"]], l["n"]) for l in kept]
    rng = random.Random(7)
    N = len(nodes)
    ga = math.pi * (3 - math.sqrt(5))
    P = []
    for i in range(N):
        y = 1 - (i / max(N - 1, 1)) * 2
        r = math.sqrt(max(0.0, 1 - y * y))
        th = ga * i + rng.random() * 0.01
        P.append([math.cos(th) * r, y, math.sin(th) * r])
    wmax = max((w for _, _, w in E), default=1)
    for it in range(300):
        F = [[0.0, 0.0, 0.0] for _ in range(N)]
        for a in range(N):
            for b in range(a + 1, N):
                d = [P[a][k] - P[b][k] for k in range(3)]
                d2 = sum(x * x for x in d) + 1e-3
                f = 0.002 / d2
                for k in range(3):
                    F[a][k] += f * d[k]
                    F[b][k] -= f * d[k]
        for a, b, w in E:
            d = [P[b][k] - P[a][k] for k in range(3)]
            f = 0.02 * (0.3 + 0.7 * math.log1p(w) / math.log1p(wmax))
            for k in range(3):
                F[a][k] += f * d[k]
                F[b][k] -= f * d[k]
        for i in range(N):
            q = [P[i][k] + F[i][k] for k in range(3)]
            m = math.sqrt(sum(x * x for x in q)) or 1.0
            P[i] = [x / m for x in q]
    return {
        "note": "Top states of data/atlas.rl by run count. size = runs, brightness = within-task advantage "
                "(win rate vs the task's base rate; null = too few runs to estimate), red = point of no return. "
                "links: [from, to, runs that made that move]. Positions are a layout, not data.",
        "cypher": {"nodes": Q_SPHERE_NODES, "links": Q_SPHERE_LINKS, "params": {"limit": limit}},
        "nodes": [{"key": n["key"], "runs": n["runs"], "tasks": n["tasks"], "adv": None if n["adv"] is None else round(n["adv"], 3),
                   "dead": bool(n["dead"]), "xyz": [round(x, 3) for x in P[i]]} for i, n in enumerate(nodes)],
        "links": [[a, b, w] for a, b, w in E],
    }


def main() -> None:
    if "--only" in sys.argv and sys.argv[sys.argv.index("--only") + 1] == "launch":
        if "--launch" not in sys.argv:
            raise SystemExit("--only launch requires --launch")
        summary = json.loads((OUT / "summary.json").read_text(encoding="utf-8"))
        summary["lift"] = json.loads((ROOT / "results" / "lift.json").read_text(encoding="utf-8"))
        (OUT / "summary.json").write_text(json.dumps(summary, indent=0), encoding="utf-8")
        print("launch results added to summary.json")
        return
    if "--only" in sys.argv and sys.argv[sys.argv.index("--only") + 1] == "sphere":
        d = sphere_data()
        (OUT / "sphere.json").write_text(json.dumps(d, separators=(",", ":")), encoding="utf-8")
        print(f"sphere.json: {len(d['nodes'])} states, {len(d['links'])} links, "
              f"{sum(n['dead'] for n in d['nodes'])} dead")
        return
    m = manifest()
    split = m["split"]
    tasks = sorted(split)
    with ProcessPoolExecutor(4) as ex:
        counts = list(ex.map(count_store, tasks, chunksize=8))
    wt_tasks = [c["task"] for c in counts if c["wrong"]]
    with ProcessPoolExecutor(4) as ex:
        tdata = dict(zip(wt_tasks, ex.map(export_task, wt_tasks, chunksize=4)))

    (OUT / "task").mkdir(parents=True, exist_ok=True)
    for f in (OUT / "task").glob("*.json"):
        f.unlink()
    for tid, d in tdata.items():
        (OUT / "task" / f"{tid}.json").write_text(json.dumps(d, separators=(",", ":")), encoding="utf-8")

    index = []
    for c in counts:
        if not c["wrong"]:
            continue
        w = c["wrong"]
        index.append({"id": c["task"], "split": split[c["task"]], "n_runs": c["meta"]["n_runs"],
                      "base_rate": r3(c["meta"]["base_rate"]), "states": c["states"], "gap": r3(w["gap"]),
                      "wrong_turn": w["wrong_turn_state"], "winners_next": w["winners_next"],
                      "losers_next": w["losers_next"], "winners_next_state": w["winners_next_state"], "losers_next_state": w["losers_next_state"], "winners_rate": w["winners_rate"],
                      "losers_rate": w["losers_rate"]})
    index.sort(key=lambda x: -x["gap"])
    (OUT / "tasks.json").write_text(json.dumps(index, indent=0), encoding="utf-8")

    replay = pick_replay(tdata, split)
    (OUT / "replay.json").write_text(json.dumps(replay, indent=0), encoding="utf-8")

    at = atlas_tables()
    res = ROOT / "results"
    load = lambda n: json.loads((res / n).read_text(encoding="utf-8")) if (res / n).exists() else None  # noqa: E731
    summary = {
        "counters": {
            "runs": sum(c["meta"]["n_runs"] for c in counts),
            "tasks": len(counts),
            "task_stores": len(counts),
            "states": sum(c["states"] for c in counts),
            "nodes": sum(c["nodes"] for c in counts) + at["counts"]["nodes"],
            "relationships": sum(c["rels"] for c in counts) + at["counts"]["rels"],
            "tasks_with_wrong_turn": len(wt_tasks),
            "atlas_runs": at["meta"]["n_runs"], "atlas_live_runs": at["meta"].get("n_live_runs", 0),
            "atlas_tasks": at["meta"]["n_tasks"], "atlas_patterns": sum(at["pattern_kinds"].values()),
            "dead_patterns": at["dead_states"],
        },
        "atlas": at, "metrics": load("metrics.json"), "early_stop": load("early_stop.json"),
        "headlines": load("headlines.json"), "cypher": CYPHER_SHOWN, "asks": run_asks(),
        "dataset": "nebius/SWE-agent-trajectories",
    }
    if "--launch" in sys.argv:          # lift results are launch-only; pre-launch builds leave them out
        summary["lift"] = load("lift.json")
    (OUT / "summary.json").write_text(json.dumps(summary, indent=0), encoding="utf-8")
    (OUT / "atlas.json").write_text(json.dumps(atlas_for_browser(), separators=(",", ":")), encoding="utf-8")
    (OUT / "sphere.json").write_text(json.dumps(sphere_data(), separators=(",", ":")), encoding="utf-8")
    size = sum(f.stat().st_size for f in OUT.rglob("*.json")) / 1e6
    print(f"{len(wt_tasks)} task maps, replay {replay['task']} run {replay['run']} "
          f"(wrong turn at step {replay['wrong_turn_step']}), {size:.1f} MB")
    print(json.dumps(summary["counters"], indent=1))


if __name__ == "__main__":
    main()
