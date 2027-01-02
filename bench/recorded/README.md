# Recorded runs: what Snag's rules can tell

**No rule passed.** On 738 recorded Claude Code and Codex runs, every light comes on about as often in a solved run as in a failed run of the same task. Only the two live rules ever speak to an agent; the rest are shown in reports.

| rule | score (99% range) | failed runs warned | solved runs warned | result |
|---|---|---|---|---|
| CA001 edit-reject spiral (live) | +0.1 (-1.9 to +1.6) | 5 of 362 | 1 of 376 | fail |
| CA002 read loop | -4.0 (-9.1 to +1.2) | 52 of 362 | 71 of 376 | fail |
| CA003 error echo (live) | +0.1 (-4.8 to +5.4) | 19 of 362 | 18 of 376 | fail |
| CA004 search spiral | -4.9 (-10.8 to +1.2) | 287 of 362 | 311 of 376 | fail |
| CA005 unverified submit | +4.2 (-3.4 to +13.3) | 49 of 362 | 34 of 376 | fail |
| a check failed after the last edit, and 10 steps later nothing has changed | -1.0 (-4.4 to +2.1) | 11 of 362 | 8 of 376 | fail |
| a test command that worked but ran no tests | +1.6 (-0.4 to +4.6) | 8 of 362 | 5 of 376 | fail |

The score is the share of failed runs warned minus the share of solved runs warned, in points. Passing takes 10. The pass marks are in `score.py` and were committed before any rule was scored. CA002, CA004 and CA005 were added afterwards, for completeness; the two new candidates are at the bottom. The scores were run again after each mistake found by reading the runs: the last rule fired on `cargo test | tail`, which hides the tests that ran, and Snag misread crashed, unfinished and merely mentioned test runs. No rule came near 10 in any version.

This measures whether a light predicts failure. It does not measure whether the warning helps the agent once it is stuck.

## Would a better rule work?

Probably not one built from the same facts. `detector.py` learns from 7,441 runs of 41 other setups, using how much was read, edited, tested, repeated and failed, and when. It then guesses which of two runs of the same task failed. 0.5 is a coin flip.

| the model sees | failed run ranked first (99% range) |
|---|---|
| the run up to step 10 | 0.501 (0.476 to 0.526) |
| up to step 20 | 0.489 (0.464 to 0.516) |
| up to step 30 | 0.490 (0.466 to 0.515) |
| up to step 50 | 0.513 (0.482 to 0.542) |
| up to step 80 | 0.538 (0.494 to 0.580) |
| the whole run | 0.545 (0.517 to 0.575) |
| size and files of the final patch | 0.591 (0.550 to 0.631) |

With a weak clue planted at step 30 it reaches 0.620, so a real signal of that size would have shown. It can't see what the code says: whether the change does what was asked.

## Can a model tell by reading the change?

Not well enough. In a pilot on 20 pairs from other setups, Codex read the request and the final change without running anything (`reader.py`). It ranked the failed run first 72% of the time. At its best threshold it warned in 12 of 20 failed runs and 5 of 20 solved ones; the limit is 15% of solved runs. Its reasons were often confident and wrong. The `test` pairs were not read.

So `checkagent finish` runs the work and speaks only when a command it ran backs the problem. 
## Does running the work tell?

**Not yet: it holds nearly everything.** On real projects (`real.py`), the finish check held 5 of 7 failed runs and 4 of 5 solved ones. The rule written down beforehand allowed 2 solved runs out of 11, so it has failed. It was stopped after 12 of the 22 runs. These pairs are now for developing the check, not for scoring it.

- All 11 tasks reproduce on a Mac: the solved run passes the hidden tests and the failed run doesn't. Three tests that the right answer fails here are left out.
- Every hold came from a command that really ran. The wrong holds were about cases at the edge of the request, such as a subclass that sets its type while it is being created.
- Of the 5 failed runs it held, 2 were clearly held for what the hidden tests check. One was held over a warning from a version of mypy the project doesn't use.

So "a command ran and failed" is not enough. The check also has to show that the case matters to the request.

## Not used yet

The Cursor and Junie runs (485) are kept for one final check of a rule that passes here. None has, so they are unread.

## Run it

The data is [nebius/SWE-rebench-leaderboard-trajectories](https://huggingface.co/datasets/nebius/SWE-rebench-leaderboard-trajectories) (CC BY 4.0), revision `ed7fa382d5a6bbdd1524a0fde184f76fc88982e8`. It and the logs made from it stay out of the repo.

    python bench/recorded/logs.py <dataset> <logs>                    # write the 738 runs as session logs
    python bench/recorded/score.py <logs> --json bench/recorded/scores.json
    python bench/recorded/detector.py <dataset> --json bench/recorded/detector.json   # needs scikit-learn 1.10
