"""The three agent-facing tools, as plain functions (the MCP server wraps them).

  check_me(steps=None, session_path=None)  the light for the run so far
  wrong_turn(task_id)                      where a task's winners and losers split
  explain(state, task_id=None)             what a state means and what runs did next

Every answer is computed by a saved Cypher query inside Relate, opened
read-only, and carries that query and its parameters under "cypher".
No model is involved.
"""
from __future__ import annotations

import re
from pathlib import Path

from .adapters import Step, detect
from .adapters.claude_code import ClaudeCodeAdapter, latest_session
from .check import ATLAS, check
from .grammar import ACTIONS

ROOT = Path(__file__).resolve().parent.parent
TASKS = ROOT / "data" / "tasks"
Q = ROOT / "queries"
_TASK_ID = re.compile(r"^[\w.\-]+$")


def _q(name: str) -> str:
    return (Q / name).read_text(encoding="utf-8")


def _cypher(name: str, params: dict, store: Path) -> dict:
    return {"file": f"queries/{name}", "store": str(store.relative_to(ROOT)).replace("\\", "/"),
            "params": params, "query": _q(name)}


def steps_from_input(steps=None, session_path=None, cwd=None) -> tuple[list[Step], str]:
    """Resolve check_me's input to Steps: explicit tokens, a log file, or the current Claude Code session."""
    if steps:
        if isinstance(steps, str):
            steps = steps.replace(",", " ").split()
        out = []
        for t in steps:
            a = str(t).strip().rstrip("!")
            if a not in ACTIONS:
                raise ValueError(f"unknown step {t!r}; use one of {', '.join(ACTIONS)}, with ! for an error")
            out.append(Step(action=a, error=str(t).strip().endswith("!")))
        return out, "steps"
    if session_path:
        p = Path(session_path).expanduser()
        if p.suffix not in (".jsonl", ".traj", ".json") or not p.is_file():
            raise ValueError(f"not a log file: {session_path}")
        ad = detect(p)
    else:
        p = latest_session(cwd)
        if p is None:
            raise ValueError("no Claude Code session found for this directory; pass steps or session_path")
        ad = ClaudeCodeAdapter()
    if ad.name == "codex":      # not ended either
        from .adapters.codex import read_file, to_steps
        return to_steps(read_file(p), end_with_submit=False), f"session:{p.name}"
    if ad.name == "pi":
        return ad.parse(p, end_with_submit=False), f"session:{p.name}"
    if isinstance(ad, ClaudeCodeAdapter):
        # a live session has not ended: no trailing submit
        with p.open(encoding="utf-8") as f:
            from .adapters.claude_code import parse_events
            return parse_events(f, end_with_submit=False)[0], f"session:{p.name}"
    return ad.parse(p), f"log:{p.name}"


def _move(m: dict | None) -> dict | None:
    if not m:
        return None
    won = round(m["resolved_runs"] / m["runs"], 3) if m.get("runs") and m.get("resolved_runs") is not None else None
    return {"action": m["action"], "next_state": m["next_state"], "adv": m["adv"], "ci95": m["ci"],
            "runs": m["runs"], "tasks": m["tasks"], "won": won}


def check_me(steps=None, session_path=None, atlas: Path = ATLAS, cwd=None) -> dict:
    st, source = steps_from_input(steps, session_path, cwd)
    return check_steps(st, source, atlas)


def check_steps(st, source: str = "steps", atlas: Path = ATLAS, look=None) -> dict:
    """`look(tokens)`: where the state's row comes from; default: query 09 on the atlas."""
    toks = [s.token for s in st]
    v = look(toks) if look else check(toks, atlas)
    from .rules import fire
    hits = fire(st)
    state_light = v["light"]
    light = state_light
    active = [h for h in hits if h["status"] == "passed" and h["active"]]
    if active and light in ("green", "unknown"):
        light = "amber"
    best = [_move(m) for m in v["best_next"]]
    worst = _move(v["worst_next"][0]) if v["worst_next"] else None
    from_state = v["light_from"] == "state"
    return {
        "light": light,
        "state_light": state_light,
        "state": v["state"],
        "meaning": v["meaning"] or "state not in the atlas",
        "steps": len(toks),
        "source": source,
        "adv_vs_base": {"value": v["adv_vs_task_base_rate"] if from_state else v["milestone_adv"],
                        "ci95": v["adv_ci95"] if from_state else None,
                        "from": "state" if from_state else "milestones (rare state)"},
        "support": {"runs": v["runs_seen"], "tasks": v["tasks_seen"]},
        "point_of_no_return": state_light == "red",
        "best_next": best,
        "avoid": worst if worst and worst not in best else None,
        "rules_hit": hits,
        "cypher": _cypher("09_check_me.cypher", {"actions": toks}, Path(atlas)),
    }


def _task_store(task_id: str) -> Path:
    if not _TASK_ID.match(task_id or ""):
        raise ValueError(f"bad task id {task_id!r}")
    p = TASKS / f"{task_id}.rl"
    if not p.exists():
        raise ValueError(f"no graph for task {task_id!r} ({len(list(TASKS.glob('*.rl')))} tasks in data/tasks)")
    return p


def wrong_turn(task_id: str) -> dict:
    import relate
    store = _task_store(task_id)
    with relate.connect(str(store), read_only=True) as c:
        rec = c.execute(_q("01_wrong_turn.cypher")).single()
    out = {"task": task_id, "found": rec is not None, "cypher": _cypher("01_wrong_turn.cypher", {}, store)}
    if rec is None:
        out["note"] = "no wrong turn: no state's best and worst next steps (5+ runs each) have non-overlapping 95% CIs"
        return out
    out.update(rec.data())
    return out


def explain(state: str, task_id: str | None = None) -> dict:
    import relate
    with relate.connect(str(ATLAS), read_only=True) as c:
        rec = c.execute(_q("10_explain.cypher"), {"state": state}).single()
    out = {"state": state, "in_atlas": rec is not None, "atlas": rec.data() if rec else None,
           "cypher": [_cypher("10_explain.cypher", {"state": state}, ATLAS)]}
    if rec:
        out["atlas"]["next_moves"] = [m for m in out["atlas"]["next_moves"] if m][:8]
    if task_id:
        store = _task_store(task_id)
        with relate.connect(str(store), read_only=True) as c:
            r2 = c.execute(_q("11_explain_in_task.cypher"), {"state": state}).single()
        out["task"] = r2.data() if r2 else {"task": task_id, "note": "no run of this task reached this state"}
        out["cypher"].append(_cypher("11_explain_in_task.cypher", {"state": state}, store))
    if not rec:
        from .grammar import describe_key
        try:
            out["meaning"] = describe_key(state)
        except (ValueError, IndexError, KeyError):
            raise ValueError(f"not a state key: {state!r} (format R0E1T0P0|edit|X1)")
    return out


# ---- compact answers (the MCP default; detail=True returns the full dicts above) ----

def _pts(x) -> str:
    return f"{100 * x:+.1f}"


def _ci_pts(ci) -> str:
    return f"[{_pts(ci[0])}, {_pts(ci[1])}]" if ci and None not in ci else "[no CI]"


def _pct(x) -> str:
    return f"{100 * x:.1f}%"


_DID = {"search": "searched", "view": "read code", "create": "created a file", "edit": "edited source",
        "edit_test": "edited a test or their own script", "run_tests": "ran the tests", "run_repro": "ran a script",
        "submit": "submitted", "other": None}


def _supported(m: dict | None) -> str | None:
    """A next move in words, only when its whole 95% interval is above zero."""
    if not m or not m["ci95"] or None in m["ci95"] or m["ci95"][0] <= 0 or not _DID.get(m["action"]):
        return None
    return f"runs that {_DID[m['action']]} next did better ({_pts(m['adv'])} pts {_ci_pts(m['ci95'])}, {m['runs']:,} runs)"


def due_rule(v: dict) -> dict | None:
    """The proven rule to speak about now, if any. check_me and the hook both ask here, so they agree on when."""
    return next((h for h in v["rules_hit"] if h["status"] == "passed" and h["active"]
                 and (not h.get("now") or h["now"]["due"])), None)


def next_move(v: dict) -> str | None:
    """The first suggestion the evidence supports, if any."""
    return next((t for t in map(_supported, v["best_next"]) if t), None)


def rule_message(v: dict, rule: dict) -> str:
    """What the live hook says: the light and the rule's own words, never the odds."""
    say = (rule.get("now") or {}).get("say") or [f"next: {rule['name']}: {rule['fix_hint']}"]
    return "\n".join([f"light: {v['light']} ({v['state']})", *say[:-1], f"{say[-1]} ({rule['id']})"])


def compact_check(v: dict) -> str:
    """At most 4 lines: the light, then either the run's own loop or the odds and a supported next move."""
    light, adv, sup = v["light"], v["adv_vs_base"], v["support"]
    rule = due_rule(v)
    dead = ", point of no return: under 5% of runs from here won" if light == "red" else ""
    if rule and rule.get("now") and rule["now"]["say"]:
        say = rule["now"]["say"]
        return "\n".join([f"light: {light} ({v['state']}){dead}", *say[:-1], f"{say[-1]} ({rule['id']})"])
    if v["meaning"] == "state not in the atlas" or adv["value"] is None:
        return f"light: {light} ({v['state']}, not enough runs here to tell)" + (
            f"\nnext: {rule['fix_hint']} ({rule['id']})" if rule else "" if light == "amber" else "\nnext: keep going")
    odds = (f"odds: {_pts(adv['value'])} pts vs task base rate {_ci_pts(adv['ci95'])}, "
            f"{sup['runs']:,} runs on {sup['tasks']:,} tasks" if adv["from"] == "state" else
            f"odds: {_pts(adv['value'])} pts vs task base rate (rare state: estimate from runs at the same milestones)")
    lines = [f"light: {light} ({v['state']})", odds]
    move = next_move(v)
    if light == "red":
        nxt = "point of no return: under 5% of runs from here won. Step back, re-read the issue, reproduce first"
        if move:
            nxt += f"; {move}"
    elif rule:
        nxt = f"{rule['id']} {rule['name']}: {rule['fix_hint']}"
    elif light == "amber":
        nxt = move     # nothing supported to suggest: leave the line out
    else:
        nxt = "keep going"
    if nxt:
        lines.append(f"next: {nxt}")
    return "\n".join(lines)


def compact_wrong_turn(w: dict) -> str:
    if not w["found"]:
        return f"no wrong turn found for {w['task']} (no split with non-overlapping 95% CIs)"
    ci = lambda c: f"[{_pct(c[0])}, {_pct(c[1])}]"
    return (f"wrong turn: {w['wrong_turn_state']}, reached by {w['runs_reached_it']} runs "
            f"(task base rate {_pct(w['task_base_rate'])})\n"
            f"winners: {w['winners_next']} to {w['winners_next_state']} won {_pct(w['winners_rate'])} {ci(w['winners_ci'])}, n={w['winners_n']}; "
            f"losers: {w['losers_next']} to {w['losers_next_state']} won {_pct(w['losers_rate'])} {ci(w['losers_ci'])}, n={w['losers_n']}")


def compact_explain(e: dict) -> str:
    if not e["in_atlas"]:
        return f"{e['state']}: {e.get('meaning', 'not in the atlas')}; no runs in the atlas reached it"
    a = e["atlas"]
    lines = [f"{a['state']}: {a['meaning']}",
             f"{a['runs']:,} runs on {a['tasks']:,} tasks, {_pts(a['adv_vs_task_base_rate'])} pts vs task base rate "
             f"{_ci_pts(a['adv_ci95'])}"]
    if e.get("task") and "runs" in e["task"]:
        t = e["task"]
        lines.append(f"in {t['task']}: {t['resolved_runs']} of {t['runs']} runs from here won "
                     f"(task base rate {_pct(t['task_base_rate'])})")
    elif a["next_moves"]:
        m = a["next_moves"][0]
        lines.append(f"best next: {m['action']} ({_pts(m['adv'])} pts {_ci_pts(m['ci'])}, {m['runs']:,} runs)")
    return "\n".join(lines)
