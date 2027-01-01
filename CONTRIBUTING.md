# Contributing

Snag has one rule for every number it shows: it is a count from real runs, with a 95% CI, and no model decides it. Contributions keep that rule.

## Setup

```bash
python -m pip install -r requirements-dev.txt
python -m pytest -q                     # about 2 minutes; the MCP tests start real server processes
make demo                               # no keys, no downloads
```

The `relate` CLI is optional (only for the raw-Cypher MCP route): `curl -sSfL https://relatedb.ai/install.sh | bash`.

## Add a rule

A rule is one Python file in `rules/` that flags a pattern in a run's steps. It overlays the graphs and never changes them.

1. Copy any `rules/CA00x_*.py` to `rules/CA0NN_short_name.py` (next free number).
2. Fill in `ID`, `NAME`, `SUMMARY` (one line, what it detects), `FIX_HINT` (one line, what the agent should do instead) and `detect(steps)`.
   - Optional: `describe(steps)` returns `{"say": [lines], "count": n, "key": what repeats}` to show the agent its own loop instead of `FIX_HINT`, `None` to fall back to `FIX_HINT`, or `False` to withdraw. See `rules/CA003_error_echo.py`.
   - `steps` is a list of `checkagent.adapters.base.Step`: `action`, `target` (repo-relative), `error`, `error_sig` (a hash of the normalized last error line).
   - Return the 0-based indexes of the steps where the rule fires. Use only the steps up to and including each index (no peeking ahead), so it works mid-run.
   - Deterministic, no network, no model. It runs on 28,165 runs, so keep it linear.
3. Add a unit test in `tests/test_rules.py` with a hand-written step list that should fire and one that should not.
4. Run the gate and commit what it writes:

```bash
python -m checkagent rules eval          # writes rules/RESULTS.md and results/rules.json
```

### The evidence gate

`rules eval` replays every rule over `data/paths.parquet`: per-run step sequences for all 28,165 runs, with the same seeded split the graphs use (496 train tasks, 124 held-out).

- **Effect** = resolve rate of runs that hit the rule minus the rate of runs **of the same task** that never hit it, weighted by hitting runs. Comparing within task stops hard tasks from making every rule look bad.
- **Length-matched effect**: the same comparison, but only against same-task runs that lasted at least until the step where the rule first fired. Long runs fail more and have more chances to hit any rule; this removes that.
- 95% CIs: cluster bootstrap over tasks (2,000 resamples, seed 7).

A rule **passes** only if, on the held-out tasks, it has 50 or more hitting runs across 10 or more tasks, **and** both CIs lie entirely below 0. Rules that pass can raise the light to amber in `check_me` and `check`; unproven rules are still reported in `rules_hit`, with their status, but never move the light.

Design the rule on the train numbers (printed in `RESULTS.md`). Do not tune thresholds against the held-out column; a PR that changes a threshold after seeing held-out results should say so. Rules that fail the gate are welcome too: a clear null is useful, and `RESULTS.md` keeps them visible.

### Frozen rules

CA001 and CA003 are frozen. Their held-out results have been seen more than once, so a better number on the same 124 tasks proves nothing. To change what one detects, add a new rule with a new ID and test it on runs nobody has looked at yet. Changing its wording is fine.

CI runs the gate on every PR that touches `rules/`, and checks that the committed `RESULTS.md` matches.

## Add an adapter (a new agent)

See [checkagent/adapters/TEMPLATE.md](checkagent/adapters/TEMPLATE.md). In short: map each tool call onto the nine actions, set `error` from the tool output, make targets repo-relative, register the adapter, add a small synthetic fixture and a test that pins its tokens. Never commit a real log with private code or paths.

## Run the evals

| command | writes | needs |
|---|---|---|
| `make eval` | `results/metrics.json`, `early_stop.json`, `headlines.json` | `work/` from `make data` (raw dataset download) |
| `make rules` | `rules/RESULTS.md`, `results/rules.json` | `data/paths.parquet` (committed) |
| `python scripts/check_claims.py` | `results/claims.json` | `data/paths.parquet`, `data/atlas.rl` |
| `python -m checkagent.rl.evaluate_reward` | `results/rl_reward.json` | `data/paths.parquet`, the `.rl` stores |
| `python bench/v2/run_lift_v2.py --validate` | nothing; checks every bench task | Python |
| `python bench/v2/run_lift_v2.py --seeds 3` | `results/lift_v2*.json*` | the `claude` CLI, about an hour |

Published numbers (the README's results section) must not move. If a change would move one, add a new versioned result file next to it and say why in the pull request.

## Style

- Terse copy, short sentences, no em dashes.
- Every line earns its place. Comments say why, not what.
- One fix per commit, with a test that fails without it. Write expected values by hand, not by running the code.
- Only send what you have run and can explain, whatever tool wrote it.
- Every user-facing number gets its support (runs, tasks) and a CI, or `low_support`.
- Every tool answer includes the Cypher it ran.
- Note judgment calls in the pull request: one line each, what, why, the alternative.
