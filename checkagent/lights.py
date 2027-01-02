"""Query 09's answer for every state, in one small file, so the hook does not open the atlas on each call.

Opening the atlas takes longer than everything else the hook does. The answer depends only on the state
key, so all of them are asked for once (`install` does it) and kept in ~/.snag/lights.json. The file is
rebuilt when the atlas or the query changes. Same query, same numbers: tests/test_hook_speed.py compares.
"""
from __future__ import annotations

import json
import os
import sys

from .grammar import ACTIONS, walk_actions

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCES = [os.path.join(ROOT, *p) for p in (("data", "atlas.rl"), ("queries", "09_check_me.cypher"), ("results", "rules.json"), ("rules",))]
TABLE = os.environ.get("SNAG_LIGHTS") or os.path.join(os.path.expanduser("~"), ".snag", "lights.json")      # paths as strings: pathlib is slow to load


def _stamp() -> list:
    return [[p, s.st_size, s.st_mtime_ns] for p in SOURCES for s in [os.stat(p)]]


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
    from .rules import load_rules, statuses
    passed = [r for r in load_rules() if statuses().get(r.ID) == "passed"]
    table = {"stamp": _stamp(), "states": dict(zip(states, check_all(list(states.values())))),
             "rules_need_error": all(getattr(r, "NEEDS_ERROR", False) for r in passed)}
    os.makedirs(os.path.dirname(TABLE), exist_ok=True)
    tmp = f"{TABLE}.{os.getpid()}"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(table, f)
    os.replace(tmp, TABLE)                  # two hooks may build at once; each leaves a whole file
    return table


def load() -> dict:
    try:
        with open(TABLE, encoding="utf-8") as f:
            table = json.load(f)
        if table["stamp"] == _stamp() and "rules_need_error" in table:
            return table
    except (OSError, ValueError, KeyError):
        pass
    return build()


def light(tokens: list[str], table: dict | None = None) -> dict:
    """What check(tokens) returns, from the table."""
    return {**(table or load())["states"][walk_actions(tokens)[-1]], "steps": len(tokens)}
