# Snag

**Find the step where a coding agent went wrong.** Snag builds one graph per task from **28,165 SWE-agent runs across 620 tasks**. Replay a failure, compare the paths other agents took, or check a Claude Code session as it runs.

[**Install it**](docs/try-snag.md) · [**Try the replay**](https://snagcheck.vercel.app/#replay-panel) · [Check a log locally](https://snagcheck.vercel.app/#tool) · [Explore task graphs](https://snagcheck.vercel.app/explore.html) · [Read the results](#results)

<a href="https://snagcheck.vercel.app/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/snag-dark.png">
    <img alt="Snag highlights the fourth step of a coding agent's path through a graph of states. An edit was rejected." src="media/snag-light.png" width="100%">
  </picture>
</a>

## Start with one failed run

In the [20-step replay](https://snagcheck.vercel.app/#replay-panel), the agent reads `install.py` at step 3. Its next edit introduces a syntax error. The agent keeps working for another 16 steps.

Select **Compare paths**. From the same starting state, **29 of 36** runs with an accepted edit solved the task. **0 of 7** with a rejected edit did.

Why does the replay say **0 of 10**? The [branch counts](site/data/replay.json) describe one transition. The warning counts every other run that reached the same state, even by a different route. It excludes the run you're watching.

For your own run, drop a Claude Code `.jsonl` or SWE-agent `.traj` file into the [log checker](https://snagcheck.vercel.app/#tool). Your log stays in the browser. Open a step to see the supporting runs and query.

## Quick start

The Python package is called `checkagent`. The repository includes the graph data, so this example needs no API key, database server, or agent configuration. These commands were tested with Python 3.11 to 3.13. If `pip` refuses to install outside a virtual environment, follow [the setup guide](docs/try-snag.md).

```bash
git clone --depth 1 https://github.com/isthatananya/snag.git
cd snag
python -m pip install -r requirements.txt
python -m checkagent check --actions "search view edit! edit!"
```

The `!` marks an action that returned an error. The second failed edit triggers [CA001](rules/RESULTS.md). An excerpt from the CLI output follows.

```text
[AMBER]  after 4 steps: R0E1T0P0|edit|X1
  odds vs this task's base rate: -7.7 pts  (95% CI -9.7 pts .. -5.6 pts; 4657 runs, 355 tasks)
  rule CA001 edit-reject spiral (passed, FIRING at steps [4]): Stop editing. Re-read the exact lines
  you are changing (with line numbers), then make one small edit.
```

Across 355 tasks, runs that reached this state solved their task 7.7 percentage points less often than the average for that task. The estimate describes historical outcomes, so use it as a reason to inspect the edit.

### What works in each tool

| Tool | Log check (`check --log`, `report`) | Live warnings | Goal check (off by default, not ready) |
|---|---|---|---|
| Claude Code 2.1.139+ | Yes | Yes | Yes |
| Codex 0.177+ | Yes | Yes. A rejected patch is reported when the next patch is tried | Yes, for edits made with `apply_patch` |
| Cursor | Not yet | Not yet | Not yet |
| SWE-agent | Yes | No | No |

**The evidence comes from SWE-agent runs, not from these tools.** The odds, lights, and tested rules were computed from 28,165 recorded SWE-agent runs. In the other tools, Snag translates each step into the same actions and looks up what happened in those runs. Nobody has measured yet whether the same odds hold there.

### Check a log or a batch

Try the included [sample session](tests/fixtures/claude_code_session.jsonl), then replace the path with your own file or give `report` a directory.

```bash
python -m checkagent check --log tests/fixtures/claude_code_session.jsonl --all-steps
python -m checkagent report tests/fixtures/claude_code_session.jsonl --format md
```

The sample has eight steps and a light sequence of `GGAAAG??`, where `?` means no clear signal. For a CI job, the following command exits nonzero if more than 10% of runs repeat the same error at least three times.

```bash
python -m checkagent report runs/ --format md --fail-on "CA003>10%"
```

## Install (Claude Code)

Choose the hook for automatic warnings or MCP for on-demand questions. Keep the checkout and Python environment in place. The installer records their paths.

```bash
python -m checkagent install claude-code --dry-run
python -m checkagent install claude-code
```

The default installer adds a hook to `~/.claude/settings.json` or the directory set by `CLAUDE_CONFIG_DIR`. It needs Claude Code 2.1.139 or newer. The hook speaks only when one of the two [proven rules](#which-patterns-held-up) fires: the same error three times within five steps, not counting reads and searches (CA003), or two edits in a row that were rejected or failed (CA001). It never gives odds. For those, use `check` or ask `check_me`. It requires no extra tool call from the agent. Running the installer again upgrades an older install, and `--uninstall` removes it. The installer keeps the previous version of a settings file it changes next to it, as `settings.json.snag-backup`.

The hook listens to three events: `PostToolUse` for calls that succeeded, `PostToolUseFailure` for calls that failed, and `PostToolBatch` for calls rejected before they ran, such as an edit whose text isn't in the file.

> **Earlier versions missed failed tool calls.** Versions before Dec 23, 2026 listen only to `PostToolUse`, which Claude Code doesn't send when a call fails or is rejected. Warnings about repeated errors and rejected edits therefore didn't appear at the moment of the failure. If you installed one of them, update your copy and run the installer again.

### Check finished work (experimental)

    python -m checkagent install claude-code --finish-check

When Claude Code is about to finish a request that changed files, Codex gets the request and a copy of your folder, and tries the work out. If a command it ran contradicts your request, Claude Code sees that command and its output, and carries on. Otherwise Snag says nothing. It checks once per request.

You need the `codex` command, signed in. Each check uses your Codex allowance and sends the code Codex reads to OpenAI. The copy it works in includes files such as `.env`. It took about 15 to 20 seconds on tiny projects. On real projects it took 24 to 134 seconds. **It is not ready: it also held 4 of 5 correct changes there**, mostly over edge cases nobody had asked about. [Results](bench/recorded/README.md) To check a folder yourself:

    python -m checkagent finish path/to/project --request "what you asked for"

### Check it, and read its warnings

```bash
python -m checkagent doctor
python -m checkagent log
```

`doctor` runs the installed hook, for Claude Code and Codex, on a fake session that repeats one error, and shows what the agent would see. If the hook has failed, `doctor` also shows the latest failure, which is kept in `~/.snag/last-error.txt` and never interrupts the agent. `log` lists the warnings so far. They are kept in `~/.snag/warnings.jsonl` on your machine and can include error messages, file names, and parts of your request. In Claude Code, each warning also shows you one line as it happens.

**Nobody knows yet whether the warnings help.** To help find out, set `SNAG_TRIAL` to `1` under `env` in `~/.claude/settings.json`, or in the shell you start Codex from. Snag then stays silent in half of your sessions, picked by session ID, and only logs what it would have said. Comparing the two halves shows what the warnings change. It is off by default, and nothing leaves your machine.

### The three MCP tools

The MCP server needs one more package, `python -m pip install mcp`. For Claude Code, use `python -m checkagent install claude-code --mcp` to register the server and copy the [skill](skill/check-agent/SKILL.md), and add `--uninstall` to undo that. For another MCP client, run `python -m checkagent mcp` over stdio from the repository root. The server opens the graph stores read-only.

| Tool | What to ask |
| --- | --- |
| `check_me()` | How does the current Claude Code session compare with prior runs? Pass `steps` or `session_path` to check another run. |
| `wrong_turn(task_id)` | Which two branches had the largest supported difference in solve rate on this dataset task? |
| `explain(state, task_id=None)` | What does this state mean, how many runs reached it, and what did they do next? |

Each tool returns a short answer by default. Set `detail=True` for JSON with the evidence and Cypher query. [Server implementation](checkagent/mcp_server.py) · [Raw Cypher skill](skill/check-agent-cypher/SKILL.md)

## Install (Codex)

```bash
python -m checkagent install codex --dry-run
python -m checkagent install codex
```

Then start `codex`, type `/hooks`, and trust Snag's two hooks. Codex skips new hooks until you do. It speaks for the same two rules as in Claude Code. `--uninstall` removes the hooks.

The installer adds them to `~/.codex/hooks.json`, or to the directory set by `CODEX_HOME`. [Codex hooks](https://learn.chatgpt.com/docs/hooks) can add text to the agent's context, so no MCP server is needed.

- **Tested with:** `codex exec` only. We haven't tested live warnings in the Codex desktop app.
- **Speed:** a check takes about 0.4 s on small session logs and over 1 s on very large ones, measured on one machine.
- **Commands:** Codex runs `PostToolUse` after a command even when it fails, so a repeated error is reported right away.
- **Rejected patches:** Codex sends no event when a patch doesn't match the file. Snag finds the rejection in the session log and reports it when the agent tries its next patch.
- **Logs:** Snag reads `~/.codex/sessions/`. OpenAI [doesn't promise a stable log format](https://learn.chatgpt.com/docs/hooks#common-input-fields), so a Codex update can break this. Files ending in `.zst` need `zstd -d` first, and logs in Codex's older format aren't supported.
- **Files written by shell commands** count as edits for `sed -i`, heredocs, and inline Python or Node scripts. PowerShell's `Set-Content` still counts as another command.

```bash
python -m checkagent check --log ~/.codex/sessions/2026/01/31/rollout-....jsonl
```

## How it works

1. **Parse the run.** [Adapters](checkagent/adapters/) convert tool calls and outputs into actions. The [state grammar](checkagent/grammar.py) tracks reproduction, edits, tests, verification, and the last error. No model judges the trace.
2. **Compare paths.** Runs on the same task share a node when their states match. Edges count what happened next and how many runs eventually solved the task. A [wrong turn](queries/01_wrong_turn.cypher) is the widest split between two branches with at least five runs each and non-overlapping 95% Wilson intervals. [Explore the 133 tasks](https://snagcheck.vercel.app/explore.html) where Snag found one. Expect about 11 of them to be noise: shuffling the outcomes within each task still gives [4 to 18 wrong turns](results/claims.json).
3. **Check a new run.** For an unfamiliar task, the [atlas](queries/09_check_me.cypher) combines evidence from 496 training tasks. It compares runs to their own task's average before combining those differences. A state with too few runs gets no light.

| Light | Interpretation |
| --- | --- |
| Green | Comparable runs did better than their task average, and the 95% CI leaves out zero. |
| Amber | Comparable runs did worse, and the 95% CI leaves out zero. Or a proven rule is active. |
| Red | The run finished without editing source. Fewer than 5% of runs that did this solved the task. |
| Unknown | No clear signal: fewer than 10 runs or 3 tasks reached the state, or the 95% CI includes zero. |

**Amber is a weak signal on its own.** On [held-out runs](results/claims.json), 82.5% of failed runs saw amber at least once, and so did 70.6% of runs that solved the task. At step 10, runs on green solved their task 12.1 points more often than runs of the same task on amber (95% CI 7.8 to 16.8). This is why the live hook ignores the light and speaks only for the proven rules.

<details>
<summary>Read a state key and query the graph</summary>

In `R0E1T0P0|edit|X1`, the agent has edited source (`E1`), has yet to reproduce the bug (`R0`) or run the test runner (`T0`), and has no clean verification after the edit (`P0`). The last action was an edit and it returned an error (`X1`). Omitting the step number lets runs merge even if they reached the same state at different times.

The embedded Relate stores live in [data/tasks/](data/tasks/) and [data/atlas.rl](data/atlas.rl). The [saved queries](queries/) compute state and edge rates, branch splits, and next moves. With the Relate CLI installed, run these examples in a POSIX shell.

```bash
relate query -d data/tasks/ByteInternet__pip-install-privates-20.rl --read-only < queries/01_wrong_turn.cypher
relate query -d data/atlas.rl --read-only < queries/03_behaviors.cypher
```

</details>

## Results

**Two of five warning rules held up on 124 held-out tasks. In two live benchmarks, agents with Snag did not solve more tasks (10/11 against 12/12, and 45/45 against 45/45).**

The [dataset](https://huggingface.co/datasets/nebius/SWE-agent-trajectories) contains SWE-agent runs on Python repositories. Snag keeps tasks with at least 10 runs, three successes, and three failures. The split is by task. **22,827 runs on 496 tasks** build the atlas. **5,338 runs on 124 other tasks** form the evaluation set.

### How early does the warning arrive?

[16.1% of failed runs](results/headlines.json) reached a state where fewer than 5% of comparable runs solved the task. Among those flagged failures, the first warning came at **step 5** and the agent continued for **13 more steps**, both medians.

What if we had stopped every run at that threshold? The [offline simulation](results/early_stop.json) counts both the work skipped and the successful runs cut short.

| History available at the 5% threshold | Steps skipped | Successful runs lost |
| --- | ---: | ---: |
| Other runs of the same task | 9.74% | 49 of 2,235 (2.19%) |
| Atlas of other tasks | 0.04% | 0 of 2,235 |

The same-task estimate needs previous attempts at that task. The 9.74% figure doesn’t transfer to new tasks. Snag surfaces the warning and leaves the decision to the user.

On the 33 held-out tasks with a [branch split](results/headlines.json), 430 of 837 failed runs (51.4%) took the lower-performing branch. The branches were picked using these same runs, so the figure is partly circular: it describes the recorded paths and doesn't predict new ones.

<details>
<summary>Early prediction, baselines, and uncertainty</summary>

[Within-task AUROC](results/metrics.json) measures how well a score ranks successful runs above failed runs on the same task. A random ranking scores 0.5. Only runs still going after step k enter that comparison. Five-fold cross-fitting excludes the scored run's fold from its task graph. Intervals use a bootstrap over tasks.

| Method | Step 3 | Step 5 | Step 10 (95% CI) |
| --- | ---: | ---: | ---: |
| Same-task graph, path so far | 0.528 | 0.550 | **0.643** (0.602–0.682) |
| Same-task graph, current state | 0.539 | 0.552 | 0.598 (0.556–0.642) |
| Cross-task atlas, path so far | 0.525 | 0.552 | 0.592 (0.552–0.629) |
| Cross-task atlas, current state | 0.522 | 0.551 | 0.583 (0.545–0.626) |
| Heuristics | 0.525 | 0.537 | 0.574 (0.535–0.607) |
| Bag of action types | 0.533 | 0.542 | 0.550 (0.507–0.591) |

At steps 3 and 5, every method in this table scores between 0.522 and 0.552. Pooling runs across tasks would inflate the apparent signal. At step 10, task difficulty alone scores 0.754 pooled and 0.500 within task.

</details>

### Which patterns held up?

Two of five [rules](rules/RESULTS.md) passed on held-out tasks. The table shows differences in solve rate, in percentage points, between runs that hit a rule and runs on the same task that never hit it.

| Pattern | Difference (95% CI) | Matched for run length (95% CI) |
| --- | ---: | ---: |
| CA003 · Same error at least three times | −25.0 (−30.2 to −19.3) | −21.1 (−26.8 to −15.0) |
| CA001 · Two consecutive rejected or failed edits | −13.3 (−19.6 to −6.8) | −11.2 (−17.5 to −4.7) |

The second comparison requires other runs to have lasted past the step where the rule first fired. Both intervals must fall below zero, with at least 50 hits across 10 tasks. Repeated reads, long searches, and unverified submissions did not pass.

The 124 held-out tasks are no longer fresh for CA003. Changes to how errors are matched moved its difference from −21.9 to −22.5 to −25.0 on the same tasks. It passed each time, but read −25.0 as a description, not a clean test. Both rules are now [frozen](CONTRIBUTING.md#frozen-rules). [Add a rule](CONTRIBUTING.md)

### Does a live agent solve more tasks?

| Experiment | Without Snag | With Snag | Interpretation |
| --- | ---: | ---: | --- |
| [First Claude Code benchmark](results/lift.json) | 12/12 | 10/11 | Small sample with unequal run counts |
| [Second Claude Code benchmark](results/lift_v2.json) | 45/45 | 45/45 | Every task was solved in both groups, so it could not show a benefit |
| [First SWE-bench Verified attempt](results/lift_swebench.json) | — | — | Stopped before grading |

A [separate overhead experiment](results/token_overhead.json) measured **+1.3% input tokens** for the hook (95% CI −6.8% to +10.7%) and **+57.3%** for compact MCP responses (+41.2% to +74.7%). The hook is the default because it can give feedback without asking the agent to call a tool, not because of this figure.

The hook runs in that overhead experiment had the limitation described under [Install](#install-claude-code): the hook never saw a failed tool call, so its overhead figure leaves out warnings sent on failures. It also gave odds then, which it no longer does. The two solve-rate benchmarks above used the MCP tools instead of the hook. No benchmark has measured the fixed hook yet, and these could not have: replaying all 248 recorded benchmark sessions through today's rules gives no warning at all.

[Follow the second SWE-bench Verified experiment](https://github.com/isthatananya/snag/pull/2). Its calibration runs are separate from the scored comparison.

### Limits

- **Loops look rare in newer agents.** In 46 real Claude Code and Codex sessions from one developer, 2 had a loop. On the same sessions, an earlier version of the live warning would have spoken 16 times, not counting deliberate tests, and 2 of those were loops. It now needs three repeats [close together](results/ca003_window.json). Codex subagents count as part of the session that started them. This was a hand count: Claude Code read the logs and labelled each repeat, and no person has checked the labels. 7 of the 46 logs are no longer available.
- `report` still counts every repeat in a run, however far apart, to match the published rule. It also ends each finished log with a submit step, so a session with no edits or tests can turn red on its last step. In long sessions, read both with care.
- Prior outcomes show associations. An agent that already misunderstood an issue might both repeat errors and fail.
- The source runs used Llama 3.1 8B, 70B, and 405B with SWE-agent. Other agents, tools, and languages can behave differently.
- The graphs don't know what you asked for, so an agent that calmly solves the wrong problem can stay green. An experimental [goal check](docs/goal-check.md) compares edited files with your request. **It is off by default and not ready**, and its results can't be reproduced from this branch, because the runs they used aren't in it. In the same 46 real sessions, it was right on 0 of 14 warnings. That was a hand check by Claude Code, with no saved data. In an earlier test, it fired on 0 of 18 solved SWE-bench Verified runs and on 54% of the same runs paired with a different issue from the same repo. It can't see a misunderstanding inside the right file. [Results](results/drift.json) · [Rules](checkagent/drift.py)
- In Claude Code and Codex, edits made through the shell are recognised from [the command's text](checkagent/adapters/shell.py). A script that is run from a file can edit others unseen.
- A shell call counts as a passing test run only if the log shows it: the tests' own exit code, or a pass for each run in the output. Tests left in the background, or sent to a file nobody printed, count as `other`. Tests followed by another source edit in the same call are left out.
- The parser approximates errors and clean tests from tool output. Two runs with the same state key can contain different code changes. A suggested action can have a wide confidence interval.

## Reproduce the analysis

```bash
python -m pip install -r requirements-dev.txt
python -m checkagent.demo --no-serve
python -m pytest -q
```

The demo reads the committed stores, prints the saved metrics, and runs two live checks. Omit `--no-serve` to open the local site. Install Node.js to include browser parser tests. Some tests require the raw trajectories.

<details>
<summary>Rebuild the graphs and site data from the original trajectories</summary>

Run these commands with the Hugging Face CLI and Make available. They regenerate the local data and result files.

```bash
hf download nebius/SWE-agent-trajectories --repo-type dataset --local-dir raw
make data graphs atlas eval paths rules site
```

[Ingestion](checkagent/ingest.py) → [task graphs](checkagent/build_task_graphs.py) → [atlas](checkagent/build_atlas.py) → [evaluation](checkagent/evaluate.py) → [viewer export](scripts/export_viewer.py).

The [static site](site/) ships with built assets. To rebuild the mesh and state inspector from [source](site-src/), run `npm ci --prefix site-src` and `npm run build --prefix site-src`.

</details>

<details>
<summary>Use the graphs for reinforcement learning</summary>

[CheckAgentEnv](checkagent/rl/env.py) can start at the beginning of a task or replay a recorded prefix up to a wrong turn. It checks the state sequence against the recorded path. The [reward](checkagent/rl/reward.py) uses potential-based shaping to move credit earlier in an episode. The potential shrinks each state's advantage toward zero when few runs support it.

The [GRPO smoke test](results/rl_smoke.json) ran the environment, rewards, tests, and gradient updates end to end. Zero of 36 episodes passed. Learning remains unproven. [Environment setup](docs/rl.md) · [Offline reward evaluation](results/rl_reward.json)

</details>

[Apache 2.0](LICENSE) · [Dataset](https://huggingface.co/datasets/nebius/SWE-agent-trajectories) · [Contributing](CONTRIBUTING.md)
