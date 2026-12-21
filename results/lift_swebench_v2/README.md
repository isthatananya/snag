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

Correction (after smoke2): the grading sandboxes of both smoke tests leaked (see below), so the Modal figure here is
inflated.

Spend: Fireworks $0.066 (exact, from token usage), Modal $0.81 (Modal's billing report, includes a self-test and
first image pulls). Per run: `smoke/costs.json`. Files: `runs.jsonl` (one record per run, graded), `trajectories/`
(every turn: reasoning, tool calls, outputs, the .traj Snag read), `gold.jsonl` (reference patches: 5 of 5 pass),
`progress.log`, `ledger.jsonl`.

## smoke2/ (2026-12-21): 5 tasks x 3 arms x seed 1, 60 turns; GLM 5.3 Flash baseline

Changes since smoke: 60 turns; the harness calls `check_me` over MCP after every repo tool error (answer appended to
that tool's output) and at the first submit (held back with the answer; a second submit finishes); a third arm
`nudge` gets a fixed generic reminder at the same moments with the same hold; the ARG_MAX bug is fixed.

| model / arm | solved | mean turns | checks per run (error / submit) |
|---|---|---|---|
| Nemotron / base | 4 / 5 | 53.4 | 0 / 0 |
| Nemotron / snag | 4 / 5 | 50.2 | 9.0 / 0.6 |
| Nemotron / nudge | 4 / 5 | 38.6 | 7.4 / 1.0 |
| GLM 5.3 Flash / base | 5 / 5 | 18.4 | 0 / 0 |

Snag answered 48 times: 45 amber, 3 green. Most frequent advice: CA003 "error echo" (17), "view" (10), "runs here
did worse than their task's base rate; recheck your last change" (8), "create" (8). The model itself never called
Snag's tools.

Two problems found:

- Snag misread most of these runs. 539 of 682 Nemotron commands start with `cd /testbed && ...`; Snag's grammar
  classifies a command by its first word, so all of them became `other` (except pytest), and Snag saw no searches,
  views or repro runs. Its states and advice in smoke2 rest on that misreading.
- The SWE-bench harness's `run_instance_modal` never terminates its grading sandbox; under this deployed app each
  kept 4 CPUs until a 30-minute timeout. 18 were found running after smoke2 and terminated. `grade_job` now
  terminates them (verified: 0 left after a grade) and the orchestrator sweeps at the end of each phase.

Spend so far, all phases: $5.15 (Modal billing report $4.88, mostly the leak; Fireworks $0.28). The ledger on the
volume was synced to this figure. Per run: `smoke2/costs.json`.

## snagcheck/ (2026-12-21): snag arm only, 5 smoke tasks, seed 1, after the cd-prefix fix

In the history Snag reads, a leading `cd <path> &&` / `cd <path>;` is now stripped (the agent's commands run
unchanged). Re-classifying smoke2's commands this way moves `other` from 543 to 84. Solved 5 of 5. Snag answered 37
times: 13 green, 24 amber, 0 red. Advice was a bare action type ("view", "search", "other", "edit_test",
"run_tests") in 13 of 37 answers: the atlas stores 9 action types and no targets, and the compact answer prints the
top-ranked next move even when its interval spans zero (e.g. "view +0.2 pts [-3.1, +3.4]") or is negative.
Snag is used as shipped; this is a property of the product, not of the harness.

## calib/ (2026-12-21): difficulty calibration, base arm only, 50 tasks, seed 0; excluded from the analysis

Reference patches: 48 of 50 pass; `psf__requests-1766` and `psf__requests-1921` fail and are replaced, by the rule
fixed in `select_tasks.py`, with the first reserve tasks whose reference patch passes (`astropy__astropy-14096`,
`django__django-15278`; `calib/reserve_gold.jsonl`). The final list is `final` in `bench/swebench_v2/tasks.json`.

Nemotron, no Snag, 60 turns: 22 of 48 solved, 45.8% (Wilson 95% 32.6% to 59.7%); "<15 min" tasks 11/16,
"15 min - 1 hour" 11/32. 26 of 48 runs ended at the turn budget, 12 with an empty patch. Turns per solved task 102.5;
cost per solved task $0.057 at list price. Below the 70% line, so no harder tasks were swapped in.

Spend so far, all phases: $7.36 (Modal billing report $6.57, Fireworks $0.79).
