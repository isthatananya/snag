# Recorded runs: what Snag's rules can tell

**No rule passed.** On 738 recorded Claude Code and Codex runs, every light comes on about as often in a solved run as in a failed run of the same task. Only the two live rules ever speak to an agent; the rest are shown in reports.

| rule | score (99% range) | failed runs warned | solved runs warned | result |
|---|---|---|---|---|
| CA001 edit-reject spiral (live) | +0.1 (-1.9 to +1.6) | 5 of 362 | 1 of 376 | fail |
| CA002 read loop | -4.0 (-9.1 to +1.2) | 52 of 362 | 71 of 376 | fail |
| CA003 error echo (live) | +0.1 (-4.8 to +5.4) | 19 of 362 | 18 of 376 | fail |
| CA004 search spiral | -4.0 (-9.8 to +1.8) | 279 of 362 | 299 of 376 | fail |
| CA005 unverified submit | +2.6 (-5.4 to +12.0) | 57 of 362 | 52 of 376 | fail |
| a check failed after the last edit, and 10 steps later nothing has changed | -1.2 (-4.5 to +1.6) | 7 of 362 | 6 of 376 | fail |
| a test command that worked but ran no tests | +1.8 (-0.3 to +4.7) | 8 of 362 | 4 of 376 | fail |

The score is the share of failed runs warned minus the share of solved runs warned, in points. Passing takes 10. The pass marks are in `score.py` and were committed before any rule was scored. CA002, CA004 and CA005 were added afterwards, for completeness; the two new candidates are at the bottom. The last rule was scored three times, because reading where it fired found two mistakes: it also fired on `cargo test | tail`, which hides the tests that ran (+1.0 at first), and on a crashed pytest, which Snag wrongly read as a pass (+0.8). It never came near 10.

This measures whether a light predicts failure. It does not measure whether the warning helps the agent once it is stuck.

## Would a better rule work?

Probably not one built from the same facts. `detector.py` learns from 7,441 runs of 41 other setups, using how much was read, edited, tested, repeated and failed, and when. It then guesses which of two runs of the same task failed. 0.5 is a coin flip.

| the model sees | failed run ranked first (99% range) |
|---|---|
| the run up to step 10 | 0.500 (0.474 to 0.526) |
| up to step 20 | 0.486 (0.461 to 0.512) |
| up to step 30 | 0.497 (0.474 to 0.521) |
| up to step 50 | 0.515 (0.484 to 0.545) |
| up to step 80 | 0.533 (0.491 to 0.574) |
| the whole run | 0.545 (0.516 to 0.575) |
| size and files of the final patch | 0.591 (0.550 to 0.631) |

With a weak clue planted at step 30 it reaches 0.622, so a real signal of that size would have shown. What is left untested is what the code says: whether the change does what was asked.

## Not used yet

The Cursor and Junie runs (485) are kept for one final check of a rule that passes here. None has, so they are unread.

## Run it

The data is [nebius/SWE-rebench-leaderboard-trajectories](https://huggingface.co/datasets/nebius/SWE-rebench-leaderboard-trajectories) (CC BY 4.0), revision `ed7fa382d5a6bbdd1524a0fde184f76fc88982e8`. It and the logs made from it stay out of the repo.

    python bench/recorded/logs.py <dataset> <logs>                    # write the 738 runs as session logs
    python bench/recorded/score.py <logs> --json bench/recorded/scores.json
    python bench/recorded/detector.py <dataset> --json bench/recorded/detector.json   # needs scikit-learn 1.10
