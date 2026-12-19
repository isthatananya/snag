## Snag

A check-engine light for coding agents.

Evals tell you a coding agent failed. Snag tells you where.

It merges 28,165 real SWE-agent runs on 620 tasks into one graph per task. Runs that reach the same state share a node, and every edge carries a success rate from real outcomes. The wrong turn is the step where winners and losers split with non-overlapping confidence intervals.

- **Where runs go wrong.** Failed runs first enter a point of no return (a state from which under 5% of the task's other runs won) at a median step 5, then keep going a median 13 more steps. 9.7% of all agent steps come after the run has already lost.
- **The wrong turn.** On 33 tasks, winners and losers split at one state with non-overlapping 95% CIs on their next step. 51.4% of the failed runs on those tasks took the losing branch there.
- **Early warning.** From a run's first 10 steps, the graph tells same-task winners from losers with AUROC 0.64, against 0.57 for the best baseline.
- **Doom loops, gated on evidence.** Two rules pass a held-out, length-matched gate: the same error 3 times (-21.9 pts resolve rate) and 2 rejected edits in a row (-13.3 pts).
- **A reward and an environment for RL.** Potential-based shaping from the graphs, and `reset`/`step` episodes that can start at a task's wrong turn, replayed from a real run and checked state by state.

It plugs into agents (a Claude Code hook by default, or an MCP server), eval pipelines (`report --fail-on`) and RL trainers. No model touches a label, a state, a rule, a verdict or a reward. Every number is a count in a graph, with a 95% CI, and its Cypher is one call away.

What it has not shown: that an agent using it solves more tasks. Two live benches measured no lift (below).

## Install (Claude Code)

The Python module and CLI are still named `checkagent` so existing commands and integrations keep working.

```bash
git clone https://github.com/isthatananya/snag && cd snag
python -m pip install -r requirements.txt          # relate-db, mcp, numpy, scikit-learn, pyarrow, pytest
python -m checkagent install claude-code           # adds the PostToolUse hook
```

By default `install` adds a PostToolUse hook to `~/.claude/settings.json` (`python -m checkagent hook`). It is silent while the light is green and adds 3 lines to the agent's context when the light turns amber or red or a proven rule fires, once per new state. The agent makes no tool calls and takes no extra turns.

`install claude-code --mcp` registers the MCP server instead (`claude mcp add checkagent --scope user -- <python> -m checkagent mcp`) and copies [skill/check-agent](skill/check-agent/SKILL.md) to `~/.claude/skills/`, so the agent can ask on demand: after a tool error and once before it says it is done. Answers are 3 lines; `detail=True` returns the full payload with CIs and the Cypher. Any MCP host works: the server is plain stdio (`python -m checkagent mcp`).

**Token cost** ([results/token_overhead.json](results/token_overhead.json), bench v2, Claude Haiku, 15 tasks × 3 seeds): the hook adds 1.3% input tokens (95% CI -6.8% to 10.7%). The MCP route adds 57.3% (41.2% to 74.7%), mostly from the extra turns the tool calls and the re-checks they prompt (8.6 turns vs 5.9). Shorter answers alone did not move it: 60.9% with full JSON answers, 57.3% with 3-line ones.

Zero-code alternative, raw Cypher over the atlas with the `relate` CLI instead of the three tools: `claude mcp add checkagent -- relate serve --mcp stdio --database "$(pwd)/data/atlas.rl" --read-only` plus [skill/check-agent-cypher](skill/check-agent-cypher/SKILL.md). See [checkagent/mcp.md](checkagent/mcp.md).

## The three MCP tools

| tool | input | returns |
|---|---|---|
| `check_me` | nothing (reads the current Claude Code session), or `steps`, or `session_path`; `detail` | 3 lines: the light, the odds vs the task's base rate with a 95% CI, the best next move (or "keep going") |
| `wrong_turn` | `task_id`; `detail` | where that task's winners and losers split: both branches with rates, CIs and n |
| `explain` | `state`, optional `task_id`; `detail` | what the state means, its runs and within-task advantage with CI, the best next move |

```text
light: amber (R1E1T0P0|edit|X1)
odds: -7.1 pts vs task base rate [-9.8, -4.5], 2,293 runs on 171 tasks
next: CA001 edit-reject spiral: Stop editing. Re-read the exact lines you are changing (with line numbers), then make one small edit.
```

`detail=True` returns the full JSON: `adv_vs_base` with CI, `support`, `best_next` (top 3 with adv, CI, n), `avoid`, `rules_hit`, and `cypher` (the saved query, its store and its parameters).

**The hook:** `python -m checkagent hook` is a Claude Code PostToolUse hook. It stays silent while the light is green and adds the same 3 lines to the agent's context when the light turns amber or red or a proven rule fires, once per new state. This is the default install; see the token cost above.

**Light:** green means runs in this state did at least as well as their task's base rate. Amber means they did worse, or a rule that passed the evidence gate is firing right now. Red is a point of no return: of the 10 or more runs that reached this state, under 5% ever won.

The same check from a shell, on any log:

```bash
python -m checkagent check --actions "search view edit! edit!"
python -m checkagent check --log ~/.claude/projects/<project>/<session>.jsonl --all-steps
```

## Doom-loop rulebook

Rules are small Python files in [rules/](rules), one per file, that flag a pattern in a run's steps. They overlay the graphs and never change them. A rule only moves the light after it passes an **evidence gate** on the 124 held-out tasks (`python -m checkagent rules eval`). Its effect must be negative with a 95% CI below 0, both against same-task runs that never hit it and against same-task runs that lasted at least as long. It also needs at least 50 hitting runs across 10 tasks.

| rule | status | held-out effect, pts (95% CI) | length-matched | held-out hits |
|---|---|---|---|---|
| CA001 edit-reject spiral: 2+ rejected or erroring edits in a row | **passed** | -13.3 (-19.6 to -6.8) | -11.2 (-17.5 to -4.7) | 1032 runs, 116 tasks |
| CA003 error echo: the same error 3+ times | **passed** | -21.9 (-26.2 to -17.5) | -20.0 (-24.5 to -15.1) | 1349 runs, 120 tasks |
| CA002 read loop: same file opened 3+ separate times, no edit | unproven | -5.4 (-13.3 to +1.6) | -0.6 (-7.9 to +6.6) | 445 runs, 84 tasks |
| CA004 search spiral: 6+ searches or views in a row | unproven | -2.3 (-6.7 to +2.1) | -0.9 (-5.1 to +3.6) | 1548 runs, 117 tasks |
| CA005 unverified submit: submit with no clean run after the last edit | unproven | +8.1 (+3.4 to +13.1) | +8.7 (+3.4 to +13.7) | 1753 runs, 105 tasks |

Full table: [rules/RESULTS.md](rules/RESULTS.md). The two rules that pass describe 16.6% and 27.4% of all held-out steps as coming after the rule first fired. CA005's raw effect points the "wrong" way because its comparison group includes runs that never submitted. Its decision-matched control compares, within a task, runs that left the same state after their last edit and then submitted with or without verifying: -3.4 pts (-9.8 to +3.3) held out, so it stays unproven and out of the light. Adding a rule: [CONTRIBUTING.md](CONTRIBUTING.md).

## Rules and lights as eval metrics

```bash
python -m checkagent report runs/ --format md --fail-on "CA003>10%" --fail-on "red>0"
```

For a batch of logs from any supported agent, `report` gives per-run lights, where each run first went red, rule hits with step numbers, and the steps spent after the first red light or proven-rule hit. It also prints a batch summary. `--fail-on` exits non-zero when a threshold is crossed, so you can use it in CI: `CA001>5` (more than 5 runs), `CA003>10%` (of runs), `red>0`, `wasted>15%` (of steps). Agents supported today: Claude Code and SWE-agent ([checkagent/adapters/](checkagent/adapters); add yours with [TEMPLATE.md](checkagent/adapters/TEMPLATE.md)).

## A process reward and an environment for RL

[checkagent/rl/reward.py](checkagent/rl/reward.py) turns the graphs into potential-based reward shaping: `Phi(s)` is a state's advantage over its task's base rate, shrunk toward 0 at low support, and `F_t = gamma * Phi(s_{t+1}) - Phi(s_t)`. Being potential-based (Ng, Harada and Russell, 1999), it cannot change the optimal policy. It moves credit to the step that changed the odds, such as a rejected edit, instead of the end of the episode. Offline, on held-out tasks, the shaping collected by step k separates same-task winners from losers with AUROC 0.55 [0.53, 0.58] at k = 5 and 0.59 [0.56, 0.62] at k = 10. Real and small.

[checkagent/rl/env.py](checkagent/rl/env.py) wraps it in `reset(task, start="beginning" | "wrong_turn")` and `step(action)`. Each step runs in a sandbox (local, Docker or Modal), goes through the dataset's grammar and returns the observation, the shaped reward, done, and the state, light and rules hit. The episode return is tests pass (0 or 1) plus `LAMBDA` times the summed shaping. `start="wrong_turn"` replays a real run of the task up to its wrong turn and accepts it only if every replayed state matches the record, so training can start at the decision that separates winners from losers. A GRPO smoke test on Modal (Qwen2.5-0.5B-Instruct, 3 tasks, groups of 4, 3 iterations, 217.6 GPU seconds, about $0.05) ran policy, env, shaped reward, tests and gradient steps end to end ([results/rl_smoke.json](results/rl_smoke.json)). It shows the plumbing works, not that anything was learned: none of its 36 episodes passed the tests. Details, the curriculum and the limits: [docs/rl.md](docs/rl.md).

## Results

Data: `nebius/SWE-agent-trajectories`, tasks with at least 10 runs, 3 wins and 3 losses. That gives 620 tasks and 28,165 runs. A seeded 80/20 task split puts 496 train tasks in the atlas and holds out 124 test tasks for every metric. Within-task scores use 5-fold cross-fitting inside each task, so a run is scored by a graph built without its fold. 95% CIs come from a cluster bootstrap over tasks.

**Why within task.** Hard tasks make agents both flail *and* fail, so "runs that did X failed more" mostly measures task difficulty. Every effect here is a state's rate minus *that same task's* base rate. Pooled across tasks, the task's base rate alone scores AUROC 0.75 for early warning, so we don't lead with pooled numbers.

**Early warning: tell winners from losers of the same task from the first k steps** (AUROC within task; [results/metrics.json](results/metrics.json)).

| Method | k = 3 | k = 5 | k = 10 |
|---|---|---|---|
| Task graph, path so far | 0.528 [0.508, 0.548] | 0.550 [0.519, 0.586] | **0.643 [0.602, 0.682]** |
| Task graph, current state | 0.539 [0.521, 0.558] | 0.552 [0.527, 0.579] | 0.598 [0.556, 0.642] |
| Atlas (cross-task, train tasks only) | 0.522 [0.505, 0.540] | 0.551 [0.520, 0.583] | 0.583 [0.545, 0.626] |
| Heuristics (steps, last error, edited before reproducing) | 0.525 [0.507, 0.542] | 0.537 [0.509, 0.562] | 0.574 [0.535, 0.607] |
| Bag of action types (logistic regression) | 0.533 [0.513, 0.554] | 0.542 [0.511, 0.575] | 0.550 [0.507, 0.591] |
| Task base rate | 0.500 | 0.500 | 0.500 |

At 3 and 5 steps no method separates same-task winners from losers well, the graph included. By 10 steps the task graph is clearly ahead: 0.64 against 0.57 for the best baseline.

**Where runs are lost** ([results/headlines.json](results/headlines.json), held-out tasks):
- **9.7%** of all agent steps came after the run had already lost, past a state that under 5% of the task's other runs (at least 10) ever recovered from.
- The median doomed run crossed its point of no return at **step 5**, then kept going a median **13 more steps**.
- On the 33 held-out tasks with a wrong turn, **51.4%** of failed runs took the losing branch there.

**Stop doomed runs early** ([results/early_stop.json](results/early_stop.json)). Stop a run when it enters a state from which under X% of the task's other runs won:

| Threshold | Steps saved | Tokens saved | Wins lost |
|---|---|---|---|
| 2% | 6.1% | 6.5% | 1.3% |
| 5% | 9.7% | 10.0% | 2.2% |
| 10% | 17.0% | 17.4% | 4.7% |

This works within task only. The cross-task atlas has just 3 dead patterns, so on its own it saves under 0.3% of steps: points of no return are task-specific.

**Habits, measured within task** (atlas, 496 train tasks; `queries/03_behaviors.cypher`):

| Habit | Effect on resolve rate | 95% CI | Tasks |
|---|---|---|---|
| After the last edit, a test or script came back clean | **+15.1 pts** | [+12.5, +17.7] | 442 |
| Edited a test file or a scratch script | +3.0 | [+0.6, +5.4] | 291 |
| Ran the test suite | +0.2 | [-4.5, +4.9] | 102 |
| Reproduced the bug before the first edit | **-4.4** | [-8.1, -0.6] | 158 |
| Submitted right after an error | -6.5 | [-11.2, -1.8] | 128 |
| Had an edit rejected for syntax errors | -9.2 | [-11.6, -6.8] | 448 |
| Never edited a source file | -37.6 | [-41.1, -34.1] | 192 |

We report one surprise as found: in this data, reproducing the bug before editing slightly *lowers* the odds within task. Verifying after the edit is what matters.

**Does a live agent do better when it can check itself?** Not measurably yet. Both benches were at ceiling.

| bench | tasks x seeds | | resolved | mean steps | mean input tokens | mean time |
|---|---|---|---|---|---|---|
| v1 ([results/lift.json](results/lift.json)) | 12 x 1 | without | 12 / 12 | 5.2 | | 11 s |
| | | with Snag | 10 / 11 | 6.1 | | 29 s |
| v2 ([results/lift_v2.json](results/lift_v2.json)) | 15 x 3 | without | 45 / 45 | 5.8 [5.3, 6.3] | 126k [116k, 137k] | 16.2 s [14.4, 18.3] |
| | | with Snag | 45 / 45 | 6.4 [5.8, 7.0] | 203k [193k, 214k] | 22.4 s [20.8, 24.2] |

**No lift measured.** Claude Haiku (`claude-haiku-5-5`, Claude Code headless, 40 max turns) solved every v2 task in both arms, so the resolve-rate difference is 0 [0, 0] and the bench cannot show a lift either way. Snag cost something: +0.6 steps per run [+0.1, +1.2], and about 61% more input tokens, mostly the MCP tool definitions plus 1.4 `check_me` calls per run. v2 has 15 tasks: 5 loop traps (misleading errors, a flaky test, easy mis-edits, an import cycle) and 10 multi-file bugs. Each task was validated (the hidden test fails on the bug and passes on a reference fix); task difficulty was calibrated only on unscored pilot runs without Snag ([results/lift_v2_pilot.jsonl](results/lift_v2_pilot.jsonl)). Paired by task and seed; CIs are a cluster bootstrap over tasks. A bench hard enough to leave room for a lift (SWE-bench Verified in containers) is on the [roadmap](ROADMAP.md).

## How the graphs are stored

In Neo4j's embedded graph DB (`relate-db`): single-file `.rl` stores, committed to the repo. No server, no account, no Docker.

| Store | What it holds | Why a separate file |
|---|---|---|
| `data/tasks/<task>.rl` (620) | `(:Task)`, `(:Run)-[:VISITS {step}]->(:State)`, `(:State)-[:NEXT]->(:State)`, `(:State)-[:WRONG_TURN]->(:Task)` | One small graph per task. Rates must never mix tasks, and a tiny store per job is cheap. |
| `data/atlas.rl` | `(:Pattern)-[:SEEN_IN {adv}]->(:Task)`, `(:Pattern)-[:LEADS_TO]->(:Pattern)`, `(:Run)` | Cross-task lessons, built from the 496 train tasks only. This is what agents query. |
| `runs_tmp/<run>.rl` | one live run | Throwaway store per live job, merged append-only into the atlas when the run ends. |

The graph does the work; it isn't just storage. Python only loads raw facts (which run visited which state at which step). Everything else is Cypher inside the graph DB ([checkagent/cypher.py](checkagent/cypher.py), [checkagent/build_atlas.py](checkagent/build_atlas.py)):

- state and edge success rates with Wilson 95% CIs, and each state's advantage over its task's base rate
- `NEXT` edges derived from consecutive `VISITS`
- the `WRONG_TURN`: the state whose best and worst next steps (at least 5 runs each) split the most, kept only if their CIs don't overlap
- dead states: at least 10 runs reached it, and under 5% of them resolved
- atlas effects: mean within-task advantage across tasks, with a CI over tasks
- the live check: [queries/09_check_me.cypher](queries/09_check_me.cypher) takes an agent's action history and walks the state grammar *inside Cypher* with `reduce`. It finds the state in the atlas and returns the light plus the best next moves. The MCP server opens the stores read-only through the embedded Python API and runs the same saved queries (`09`, `01`, `10`, `11`). Tests assert that Cypher and the Python grammar agree.

The rulebook's evidence gate and the RL check need per-run step sequences, not graphs. They read `data/paths.parquet` (2 MB: step tokens, repo-relative targets, error hashes, outcome; no code or raw text), built by `scripts/build_paths.py` from the same parse that built the graphs, and checked step for step against it.

**Named queries** you can rerun, in [queries/](queries): wrong turn per task, top atlas states, within-task habits, what winners did next, routes that avoid a trap, points of no return, early warning at k, atlas overview, check-me, explain.

```bash
relate query -d data/tasks/ByteInternet__pip-install-privates-20.rl --read-only < queries/01_wrong_turn.cypher
relate query -d data/atlas.rl --read-only < queries/03_behaviors.cypher
```

## The state grammar

Each agent step becomes one action: `search | view | create | edit | edit_test | run_repro | run_tests | submit | other`. Each run carries cumulative milestone flags:
- **R**: reproduced the bug (a script errored before the first source edit)
- **E**: edited source
- **T**: ran the test runner
- **P**: passing after the last edit
- **X**: this step's output was an error (not cumulative)

State key = `R{r}E{e}T{t}P{p}|action|X{x}`, e.g. `R1E1T0P1|run_repro|X0`. There is no step index, so equivalent states from different runs merge. The rules are deterministic regexes, unit-tested on real trajectories ([checkagent/grammar.py](checkagent/grammar.py)). Agents other than SWE-agent are mapped onto the same actions by adapters.

## Demo, explore, rebuild

```bash
make demo        # or: python -m checkagent.demo   (no keys, no downloads: counts, metrics, a live check, the site)
make test
```

- `site/`: a static page that reads a dropped log in the browser and lights each step, plus `explore.html` with all 133 tasks that have a wrong turn. Every number in `site/data/` is exported from the `.rl` files by `scripts/export_viewer.py`.
- Rebuild everything from the raw data:

```bash
hf download nebius/SWE-agent-trajectories --repo-type dataset --local-dir raw   # parquet shards to raw/data
make data graphs atlas eval paths rules site
```

## Limitations

- **Correlational.** A state with low odds is a warning, not a cause. Within-task comparison removes task difficulty, not every confound: an agent that is already confused both errors and fails.
- **SWE-agent data.** The graphs come from SWE-agent runs of Llama 3.1 8B, 70B and 405B on Python repos. Other agents are mapped onto the same actions, but their odds may differ. Neither live bench was hard enough to test transfer to Claude.
- **Coarse states.** States are coarse on purpose so runs merge. The regexes for "error" and "tests passed" are best effort.
- **Weak early signal.** Within task, the first 3 to 5 steps carry little signal for any method we tried.
- **Live counts.** They are recorded in the atlas (`live_n`) but don't move the light yet.

## Repo layout

```
checkagent/   grammar.py adapters/ tools.py mcp_server.py install.py check.py report.py rules.py rl/ live.py
              ingest.py build_task_graphs.py cypher.py build_atlas.py evaluate.py demo.py
rules/        CA001..CA005 *.py, RESULTS.md
queries/      01..11 *.cypher
data/         atlas.rl  tasks/*.rl  paths.parquet
results/      metrics.json early_stop.json headlines.json rules.json rl_reward.json lift*.json
bench/        v1: tasks.py run_lift.py transcripts/   v2: tasks.py tasks_hard.py run_lift_v2.py transcripts/
skill/        check-agent/ (MCP tools)  check-agent-cypher/ (raw Cypher route)
docs/         rl.md
site/  tests/
```

Apache-2.0. Dataset: [nebius/SWE-agent-trajectories](https://huggingface.co/datasets/nebius/SWE-agent-trajectories).
