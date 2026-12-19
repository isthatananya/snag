# Demo script: 60 seconds

One clip: Claude Code mid-run goes amber or red, calls `check_me`, and changes course. Record a real session; never stage the numbers.

## Setup (before recording)

```bash
python -m checkagent install claude-code
python bench/v2/run_lift_v2.py --setup misedit_formats ~/ca-demo   # writes the buggy repo, prints the issue text
cd ~/ca-demo
```

Pick a task where the agent's first edit is likely to fail: `misedit_formats` or `config_cascade` (both are traps in bench v2). Start `claude` in a terminal with a large font and paste the issue text. Split screen: terminal left, `python -m checkagent check --log <session.jsonl> --all-steps` right, rerun after each step (or `watch` it).

If it takes several takes to get a rejected edit, say so in the post. Don't edit the clip to fake one.

## Beats

| time | on screen | voiceover |
|---|---|---|
| 0:00 to 0:06 | Terminal. Prompt: "fix the failing export formats" | "This is Claude Code fixing a real bug." |
| 0:06 to 0:18 | Agent searches, views, makes an edit. The edit errors. It edits again; that errors too. Right pane turns amber, `CA001 edit-reject spiral` appears. | "Two rejected edits in a row. In 28,000 real runs, runs that did this resolved 13 points less often than runs of the same task that didn't." |
| 0:18 to 0:32 | Agent calls `check_me`. Show the JSON: `light`, `adv_vs_base` with CI, `best_next`, `rules_hit` with its fix hint, and `cypher`. | "It asks the graph where it is. The answer is a count with a confidence interval, plus the Cypher that produced it. No model makes this call." |
| 0:32 to 0:46 | Agent re-reads the exact lines, makes one small edit, runs the tests. Right pane goes green. | "It follows what winning runs did from here: re-read, one small edit, run the tests." |
| 0:46 to 0:55 | `python -m checkagent report <session.jsonl>` table. | "The same rules work as eval metrics for any batch of runs." |
| 0:55 to 1:00 | Repo name and install line. | "Snag. Evals tell you if. This tells you where." |

## Captions to show
- The held-out effect and CI for whichever rule fires, from `rules/RESULTS.md`. Only rules marked **passed**.
- If you mention lift, use `results/lift_v2.json` as it is: no measured lift so far, both benches at ceiling.
