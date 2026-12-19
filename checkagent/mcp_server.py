"""Snag MCP server: three read-only tools over stdio.

    python -m checkagent mcp            (what `checkagent install claude-code` registers)

Opens data/atlas.rl (and data/tasks/<task>.rl when a task id is given) read-only
through the embedded Relate Python API. Every answer includes the Cypher it ran.
Zero-code alternative: `relate serve --mcp stdio --database data/atlas.rl --read-only`
exposes raw `read_cypher` instead (see checkagent/mcp.md).
"""
from __future__ import annotations

import json
import os

from mcp.server.mcpserver import MCPServer
from mcp.types import ToolAnnotations

from . import tools

INSTRUCTIONS = """Odds for your run from 28,165 real agent runs. Call check_me() after a tool error and once before finishing."""

RO = ToolAnnotations(readOnlyHint=True, idempotentHint=True, openWorldHint=False)
server = MCPServer(name="checkagent", instructions=INSTRUCTIONS)


@server.tool(annotations=RO)
def check_me(steps: list[str] | None = None, session_path: str | None = None, detail: bool = False) -> str:
    """Your run's light, odds vs the task's base rate, and best next move. detail=True: full JSON."""
    v = tools.check_me(steps, session_path, cwd=os.getcwd())
    return json.dumps(v) if detail else tools.compact_check(v)


@server.tool(annotations=RO)
def wrong_turn(task_id: str, detail: bool = False) -> str:
    """Where a dataset task's winners and losers split."""
    w = tools.wrong_turn(task_id)
    return json.dumps(w) if detail else tools.compact_wrong_turn(w)


@server.tool(annotations=RO)
def explain(state: str, task_id: str | None = None, detail: bool = False) -> str:
    """What a state key like R0E1T0P0|edit|X1 means and how runs from it did."""
    e = tools.explain(state, task_id)
    return json.dumps(e) if detail else tools.compact_explain(e)


def main(argv=None) -> int:
    server.run("stdio")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
