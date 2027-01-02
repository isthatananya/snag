# Review guide: #18, #19, #20 and the benchmark PR

For whoever reviews these four, and for their coding agent. It says what each PR claims, how to check the claim, and where we think it is weakest. Treat every claim as unproven until you have run the check. Delete this file once the PRs are settled.

## For the agent

- Review only. Don't merge, push, or edit the branches unless your user asks.
- Run tests and replays before you trust a description, including this one.
- Report a problem as: file and line, the input that triggers it, what happens, what should happen. Say how sure you are.
- Put wrong warnings and misread logs first, then anything that can slow down or break a user's session, then style.
- `CONTRIBUTING.md` has the rules the code must follow. CA001, CA003 and the published numbers are frozen.

## Order

| Order | PR | Builds on | In one line |
|---|---|---|---|
| 1 | #18 `fix/wrong-output` | main | Three cases where the hook or the light was wrong |
| 2 | #19 `feat/shell-reader` | #16 | Decide what a shell call does by the program it runs |
| 3 | #20 `feat/honest-lights` | #18 | Colour a light only on clear evidence, and make the claims checkable |
| 4 | `feat/benchmark-and-finish-check` | all of the above | The recorded benchmark, the finish check and the research |

**The fourth contains the other three, and #16.** Merging it merges them all. To review them one by one, go in this order, and each diff shrinks as the one before lands. What only the fourth adds:

```bash
git log --oneline --no-merges feat/benchmark-and-finish-check --not feat/honest-lights feat/shell-reader
```

#19 and #20 touch neighbouring README lines; keep both. The fourth already has that settled. It conflicts with #11, #12 and #13 in `checkagent/hook.py`, and with #14 in the README, `checkagent/report.py` and its test. #15, #17 and #2 merge cleanly.

## Setup

```bash
python -m pip install -r requirements-dev.txt
python -m pytest -q
```

Node is needed for the tests that compare `site/parse.js` with Python. Without it they are skipped, and a skipped comparison proves nothing.

## #18: wrong output

| Claim | Check |
|---|---|
| Red needs 10 runs and 3 tasks | `python -m checkagent check --actions "view run_repro! run_tests"` is red on main and amber on this branch. #20 then makes it `unknown` |
| A subagent's errors no longer mix with the session's | `tests/test_hook_events.py`. Two errors in the session and one in a subagent must not read as three |
| A failing hook leaves a trace and never breaks the session | Make the temp folder read-only, run the hook on a repeated error: the warning still comes out |

**Look hardest at** `_transcript` and `session_events` in `checkagent/hook.py`. Subagents were tested with made-up events, not in a live session. Subagents started by a workflow keep their logs one folder deeper, and the hook doesn't find those.

## #19: shell reader

| Claim | Check |
|---|---|
| Naming a test runner is not running it | `tests/fixtures/shell_commands.json`: read the cases, then write ten of your own |
| A test run counts as passing only if the log shows it | Try `pytest \| tail`, `pytest; echo done`, `pytest > out.log`, and a run left in the background |
| Python, the browser and Codex agree | `tests/test_shell_commands.py` runs every case through all three |

**Look hardest at** `call_outcome` and `tests_result` in `checkagent/adapters/commands.py`. They choose "unknown" over "passed" when the result isn't shown, so a session can look less tested than it was. We found one such case after opening #19: coloured output hid a pass. The fix is in the fourth PR, not in #19. Look for others like it.

## #20: lights and claims

| Claim | Check |
|---|---|
| A colour needs 10 runs, 3 tasks and an interval without zero | Run the same `check --actions` line: `unknown` |
| The README's figures come from committed data | `python scripts/check_claims.py`, then `git diff --exit-code results/claims.json` |
| The installer leaves a settings file it can't read alone | Put a comment in a copy of `settings.json`, point `CLAUDE_CONFIG_DIR` at it, install, and compare |
| `SNAG_TRIAL=1` silences half of the sessions, and logs all | `_held_back` in `checkagent/hook.py` |

**Look hardest at** whether the higher bar is worth it: about 15% of held-out steps now say `unknown`, up from 0.1%. Green still beats amber by 12.1 points on the same task, against 10.3 before, and those two are not clearly different.

## The fourth: benchmark, finish check, research

| Claim | Check |
|---|---|
| No rule predicts failure on current agents | `bench/recorded/README.md` has the commands and the dataset version. The download is about 670 MB |
| The pass marks came before the scores | `git log --oneline -- bench/recorded`: "Score rules on recorded runs, with pass marks set before any rule is scored" comes before "Publish the recorded-run results" |
| The scorer can tell good from bad | `checks()` in `score.py`: a rule that knows the answer gets 100, guessing gets about 0 |
| The finish check is off unless asked for | `install claude-code` adds no `Stop` hook, and `--uninstall` removes it. `tests/test_finish.py` |
| It speaks only on evidence from the log | `proven` in `checkagent/finish.py`. Try to get a made-up problem past it |
| **It isn't good enough yet** | It held 4 of 5 solved runs. `bench/recorded/real.py` is how that was measured |

**Look hardest at:**

- **`proven`.** It checks that the command ran and that the quoted words are in the request. It does not check that the output contradicts them. That is the main reason for the wrong holds.
- **What leaves the machine.** The check copies the whole folder, `.env` files included, and Codex sends what it reads to OpenAI. The copy protects the project from edits, not from being read. The README says both; the installer mentions only the code.
- **Waiting.** Claude Code waits while the check runs: 24 to 134 seconds on real projects, 7 minutes at most.
- **`bench/recorded/real.py`** installs and runs other projects' code. It hides your environment variables but it is not a sandbox.

**Not tested:** the finish check with a real model inside Claude Code (the model was scripted, the Codex half was real), on Windows or Linux, or on a large repository. The benchmark's raw runs and the 12 saved checks are not in the repo.

## Decisions for the owner

1. Do CA001 and CA003 stay on in the live hook, now that they fail the recorded test? We left them on.
2. Is it acceptable that an opt-in feature uses a model and another company's service?
3. Merge the finish check as an experiment, or keep it on a branch until it passes? The benchmark and the parser fixes don't depend on it.
4. Is the goal in [research.md](research.md) the one you want?
