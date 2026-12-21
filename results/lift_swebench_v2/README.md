# SWE-bench Verified lift, attempt 2

Not to be confused with `results/lift_v2*.json`, which come from the older synthetic 15-task bench.

Design, code and task list: `bench/swebench_v2/` (`agent.py`, `modal_app.py`, `tasks.json`). Attempt 1 and why it
stopped: `results/lift_swebench_v1/README.md`.

- Agent: one tool-calling loop (bash, edit, create, submit), 40 turns, in the task's official SWE-bench image on a
  Modal Sandbox. Model: NVIDIA Nemotron 3.5 Lightning 30B A3B on Fireworks serverless
  (`accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b`, temperature 0.6, top_p 0.95).
- Arms: `base` (no Snag) and `snag` (Snag's MCP server over stdio, `check_me` and `explain`, plus Snag's own one-line
  instruction). Same tasks, seeds, prompt and budget otherwise.
- Solve: the SWE-bench harness's `run_instance_modal` reports the instance resolved (every FAIL_TO_PASS and
  PASS_TO_PASS test passes). Empty or unappliable patches count as unsolved.
- Snag's atlas has no SWE-bench Verified task or repo (0 of 620 tasks, 0 of 395 repos), so this measures transfer.

## smoke/ (2026-12-21): 5 tasks x 2 arms x seed 1

| arm | solved | notes |
|---|---|---|
| base | 2 / 5 | |
| snag | 3 / 5 | the model called Snag 0 times in 5 runs |

The difference is noise: Snag was offered but never called, so the snag arm differed only by two unused tools and one
prompt line. 3 of the 4 usable pairs still flipped outcome, which is how large run-to-run variance is here. Both
scikit-learn runs died on a harness bug (a file write passed through a command-line argument over 64 KiB), fixed
after this smoke test; `django-11206/base` has an empty patch because its last turn ran `git stash` and the budget ran
out (a real outcome, kept).

Spend: Fireworks $0.066 (exact, from token usage), Modal $0.81 (Modal's billing report, includes a self-test and
first image pulls). Per run: `smoke/costs.json`. Files: `runs.jsonl` (one record per run, graded), `trajectories/`
(every turn: reasoning, tool calls, outputs, the .traj Snag read), `gold.jsonl` (reference patches: 5 of 5 pass),
`progress.log`, `ledger.jsonl`.
