"""Adapters: agent logs -> one Step schema. See TEMPLATE.md to add an agent."""
from __future__ import annotations

from .base import Adapter, Step, state_keys, tokens


def __getattr__(name):
    """ADAPTERS is made on first use: the hook reads one agent's logs and should not load the rest."""
    if name != "ADAPTERS":
        raise AttributeError(name)
    from .claude_code import ClaudeCodeAdapter
    from .codex import CodexAdapter
    from .pi import PiAdapter
    from .swe_agent import SWEAgentAdapter
    globals()["ADAPTERS"] = [PiAdapter(), CodexAdapter(), ClaudeCodeAdapter(), SWEAgentAdapter()]     # Pi first: its header is the most specific
    return globals()["ADAPTERS"]


def detect(path) -> Adapter:
    from pathlib import Path
    from . import ADAPTERS
    for a in ADAPTERS:
        if a.detect(Path(path)):
            return a
    raise ValueError(f"no adapter recognises {path}; supported: {', '.join(a.name for a in ADAPTERS)}")


def parse(path) -> list[Step]:
    from pathlib import Path
    return detect(path).parse(Path(path))


__all__ = ["ADAPTERS", "Adapter", "Step", "detect", "parse", "state_keys", "tokens"]
