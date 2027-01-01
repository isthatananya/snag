"""python -m checkagent report <dirs or files> [--format md|json] [--fail-on RULE>N ...] [--out FILE]

Rules and lights as eval metrics for a batch of agent logs (any adapter:
Claude Code or Codex .jsonl, SWE-agent .traj). Per run: the light after every step,
where it first went red, which doom-loop rules fired and where, and how many
steps came after the first red light or the first proven-rule hit. Plus a
batch summary.

A folder is read with everything below it. Claude Code subagents' logs count as
runs of their own. Forked and resumed sessions are listed, but only the longest
one counts. Logs in which the agent took no steps are left out.

--fail-on makes it a CI gate. Exit code 1 when any threshold is crossed:
  CA001>5     more than 5 runs hit rule CA001
  CA003>10%   more than 10% of runs hit rule CA003
  red>0       any run went red (passed a point of no return)
  wasted>15%  more than 15% of all steps came after a red light or a proven-rule hit

Lights use the same rules as queries/09_check_me.cypher, computed in memory from
one read of data/atlas.rl (tests/test_report.py checks them against the query).
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

import relate

from .adapters import detect
from .check import ATLAS
from .grammar import walk_actions
from .rules import fire, statuses

LOAD = """
MATCH (p:Pattern {kind: 'state'})
RETURN p.key AS key, p.dead AS dead, p.low_support AS low, p.mean_adv AS adv, p.n_runs AS n
"""


class AtlasLights:
    """Query 09's light, for many keys at once: state light if well supported, else milestone fallback."""

    def __init__(self, atlas: Path = ATLAS):
        with relate.connect(str(atlas), read_only=True) as c:
            self.p = {r["key"]: r for r in (x.data() for x in c.execute(LOAD).fetchall())}
        self._ms: dict[str, float | None] = {}

    def milestone_adv(self, key: str) -> float | None:
        if key == "start":
            return None
        sig = (key[:4], key[6:8], key[-2:])
        if sig not in self._ms:
            num = den = 0.0
            for k, r in self.p.items():
                if k == "start" or r["low"] or (k[:4], k[6:8], k[-2:]) != sig:
                    continue
                num += r["n"] * r["adv"]
                den += r["n"]
            self._ms[sig] = num / den if den > 0 else None
        return self._ms[sig]

    def light(self, key: str) -> tuple[str, float | None]:
        p = self.p.get(key)
        if p is not None and p["dead"]:
            return "red", p["adv"]
        if p is not None and not p["low"]:
            return ("amber" if p["adv"] < 0 else "green"), p["adv"]
        m = self.milestone_adv(key)
        if m is None:
            return "unknown", None
        return ("amber" if m < 0 else "green"), m


def collect(paths) -> list[Path]:
    out = []
    for p in map(Path, paths):
        if p.is_dir():
            out += sorted(x for x in p.rglob("*") if x.suffix in (".jsonl", ".traj", ".json"))
        elif p.exists():
            out.append(p)
        else:
            raise FileNotFoundError(p)
    return out


def run_report(path: Path, lights: AtlasLights, passed: set) -> dict:
    ad = detect(path)
    steps = ad.parse(path)
    keys = walk_actions([s.token for s in steps]) if steps else []
    seq, red_at, dead = [], None, False
    for i, k in enumerate(keys):
        light, _ = lights.light(k)
        if light == "red":
            dead = True
            red_at = i if red_at is None else red_at
        seq.append("red" if dead else light)        # once past a point of no return, it stays red
    hits = fire(steps)
    proven_first = min((h["at_steps"][0] - 1 for h in hits if h["id"] in passed), default=None)
    first_bad = min(x for x in (red_at, proven_first) if x is not None) if (red_at is not None or proven_first is not None) else None
    n = len(steps)
    return {"file": str(path), "adapter": ad.name, "steps": n, "final_light": seq[-1] if seq else "unknown",
            "lights": "".join(x[0].upper() if x != "unknown" else "?" for x in seq),
            "first_red_step": None if red_at is None else red_at + 1,
            "steps_after_red": 0 if red_at is None else n - 1 - red_at,
            "rules_hit": {h["id"]: h["at_steps"] for h in hits},
            "first_proven_rule_step": None if proven_first is None else proven_first + 1,
            "steps_after_first_warning": 0 if first_bad is None else n - 1 - first_bad,
            "tokens": sum(s.tokens or 0 for s in steps) or None,
            "calls": call_ids(path),
            "acted": any(s.raw != "(end of session)" for s in steps),
            "subagent_of": _parent(path), "copy_of": None}


def _parent(path: Path) -> str | None:
    """Claude Code keeps a subagent's log in <session>/subagents/."""
    parts = Path(path).parts
    return parts[parts.index("subagents") - 1] if "subagents" in parts[1:] else None


# a call and its id, in the logs of Claude Code, Codex and Pi
_CALL = re.compile(r'"type": ?"(?:tool_use|toolCall|CommandExecution|FileChange)", ?"id": ?"([^"\\]+)"')


def call_ids(path: Path) -> list[str]:
    with open(path, encoding="utf-8", errors="replace") as f:
        return list(dict.fromkeys(i for line in f for i in _CALL.findall(line)))


def mark_copies(runs: list[dict]) -> None:
    """A forked or resumed session starts with a copy of the first one's calls. Counting both counts the same work
    twice, so a run that shares at least half its calls with a longer one is a copy of it."""
    kept: list[tuple[dict, set]] = []
    for r in sorted(runs, key=lambda r: -len(r["calls"])):
        mine = set(r["calls"])
        r["copy_of"] = next((Path(o["file"]).name for o, theirs in kept if mine and 2 * len(mine & theirs) >= len(mine)), None)
        if not r["copy_of"]:
            kept.append((r, mine))


def summarize(runs: list[dict]) -> dict:
    n = len(runs)
    steps = sum(r["steps"] for r in runs)
    ids = sorted({k for r in runs for k in r["rules_hit"]})
    return {"runs": n, "steps": steps,
            "final_lights": {c: sum(r["final_light"] == c for r in runs) for c in ("green", "amber", "red", "unknown")},
            "runs_went_red": sum(r["first_red_step"] is not None for r in runs),
            "steps_after_red": sum(r["steps_after_red"] for r in runs),
            "steps_after_first_warning": sum(r["steps_after_first_warning"] for r in runs),
            "pct_steps_wasted": round(100 * sum(r["steps_after_first_warning"] for r in runs) / steps, 2) if steps else 0.0,
            "rules": {i: {"runs": sum(i in r["rules_hit"] for r in runs),
                          "pct_runs": round(100 * sum(i in r["rules_hit"] for r in runs) / n, 1) if n else 0.0}
                      for i in ids}}


_FAIL = re.compile(r"^(CA\d{3}|red|wasted)\s*>\s*(\d+(?:\.\d+)?)(%?)$")


def check_thresholds(summary: dict, specs: list[str]) -> list[str]:
    crossed = []
    for spec in specs:
        m = _FAIL.match(spec.strip())
        if not m:
            raise ValueError(f"bad --fail-on {spec!r}; use e.g. CA001>5, CA003>10%, red>0, wasted>15%")
        what, num, pct = m.group(1), float(m.group(2)), m.group(3) == "%"
        if what == "wasted":
            val = summary["pct_steps_wasted"] if pct else summary["steps_after_first_warning"]
        elif what == "red":
            val = 100 * summary["runs_went_red"] / summary["runs"] if pct and summary["runs"] else summary["runs_went_red"]
        else:
            r = summary["rules"].get(what, {"runs": 0, "pct_runs": 0.0})
            val = r["pct_runs"] if pct else r["runs"]
        if val > num:
            crossed.append(f"{spec} (actual {val:g}{'%' if pct else ''})")
    return crossed


def to_md(runs: list[dict], s: dict, crossed: list[str]) -> str:
    extra = (f" {s['subagent_runs']} of them are subagents." if s.get("subagent_runs") else "") + (
        f" {s['copies']} more logs are copies of these (forked or resumed sessions) and are not counted." if s.get("copies") else "")
    L = ["# Snag report", "",
         f"{s['runs']} runs, {s['steps']} steps.{extra} Final lights: " +
         ", ".join(f"{v} {k}" for k, v in s["final_lights"].items() if v) + ".",
         f"{s['runs_went_red']} runs passed a point of no return. "
         f"{s['pct_steps_wasted']}% of steps came after the first red light or proven-rule hit.", ""]
    if s["rules"]:
        L += ["| rule | runs | % runs |", "|---|---|---|"]
        L += [f"| {i} | {v['runs']} | {v['pct_runs']}% |" for i, v in s["rules"].items()]
        L.append("")
    L += ["| run | steps | lights (G green, A amber, R red) | first red | rules (first step) | steps after first warning |",
          "|---|---|---|---|---|---|"]
    for r in runs:
        rules = ", ".join(f"{k}@{v[0]}" for k, v in r["rules_hit"].items()) or "-"
        name = Path(r["file"]).name + (f" (subagent of {r['subagent_of'][:8]})" if r.get("subagent_of") else "") + (
            f" (copy of {r['copy_of']})" if r.get("copy_of") else "")
        L.append(f"| {name} | {r['steps']} | `{r['lights']}` | {r['first_red_step'] or '-'} | {rules} "
                 f"| {r['steps_after_first_warning']} |")
    if crossed:
        L += ["", "**Thresholds crossed:** " + "; ".join(crossed)]
    return "\n".join(L) + "\n"


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(prog="checkagent report", description=__doc__.split("\n")[2])
    ap.add_argument("paths", nargs="+", help="log files or directories")
    ap.add_argument("--format", choices=["md", "json"], default="md")
    ap.add_argument("--fail-on", action="append", default=[], metavar="RULE>N")
    ap.add_argument("--out", help="write the report here instead of stdout")
    ap.add_argument("--atlas", default=str(ATLAS))
    a = ap.parse_args(argv)
    lights = AtlasLights(Path(a.atlas))
    passed = {k for k, v in statuses().items() if v == "passed"}
    runs, skipped = [], []
    named = set(map(Path, a.paths))
    empty = foreign = 0
    for f in collect(a.paths):
        try:
            r = run_report(f, lights, passed)
        except ValueError as e:
            skipped.append(f"{f}: {e}")
            foreign += f not in named
            if f in named:
                print(f"skipped {f}: {e}", file=sys.stderr)
            continue
        if r["acted"] or f in named:
            runs.append(r)
        else:
            empty += 1
    if foreign:
        print(f"skipped {foreign} files in these folders that are not agent logs (--format json lists them)", file=sys.stderr)
    if empty:
        print(f"skipped {empty} logs in which the agent took no steps", file=sys.stderr)
    if not runs:
        print("no readable agent logs found", file=sys.stderr)
        return 2
    mark_copies(runs)
    for r in runs:
        del r["calls"], r["acted"]
    s = summarize([r for r in runs if not r["copy_of"]])
    s["copies"] = sum(bool(r["copy_of"]) for r in runs)
    s["subagent_runs"] = sum(bool(r["subagent_of"]) and not r["copy_of"] for r in runs)
    crossed = check_thresholds(s, a.fail_on)
    text = json.dumps({"summary": s, "runs": runs, "thresholds_crossed": crossed, "skipped": skipped}, indent=1) \
        if a.format == "json" else to_md(runs, s, crossed)
    if a.out:
        Path(a.out).write_text(text, encoding="utf-8")
    else:
        sys.stdout.write(text)
    return 1 if crossed else 0


if __name__ == "__main__":
    raise SystemExit(main())
