# Launch drafts

Drafts only. Nothing here gets posted by an agent. Ananya posts, from her account, when she decides to launch.

Format: a quote post of the original state-graphs tweet, followed by five replies. Lowercase, terse, no em dashes, no emojis. Every number below was checked against `results/` or `rules/RESULTS.md`.

The repo is public and its link was checked signed out. The thread is ready to copy after the hook clip for post 3 is recorded.

## Primary thread

1. coding agents don't fail at the end. they take one wrong turn, then keep going for a median 13 more steps.

   Snag is open source: https://github.com/isthatananya/snag

2. 28,165 swe-agent runs on 620 tasks, merged into state graphs. runs that reach the same state share a node, edges carry success rates. on tasks with a wrong turn, 51.4% of failed runs took it.

3. it runs live. a claude code hook warns mid-run when your agent heads into a state where past runs mostly lost. costs 1.3% more input tokens.

4. doom loops, measured: the same error 3 times costs 21.9 points of resolve rate, and 2 rejected edits in a row cost 13.3. both hold on held-out tasks and against length-matched runs. they ship as rules.

5. it's also an rl env. reset(task, start="wrong_turn") replays a real run to the split, so your policy starts at the decision that matters. no model in the reward. every number is a count with a ci and its cypher.

6. built on neo4j's embedded graph db. new rules get in only if they hold on held-out tasks. adapters for other agents welcome: https://github.com/isthatananya/snag

Media: post 1 `media/site_replay.mp4`; post 2 `media/card_wrong_turn.png`; post 3 a real hook clip to record; post 4 `media/card_doom_loops.png`; posts 5 and 6 text only.

Sources: 28,165 runs and 620 tasks (`site/data/summary.json`); 13 steps and 51.4% (`results/headlines.json`); 1.3% (`results/token_overhead.json`); 21.9 and 13.3 points (`rules/RESULTS.md`).

## Do not claim

- That Snag makes agents solve more tasks. The live benches measured no lift (`results/lift_v2.json`; SWE-bench: see `results/lift_swebench.json` when it exists).
- That the RL environment improves training. The GRPO run is a smoke test of the loop (`results/rl_smoke.json`).
- That the reward predicts outcomes strongly: within-task AUROC 0.59 [0.56, 0.62] at step 10 (`results/rl_reward.json`). Real and small.
