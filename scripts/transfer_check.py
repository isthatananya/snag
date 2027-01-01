"""Do the atlas odds rank other agents' sessions too? A rough check on logs you have.

    python scripts/transfer_check.py ~/.claude/projects [more folders]

The odds come from SWE-agent runs with known outcomes. A Claude Code or Codex log has no outcome, so this uses a
stand-in: among runs that edited source, did the last test or script run after the last edit come out clean? At steps
3, 5 and 10 it then asks how well the atlas ranks the clean endings above the others (AUROC, 0.5 is chance).

Read the answer with care:
  * the stand-in comes from Snag's own parser. It is not "the task was solved".
  * runs on different tasks are pooled, so easy and hard tasks are mixed. The published AUROC compares within a task.
  * the 95% interval is a bootstrap over runs. With a few runs in either group it is wide, and the answer is
    "inconclusive", which is not the same as "the odds don't carry over".
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from checkagent.adapters import detect  # noqa: E402
from checkagent.grammar import parse_key, walk_actions  # noqa: E402

KS, MIN_STEPS, MIN_GROUP, BOOT, SEED = (3, 5, 10), 15, 10, 2000, 7


def auroc(good, bad) -> float:
    d = np.subtract.outer(np.asarray(good, float), np.asarray(bad, float))
    return float(((d > 0) + 0.5 * (d == 0)).mean())


def interval(good, bad) -> tuple[float, float]:
    rng = np.random.default_rng(SEED)
    good, bad = np.asarray(good, float), np.asarray(bad, float)
    lo, hi = np.percentile([auroc(rng.choice(good, len(good)), rng.choice(bad, len(bad))) for _ in range(BOOT)], [2.5, 97.5])
    return float(lo), float(hi)


def verdict(rows: list[dict]) -> str:
    """One agent's answer from its rows. Small groups are never more than inconclusive."""
    if not rows or any(min(r["clean"], r["other"]) < MIN_GROUP for r in rows):
        return "inconclusive"
    if all(r["ci95"][0] > 0.5 for r in rows):
        return "the odds rank these runs better than chance"
    if all(r["ci95"][1] < 0.6 for r in rows):
        return "the odds rank these runs no better than about chance"
    return "inconclusive"


def ended_clean(keys: list[str]) -> bool | None:
    """None when the run never edited source: then there is nothing to verify."""
    last = parse_key(keys[-1])
    return bool(last["P"]) if last["E"] else None


def load(folders) -> dict[str, list[list[str]]]:
    """agent -> token lists. A run that is the start of a longer one (a resumed session) is dropped."""
    found: dict[str, list[list[str]]] = {}
    for path in sorted(p for d in folders for p in Path(d).expanduser().rglob("*.jsonl") if "subagents" not in p.parts):
        try:
            ad = detect(path)
            steps = ad.parse(path)
        except ValueError:
            continue
        found.setdefault(ad.name, []).append([s.token for s in steps if s.raw != "(end of session)"])
    for name, runs in found.items():
        kept: list[list[str]] = []
        for r in sorted(runs, key=len, reverse=True):
            if not any(k[:len(r)] == r for k in kept):
                kept.append(r)
        found[name] = kept
    return found


def measure(runs: list[list[str]], advantage) -> list[dict]:
    """`advantage(state key)`: the atlas's number for a state, or None."""
    ends = [(walk_actions(r), ended_clean(walk_actions(r))) for r in runs if len(r) >= MIN_STEPS]
    rows = []
    for k in KS:
        scored = [(advantage(keys[k - 1]), clean) for keys, clean in ends if clean is not None]
        good, bad = ([a for a, c in scored if c is want and a is not None] for want in (True, False))
        if good and bad:
            rows.append({"step": k, "auroc": auroc(good, bad), "ci95": interval(good, bad), "clean": len(good), "other": len(bad)})
    return rows


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("folders", nargs="+")
    from checkagent.report import AtlasLights
    lights = AtlasLights()
    for name, runs in load(ap.parse_args(argv).folders).items():
        rows = measure(runs, lambda key: lights.light(key)[1])
        print(f"{name}: {len(runs)} runs, {sum(len(r) >= MIN_STEPS for r in runs)} with {MIN_STEPS} or more steps")
        for r in rows:
            print(f"  step {r['step']:>2}  AUROC {r['auroc']:.2f} (95% CI {r['ci95'][0]:.2f} to {r['ci95'][1]:.2f}), "
                  f"{r['clean']} clean endings and {r['other']} others")
        print(f"  {verdict(rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
