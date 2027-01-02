"""checkagent check: the check-engine light for a partial agent run.

Give it the run so far, get back the atlas verdict: the state the run is in,
its within-task advantage with a 95% CI, the light (green / amber / red / unknown), and
what runs that reached the same state did next, ranked by advantage. It prints
the Cypher it ran. The verdict is computed by queries/09_check_me.cypher inside
Relate; no model is involved.

Doom-loop rules (rules/) that fire are listed; a passing rule firing at the
latest step turns a green light amber.

Input, any of:
  --log session.jsonl     any log an adapter reads (Claude Code, Codex, SWE-agent)
  --actions "search view run_repro! edit run_tests!"    compact history ("!" = step errored)
  --trajectory run.json   SWE-agent messages [{role, text}, ...]  or  [{action, error}, ...]
                          or {"actions": [...]}; "-" reads stdin

Usage:
  python -m checkagent.check --actions "view edit submit"
  python -m checkagent.check --trajectory examples/partial_run.json --json
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from .grammar import ACTIONS, walk_actions, walk_messages

ROOT = Path(__file__).resolve().parent.parent
ATLAS = ROOT / "data" / "atlas.rl"
QUERY = ROOT / "queries" / "09_check_me.cypher"

LIGHT = {"green": "\033[32m", "amber": "\033[33m", "red": "\033[31m", "unknown": "\033[90m"}
RESET = "\033[0m"
# What both red states in the atlas have in common (tests/test_check.py checks it).
RED = "finished without editing source: under 5% of runs that did this solved the task"


def tokens_from(obj) -> list[str]:
    """Normalise any supported input into compact action tokens."""
    if isinstance(obj, str):
        return obj.replace(",", " ").split()
    if isinstance(obj, dict):
        if "actions" in obj:
            return tokens_from(obj["actions"])
        if "trajectory" in obj:
            return tokens_from(obj["trajectory"])
        raise ValueError("expected 'actions' or 'trajectory' key")
    if not obj:
        return []
    first = obj[0]
    if isinstance(first, str):
        return list(obj)
    if "role" in first:
        return [s.action + ("!" if s.error else "") for s in walk_messages(obj)]
    if "action" in first:
        return [d["action"] + ("!" if d.get("error") else "") for d in obj]
    raise ValueError("unrecognised trajectory format")


def check(tokens: list[str], atlas: Path = ATLAS) -> dict:
    return check_all([tokens], atlas)[0]


def check_all(runs: list[list[str]], atlas: Path = ATLAS) -> list[dict]:
    """check() for several histories, opening the atlas once."""
    for t in (t for tokens in runs for t in tokens):
        if t.rstrip("!") not in ACTIONS:
            raise ValueError(f"unknown action {t!r}; expected one of {', '.join(ACTIONS)} (add ! for an error)")
    import relate      # slow to load, and the hook imports this module without needing it
    cypher = QUERY.read_text(encoding="utf-8")
    with relate.connect(str(atlas), read_only=True) as c:
        return [_checked(tokens, c.execute(cypher, {"actions": tokens}).single().data()) for tokens in runs]


def _checked(tokens: list[str], row: dict) -> dict:
    # The grammar is implemented twice (Python for the dataset, Cypher for live
    # agents). They must agree; fail loudly if they ever drift.
    py_key = walk_actions(tokens)[-1] if tokens else "start"
    if py_key != row["state"]:
        raise RuntimeError(f"grammar drift: python {py_key} vs cypher {row['state']}")
    row["steps"] = len(tokens)
    row["cypher"] = str(QUERY.relative_to(ROOT)).replace("\\", "/")
    return row


def pct(x) -> str:
    return "n/a" if x is None else f"{x * 100:+.1f} pts"


def render(v: dict, color: bool = True) -> str:
    c, r = (LIGHT[v["light"]], RESET) if color else ("", "")
    lines = [f"{c}[{v['light'].upper()}]{r}  after {v['steps']} steps: {v['state']}",
             f"  {v.get('meaning') or 'state not in atlas'}"]
    if v["enough_runs"]:
        lo, hi = v["adv_ci95"]
        lines.append(f"  odds vs this task's base rate: {pct(v['adv_vs_task_base_rate'])}"
                     f"  (95% CI {pct(lo)} .. {pct(hi)}; {v['runs_seen']} runs, {v['tasks_seen']} tasks)")
    else:
        lines.append("  not enough runs here to tell")
    if v["light"] == "red":
        lines.append(f"  {RED}")
    if v["best_next"]:
        lines.append("  what runs that got here did next (best first):")
        for m in v["best_next"]:
            lines.append(f"    {m['action']:<10} -> {m['next_state']:<24} {pct(m['adv']):>11}"
                         f"  CI [{pct(m['ci'][0])}, {pct(m['ci'][1])}]  n={m['runs']} tasks={m['tasks']}")
        w = v["worst_next"][0] if v["worst_next"] else None
        if w and w not in v["best_next"]:
            lines.append(f"  avoid: {w['action']} -> {w['next_state']}  {pct(w['adv'])}  n={w['runs']}")
    for h in v.get("rules_hit") or []:
        mark = "FIRING" if h["active"] else "fired"
        lines.append(f"  rule {h['id']} {h['name']} ({h['status']}, {mark} at steps {h['at_steps']}): "
                     + (" | ".join(h["now"]["say"]) if h.get("now") and h["now"]["say"] else h["fix_hint"]))
    lines.append(f"  cypher: {v['cypher']}")
    return "\n".join(lines)


def main(argv=None) -> int:
    import argparse
    ap = argparse.ArgumentParser(prog="checkagent check", description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--actions", help='compact history, e.g. "search view run_repro! edit"')
    g.add_argument("--trajectory", help="JSON file (or - for stdin)")
    g.add_argument("--log", help="any agent log an adapter reads: Claude Code or Codex .jsonl, SWE-agent .traj")
    ap.add_argument("--atlas", default=str(ATLAS))
    ap.add_argument("--json", action="store_true", help="print the verdict as JSON")
    ap.add_argument("--all-steps", action="store_true", help="check every prefix (replay)")
    a = ap.parse_args(argv)
    steps = None
    if a.actions is not None:
        toks = tokens_from(a.actions)
    elif a.log:
        from .adapters import parse
        if not Path(a.log).is_file():
            ap.error(f"no such file: {a.log}")
        steps = parse(a.log)
        toks = [s.token for s in steps]
    else:
        raw = sys.stdin.read() if a.trajectory == "-" else Path(a.trajectory).read_text(encoding="utf-8")
        toks = tokens_from(json.loads(raw))
    prefixes = [toks[:i] for i in range(1, len(toks) + 1)] if a.all_steps else [toks]
    out = [check(p, Path(a.atlas)) for p in prefixes]
    from .adapters.base import Step
    from .rules import fire
    if steps is None:
        steps = [Step(action=t.rstrip("!"), error=t.endswith("!")) for t in toks]
    for v in out:
        hits = fire(steps[: v["steps"]])
        v["rules_hit"] = hits
        v["state_light"] = v["light"]
        if any(h["status"] == "passed" and h["active"] for h in hits) and v["light"] in ("green", "unknown"):
            v["light"] = "amber"
    if a.json:
        print(json.dumps(out if a.all_steps else out[0], indent=1))
    else:
        print("\n\n".join(render(v, sys.stdout.isatty()) for v in out))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
