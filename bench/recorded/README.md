# Recorded runs: what Snag's rules can tell

**No rule passed.** On 738 recorded Claude Code and Codex runs, every light comes on about as often in a solved run as in a failed run of the same task.

| rule | score (99% range) | failed runs warned | solved runs warned | result |
|---|---|---|---|---|
| CA001 edit-reject spiral (live) | +0.1 (-1.9 to +1.6) | 5 of 362 | 1 of 376 | fail |
| CA003 error echo (live) | +0.1 (-4.8 to +5.4) | 19 of 362 | 18 of 376 | fail |
| a check failed after the last edit, and 10 steps later nothing has changed | -1.2 (-4.5 to +1.6) | 7 of 362 | 6 of 376 | fail |
| a test command that worked but ran no tests | +0.8 (-1.6 to +3.7) | 14 of 362 | 13 of 376 | fail |

The score is the share of failed runs warned minus the share of solved runs warned, in points. Passing takes 10. The pass marks are in `score.py` and were committed before any rule was scored. The last rule was scored twice: the first version also fired on `cargo test | tail`, which hides the tests that ran (+1.0, 22 of 362 and 17 of 376).

This measures whether a light predicts failure. It does not measure whether the warning helps the agent once it is stuck.

## Would a better rule work?

Probably not one built from the same facts. `detector.py` learns from 7,441 runs of 41 other setups, using how much was read, edited, tested, repeated and failed, and when. It then guesses which of two runs of the same task failed. 0.5 is a coin flip.

| the model sees | failed run ranked first (99% range) |
|---|---|
| the run up to step 10 | 0.500 (0.474 to 0.526) |
| up to step 20 | 0.486 (0.461 to 0.512) |
| up to step 30 | 0.497 (0.474 to 0.521) |
| up to step 50 | 0.516 (0.485 to 0.546) |
| up to step 80 | 0.535 (0.493 to 0.577) |
| the whole run | 0.545 (0.516 to 0.574) |
| size and files of the final patch | 0.591 (0.550 to 0.631) |

With a weak clue planted at step 30 it reaches 0.622, so a real signal of that size would have shown. What is left untested is what the code says: whether the change does what was asked.

## Not used yet

The Cursor and Junie runs (485) are kept for one final check of a rule that passes here. None has, so they are unread.

## Run it

The data is [nebius/SWE-rebench-leaderboard-trajectories](https://huggingface.co/datasets/nebius/SWE-rebench-leaderboard-trajectories) (CC BY 4.0), revision `ed7fa382d5a6bbdd1524a0fde184f76fc88982e8`. It and the logs made from it stay out of the repo.

    python bench/recorded/logs.py <dataset> <logs>                    # write the 738 runs as session logs
    python bench/recorded/score.py <logs> --json bench/recorded/scores.json
    python bench/recorded/detector.py <dataset> --json bench/recorded/detector.json   # needs scikit-learn 1.10
