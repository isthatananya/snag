# SWE-bench lift, attempt 1 (Dec 17 2026): records of a run that did not finish

Copied unchanged from the `check-agent` working tree, where they were untracked. No lift result came out of this run.

| file | what |
|---|---|
| `swebench_gold.json` | reference patch graded on Modal for the 60 pilot tasks (58 resolved) |
| `swebench_pilot_runs.jsonl`, `swebench_pilot_grades.json` | 120 "without" pilot runs (Claude Code, Haiku, 60 max turns), 92 resolved |
| `frozen_tasks.json` | the freeze: 6 tasks kept |
| `swebench_runs.jsonl` | the 16 main runs made (8 with, 8 without), never graded |
| `runner_stdout.log` | the runner's stdout; its stderr log was empty |
| `status_at_crash.json` | `results/lift_swebench.json` as it stood ("running") |
| `transcripts.tar.gz` | stream-json transcripts of the 136 agent runs |

## Why it stopped

The laptop rebooted uncleanly. Windows logged Kernel-Power event 41 ("rebooted without cleanly shutting down") at
22:34 IST on 2026-12-17. Run 17 (`pytest-dev__pytest-10051`, with, seed 2) made its last recorded tool call (a
PowerShell command) at 22:31:29; its temp directory was left behind with one edited file. Nothing restarted the
runner. The likely cause is memory pressure (7.7 GB RAM, a graph export ran out of memory in the same session), but
that is not proven.

## Why it would not have given a usable result anyway

- The freeze kept tasks with a pilot pass rate in [0.2, 0.8] over 2 seeds, i.e. exactly 1 of 2. Haiku passed 77% of
  pilot runs, so 6 tasks survived: 36 main runs, far too few for a useful interval.
- The 1,500 s per-run timeout was not enforced: `sphinx-doc__sphinx-7440` (without, s1) ran 2,906 s, `timed_out: false`.
- The "with" arm was the PostToolUse hook, not the MCP server, and the agent ran on Windows checkouts with no
  dependencies installed, so it could not run the task's tests.

Attempt 2 (`bench/swebench_v2/`, `results/lift_swebench_v2/`) fixes these.
