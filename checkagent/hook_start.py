"""What the agent runs: python -S checkagent/hook_start.py [codex [--goal-check] | pi], with the event on stdin.
Without an argument the event is Claude Code's.

It runs after every tool call, so it starts as little as it can. PostToolBatch comes on top of the other
events and matters only when a call was rejected before it ran; without one we stop before importing anything.
-S skips site-packages, which only a rebuild of the light table needs (checkagent/lights.py adds them back).
"""
import sys

if __name__ == "__main__":
    data = sys.stdin.buffer.read()
    if b'"PostToolBatch"' in data and b"<tool_use_error>" not in data:
        raise SystemExit(0)
    import io
    import os
    sys.path[0] = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    sys.stdin = io.TextIOWrapper(io.BytesIO(data), encoding="utf-8")       # Windows would guess a code page
    from checkagent.hook import main
    raise SystemExit(main(sys.argv[1:], watchdog=True))
