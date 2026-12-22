"""Query 09's answer for every state, in one small file, so the hook does not open the atlas on each call.

Opening the atlas takes longer than everything else the hook does. The answer depends only on the state
key, so all of them are asked for once (`install` does it) and kept in ~/.snag/lights.json. The file is
rebuilt when the atlas or the query changes. Same query, same numbers: tests/test_hook_speed.py compares.
"""
from __future__ import annotations

import json
import os
import sys
from pathlib import Path

from .grammar import ACTIONS, walk_actions

ROOT = Path(__file__).resolve().parent.parent
SOURCES = (ROOT / "data" / "atlas.rl", ROOT / "queries" / "09_check_me.cypher")
TABLE = Path.home() / ".snag" / "lights.json"


def _stamp() -> list:
    return [[str(p), p.stat().st_size, p.stat().st_mtime_ns] for p in SOURCES]


def every_state() -> dict[str, list[str]]:
    """Each state key the grammar can reach -> a shortest action history that ends in it."""
    out, todo = {}, [[]]
    for path in todo:                       # breadth first; `todo` grows while we walk it
        for a in ACTIONS:
            for t in (a, a + "!"):
                new = [*path, t]
                key = walk_actions(new)[-1]
                if key not in out:
                    out[key] = new
                    todo.append(new)
    return out


def build() -> dict:
    if sys.flags.no_site:                   # the hook starts without site-packages, and Relate lives there
        import site
        site.main()
    from .check import check_all
    states = every_state()
    table = {"stamp": _stamp(), "states": dict(zip(states, check_all(list(states.values()))))}
    TABLE.parent.mkdir(parents=True, exist_ok=True)
    tmp = TABLE.with_name(f"{TABLE.name}.{os.getpid()}")
    tmp.write_text(json.dumps(table), encoding="utf-8")
    os.replace(tmp, TABLE)                  # two hooks may build at once; each leaves a whole file
    return table


def light(tokens: list[str]) -> dict:
    """What check(tokens) returns, from the table."""
    try:
        table = json.loads(TABLE.read_text(encoding="utf-8"))
        if table["stamp"] != _stamp():
            table = build()
    except (OSError, ValueError, KeyError):
        table = build()
    return {**table["states"][walk_actions(tokens)[-1]], "steps": len(tokens)}
