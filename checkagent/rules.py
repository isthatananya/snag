"""The doom-loop rulebook: load rules, fire them on a run, and gate them on evidence.

Rules live in rules/CA*.py (one per file, see rules/README.md). They are
overlays on a run's steps and never change the state grammar or the graphs.

Evidence gate (python -m checkagent rules eval):
  For each rule and each split (496 train tasks, 124 held-out tasks):
    hit rate      share of runs where the rule fires at least once
    effect        within-task resolve-rate difference: hitting runs vs runs of the
                  same task that never hit it, averaged over hitting runs
                  (tasks with both kinds of run only)
    95% CI        cluster bootstrap over tasks (2,000 resamples, seed 7)
    after_hit     steps spent after the first hit
  A rule PASSES only if, on the held-out tasks, the CI is entirely below 0 and
  it fired in >= 50 runs across >= 10 tasks. Otherwise it is "unproven" and
  never moves the light. The thresholds of the starter rules were fixed before
  the first eval; nothing is tuned on held-out tasks.

Writes results/rules.json and rules/RESULTS.md.
"""
from __future__ import annotations

import importlib.util
import json
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULES_DIR = ROOT / "rules"
RESULTS = ROOT / "results" / "rules.json"
PATHS = ROOT / "data" / "paths.parquet"
MIN_RUNS, MIN_TASKS, BOOT, SEED = 50, 10, 2000, 7


@lru_cache(maxsize=1)
def load_rules() -> tuple:
    out = []
    for f in sorted(RULES_DIR.glob("CA*.py")):
        spec = importlib.util.spec_from_file_location(f"checkagent_rule_{f.stem}", f)
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        for attr in ("ID", "NAME", "SUMMARY", "FIX_HINT", "detect"):
            if not hasattr(mod, attr):
                raise ValueError(f"{f.name} is missing {attr}")
        if not f.stem.startswith(mod.ID):
            raise ValueError(f"{f.name}: file name must start with its ID {mod.ID}")
        out.append(mod)
    ids = [m.ID for m in out]
    if len(set(ids)) != len(ids):
        raise ValueError(f"duplicate rule IDs: {ids}")
    return tuple(out)


def statuses() -> dict:
    if not RESULTS.exists():
        return {}
    return {r["id"]: r["status"] for r in json.loads(RESULTS.read_text(encoding="utf-8"))["rules"]}


def name_files(edits, most: int = 3) -> str | None:
    """"a.py and b.py" for these edit steps; None when any edit's file is unknown (never a partial list)."""
    names = list(dict.fromkeys(s.target for s in edits))
    if not names or not all(names):
        return None
    if len(names) > most:
        names = names[:most - 1] + [f"{len(names) - most + 1} more files"]
    return names[0] if len(names) == 1 else f"{', '.join(names[:-1])} and {names[-1]}"


def fire(steps) -> list[dict]:
    """Rules that fire on this run. `active`: it fires at the latest step."""
    st = statuses()
    out = []
    for r in load_rules():
        idx = sorted(set(r.detect(steps)))
        if not idx:
            continue
        active = idx[-1] == len(steps) - 1
        # a rule may describe this run's own loop: {"say": [lines] or None for the general hint,
        # "count": n, "due": speak at this count or stay quiet, "key": what is repeating}
        now = r.describe(steps) if active and hasattr(r, "describe") else None
        if now is False:      # the rule took a closer look at this run and withdrew
            active, now = False, None
        out.append({"id": r.ID, "name": r.NAME, "summary": r.SUMMARY, "fix_hint": r.FIX_HINT,
                    "at_steps": [i + 1 for i in idx], "active": active,
                    "warns_at": [i + 1 for i in (r.warns(steps) if hasattr(r, "warns") else idx)],
                    "status": st.get(r.ID, "unproven"), "now": now})
    return out


# ---------------------------------------------------------------- evaluation
def load_runs(path: Path = PATHS) -> list[dict]:
    import pyarrow.parquet as pq

    from .adapters.base import Step
    rows = pq.read_table(path).to_pylist()
    for r in rows:
        r["step_objs"] = [Step(action=t.rstrip("!"), error=t.endswith("!"), target=tg, error_sig=sig or None, fails=n or None, failed_tests=tuple(ts))
                          for t, tg, sig, n, ts in zip(r["steps"], r["targets"], r["error_sigs"], r["fails"], r["failed_tests"])]
    return rows


def _numpy():
    import numpy       # only `rules eval` needs it, and it is slow to load
    return numpy


def _effect(task_stats: list[tuple], rng) -> dict:
    """task_stats: (n_hit, k_hit, n_no, k_no) per task. Run-weighted within-task difference + cluster bootstrap."""
    np = _numpy()
    a = np.array([t for t in task_stats if t[0] > 0 and t[2] > 0], dtype=float)
    if len(a) == 0:
        return {"effect": None, "ci95": [None, None], "tasks_compared": 0}
    w = a[:, 0]
    d = a[:, 1] / a[:, 0] - a[:, 3] / a[:, 2]
    est = float((w * d).sum() / w.sum())
    T = len(a)
    counts = rng.multinomial(T, np.full(T, 1.0 / T), size=BOOT)
    num, den = counts @ (w * d), counts @ w
    boots = num[den > 0] / den[den > 0]
    lo, hi = np.percentile(boots, [2.5, 97.5])
    return {"effect": round(est, 4), "ci95": [round(float(lo), 4), round(float(hi), 4)], "tasks_compared": T}


def _matched(task_rows: dict, rng) -> dict:
    """Length-matched effect: each hitting run vs same-task non-hitting runs that lasted past its first hit."""
    np = _numpy()
    per_task = []
    for rows in task_rows.values():
        no = [(n, res) for hit, first, n, res in rows if not hit]
        diffs = []
        for hit, first, n, res in rows:
            if not hit:
                continue
            m = [r2 for n2, r2 in no if n2 > first]
            if m:
                diffs.append(res - sum(m) / len(m))
        if diffs:
            per_task.append((sum(diffs), len(diffs)))
    if not per_task:
        return {"effect": None, "ci95": [None, None], "hit_runs_matched": 0}
    a = np.array(per_task, dtype=float)
    est = float(a[:, 0].sum() / a[:, 1].sum())
    T = len(a)
    counts = rng.multinomial(T, np.full(T, 1.0 / T), size=BOOT)
    boots = (counts @ a[:, 0]) / (counts @ a[:, 1])
    lo, hi = np.percentile(boots, [2.5, 97.5])
    return {"effect": round(est, 4), "ci95": [round(float(lo), 4), round(float(hi), 4)], "hit_runs_matched": int(a[:, 1].sum())}


def _decision_matched(rule, rs: list[dict]) -> dict | None:
    """For rules with a decision(steps, states) hook: risky vs safe branch among same-task runs
    that reached the same state at the decision point. Run-weighted over risky runs, strata with
    both branches only; cluster bootstrap over tasks with its own seed, so other numbers don't move."""
    np = _numpy()
    if not hasattr(rule, "decision"):
        return None
    from .grammar import walk_actions
    strata: dict = {}
    for r in rs:
        d = rule.decision(r["step_objs"], walk_actions(r["steps"]))
        if d is None:
            continue
        k = strata.setdefault((r["task"], d[0]), [0, 0, 0, 0])
        if d[1]:
            k[0] += 1
            k[1] += int(r["resolved"])
        else:
            k[2] += 1
            k[3] += int(r["resolved"])
    per_task: dict = {}
    for (task, _), (nr, kr, ns, ks) in strata.items():
        if nr and ns:
            t = per_task.setdefault(task, [0.0, 0, 0, 0])
            t[0] += nr * (kr / nr - ks / ns)
            t[1] += nr
            t[2] += 1
            t[3] += ns
    if not per_task:
        return {"effect": None, "ci95": [None, None], "risky_runs": 0, "safe_runs": 0, "strata": 0, "tasks": 0}
    a = np.array([v[:2] for v in per_task.values()], dtype=float)
    est = float(a[:, 0].sum() / a[:, 1].sum())
    T = len(a)
    rng = np.random.default_rng(SEED)
    counts = rng.multinomial(T, np.full(T, 1.0 / T), size=BOOT)
    boots = (counts @ a[:, 0]) / (counts @ a[:, 1])
    lo, hi = np.percentile(boots, [2.5, 97.5])
    return {"effect": round(est, 4), "ci95": [round(float(lo), 4), round(float(hi), 4)],
            "risky_runs": int(a[:, 1].sum()), "safe_runs": int(sum(v[3] for v in per_task.values())),
            "strata": int(sum(v[2] for v in per_task.values())), "tasks": T}


def evaluate_rule(rule, runs: list[dict]) -> dict:
    np = _numpy()
    rng = np.random.default_rng(SEED)
    out = {}
    for split in ("train", "test"):
        rs = [r for r in runs if r["split"] == split]
        by_task: dict[str, list] = {}
        n_hit = after = after_failed = steps_total = steps_failed = 0
        len_hit, len_no, tasks_hit, task_rows = [], [], set(), {}
        for r in rs:
            idx = rule.detect(r["step_objs"])
            n = len(r["steps"])
            steps_total += n
            steps_failed += 0 if r["resolved"] else n
            hit = bool(idx)
            task_rows.setdefault(r["task"], []).append((hit, min(idx) if idx else None, n, int(r["resolved"])))
            s = by_task.setdefault(r["task"], [0, 0, 0, 0])
            if hit:
                n_hit += 1
                tasks_hit.add(r["task"])
                s[0] += 1
                s[1] += r["resolved"]
                a = n - 1 - min(idx)
                after += a
                after_failed += 0 if r["resolved"] else a
                len_hit.append(n)
            else:
                s[2] += 1
                s[3] += r["resolved"]
                len_no.append(n)
        hit_res = sum(s[1] for s in by_task.values())
        no_res = sum(s[3] for s in by_task.values())
        out[split] = {
            "runs": len(rs), "tasks": len(by_task),
            "hit_runs": n_hit, "hit_tasks": len(tasks_hit), "hit_rate": round(n_hit / len(rs), 4) if rs else None,
            "resolve_rate_hit": round(hit_res / n_hit, 4) if n_hit else None,
            "resolve_rate_no_hit": round(no_res / (len(rs) - n_hit), 4) if len(rs) > n_hit else None,
            **_effect([tuple(v) for v in by_task.values()], rng),
            "length_matched": _matched(task_rows, rng),
            **({"decision_matched": dm} if (dm := _decision_matched(rule, rs)) is not None else {}),
            "steps_after_first_hit": after,
            "pct_steps_after_first_hit": round(100 * after / steps_total, 2) if steps_total else None,
            "pct_failed_run_steps_after_first_hit": round(100 * after_failed / steps_failed, 2) if steps_failed else None,
            "median_steps_hit_runs": float(np.median(len_hit)) if len_hit else None,
            "median_steps_other_runs": float(np.median(len_no)) if len_no else None,
        }
    t = out["test"]
    dm = t.get("decision_matched")
    dm_ok = dm is None or (dm["ci95"][1] is not None and dm["ci95"][1] < 0)
    supported = t["hit_runs"] >= MIN_RUNS and t["hit_tasks"] >= MIN_TASKS
    if not supported:
        status, why = "unproven", f"held-out support {t['hit_runs']} runs / {t['hit_tasks']} tasks (< {MIN_RUNS} / {MIN_TASKS})"
    elif t["effect"] is None:
        status, why = "unproven", "no held-out task has both hitting and non-hitting runs"
    elif t["ci95"][1] < 0 and t["length_matched"]["ci95"][1] is not None and t["length_matched"]["ci95"][1] < 0 and dm_ok:
        status, why = "passed", "held-out CI below 0, also against length-matched runs" + (", and decision-matched" if dm else "")
    elif t["ci95"][1] < 0 and not dm_ok:
        status, why = "unproven", "held-out CI below 0, but not against same-task runs at the same decision point"
    elif t["ci95"][1] < 0:
        status, why = "unproven", "held-out CI below 0, but not against same-task runs that lasted as long (may be a length effect)"
    elif dm is not None and not dm_ok:
        side = "includes 0" if dm["ci95"][0] is not None and dm["ci95"][0] <= 0 else "is above 0"
        status, why = ("unproven", f"decision-matched held-out CI {side}: {_pts(dm['effect'])} "
                       f"[{_pts(dm['ci95'][0])}, {_pts(dm['ci95'][1])}]")
    elif t["ci95"][0] > 0:
        status, why = "unproven", "held-out CI above 0: runs that hit it did better, so it is not a doom signal"
    else:
        status, why = "unproven", "held-out CI includes 0"
    return {"id": rule.ID, "name": rule.NAME, "summary": rule.SUMMARY, "fix_hint": rule.FIX_HINT,
            "status": status, "why": why, **out}


def evaluate(paths: Path = PATHS) -> dict:
    runs = load_runs(paths)
    res = {"gate": {"split": "held-out (124 tasks)", "min_runs": MIN_RUNS, "min_tasks": MIN_TASKS,
                    "pass_if": "95% cluster-bootstrap CIs of the within-task effect and of the length-matched effect both entirely below 0",
                    "bootstrap": BOOT, "seed": SEED},
           "data": str(paths.relative_to(ROOT)).replace("\\", "/"),
           "rules": [evaluate_rule(r, runs) for r in load_rules()]}
    RESULTS.write_text(json.dumps(res, indent=1), encoding="utf-8")
    (RULES_DIR / "RESULTS.md").write_text(render_md(res), encoding="utf-8")
    return res


def _pts(x):
    return "n/a" if x is None else f"{x * 100:+.1f}"


def render_md(res: dict) -> str:
    L = ["# Rulebook results", "",
         "Generated by `python -m checkagent rules eval` from `data/paths.parquet`. Do not edit by hand.", "",
         "Effect = resolve rate of runs that hit the rule minus runs of the **same task** that never hit it, in points, "
         "averaged over hitting runs. Length-matched: the same, but only against same-task runs that lasted past the step "
         "where the rule first fired. 95% CI: cluster bootstrap over tasks. A rule **passes** only if both held-out CIs are "
         f"entirely below 0, with at least {MIN_RUNS} hitting runs across {MIN_TASKS} tasks. Unproven rules never move the light.", "",
         "| rule | status | held-out effect (95% CI) | length-matched (95% CI) | held-out hits | train effect (95% CI) | train hit rate | steps after first hit (held-out) |",
         "|---|---|---|---|---|---|---|---|"]
    for r in res["rules"]:
        t, tr = r["test"], r["train"]
        lm = t["length_matched"]
        L.append(f"| {r['id']} {r['name']} | **{r['status']}** | {_pts(t['effect'])} ({_pts(t['ci95'][0])} to {_pts(t['ci95'][1])}) "
                 f"| {_pts(lm['effect'])} ({_pts(lm['ci95'][0])} to {_pts(lm['ci95'][1])}) "
                 f"| {t['hit_runs']} runs, {t['hit_tasks']} tasks | {_pts(tr['effect'])} ({_pts(tr['ci95'][0])} to {_pts(tr['ci95'][1])}) "
                 f"| {tr['hit_rate'] * 100:.1f}% | {t['pct_steps_after_first_hit']:.1f}% of all steps |")
    dms = [r for r in res["rules"] if "decision_matched" in r["test"]]
    if dms:
        L += ["", "### Decision-matched control", "",
              "For rules with a decision point. Only runs that reached the decision count; each risky run is compared with "
              "runs of the same task that left the **same state** and took the safe branch. For CA005: runs that submitted "
              "after an edit, grouped by the state right after their last edit, unverified vs verified before submitting. "
              "Runs that never submitted drop out. 95% CI: cluster bootstrap over tasks. A rule with this control passes only "
              "if its CI is entirely below 0 as well.", "",
              "| rule | raw held-out effect (95% CI) | decision-matched held-out (95% CI) | risky runs | safe runs | same-state strata | tasks | train decision-matched (95% CI) |",
              "|---|---|---|---|---|---|---|---|"]
        for r in dms:
            t, d, dtr = r["test"], r["test"]["decision_matched"], r["train"]["decision_matched"]
            L.append(f"| {r['id']} {r['name']} | {_pts(t['effect'])} ({_pts(t['ci95'][0])} to {_pts(t['ci95'][1])}) "
                     f"| {_pts(d['effect'])} ({_pts(d['ci95'][0])} to {_pts(d['ci95'][1])}) | {d['risky_runs']} | {d['safe_runs']} "
                     f"| {d['strata']} | {d['tasks']} | {_pts(dtr['effect'])} ({_pts(dtr['ci95'][0])} to {_pts(dtr['ci95'][1])}) |")
    L += ["", "## Rules", ""]
    for r in res["rules"]:
        L.append(f"- **{r['id']} {r['name']}**: {r['summary']}. Status: {r['status']} ({r['why']}). Fix hint: {r['fix_hint']}")
    L += ["", "## Read with care", "",
          "- Correlational. A rule that fires in failing runs may be a symptom, not a cause.",
          "- Longer runs have more chances to hit a rule, and longer runs fail more often. The length-matched column controls for that; median run lengths are in `results/rules.json`.",
          "- CA005's raw effect compares submitting runs with runs that include ones that never submitted (ran out of budget), which is why it looks helpful. The decision-matched control above removes that comparison.",
          "- The data is SWE-agent (Llama 3.1 8B/70B/405B) on SWE-bench-style tasks. Rates for other agents will differ.", ""]
    return "\n".join(L)


def main(argv) -> int:
    if not argv or argv[0] not in ("eval", "list"):
        print("usage: python -m checkagent rules eval | list")
        return 2
    if argv[0] == "list":
        st = statuses()
        for r in load_rules():
            print(f"{r.ID}  {r.NAME:<20} {st.get(r.ID, 'not evaluated'):<10} {r.SUMMARY}")
        return 0
    res = evaluate()
    for r in res["rules"]:
        t = r["test"]
        lm = t["length_matched"]
        print(f"{r['id']} {r['name']:<20} {r['status']:<9} held-out {_pts(t['effect'])} pts "
              f"[{_pts(t['ci95'][0])}, {_pts(t['ci95'][1])}]  length-matched {_pts(lm['effect'])} "
              f"[{_pts(lm['ci95'][0])}, {_pts(lm['ci95'][1])}]  {t['hit_runs']} runs / {t['hit_tasks']} tasks")
    print(f"wrote {RESULTS.relative_to(ROOT)} and rules/RESULTS.md")
    return 0
