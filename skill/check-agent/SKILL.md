---
name: check-agent
description: Call the checkagent MCP tool check_me() right after a tool error and once before you say you are done.
---

Call `check_me()` with no arguments after a step that errored and once before finishing. It answers in at most 4 lines: the light, then your odds vs the task's base rate or the loop you are in, and a next move when there is one.

- green: keep going.
- amber: do what the `next` line says, if there is one.
- red: stop patching; re-read the issue and reproduce the bug first.

Odds from other runs, not orders: if your own evidence disagrees, trust it.
