# Media kit

Drafts and shot lists for launch media. Nothing here is posted by an agent; Ananya records and posts. Every number below comes from a file in the repo, noted next to it. Copy rules: lowercase captions, no em dashes, no emojis, one decimal on percentages. Any caption that mentions storage says "Neo4j's embedded graph DB", nothing else.

## Before recording

- Record on a local build with `LAUNCHED = true` in `site/config.js` (`python -m checkagent.demo`, then http://localhost:8765). Don't flip the flag on main until launch.
- 1280 px wide for the desktop cuts, 390 px for the phone cut. Dark mode is the only mode.
- If you show your own Claude Code session, copy it out of `~/.claude/projects/` first and don't commit it. Check it for paths, names and secrets before it goes on screen.

## Assets that exist

| Asset | Where | Use |
|---|---|---|
| Hero image | `docs/hero.jpg` (1440 x 900) | recaptured 2026-12-17 from the current design with the launch flag on (nav shows "source"). README header, link preview |
| OG image | `docs/og.png` (1200 x 630) | rendered in the site style from the published run and task counts |
| Wrong turn card | `media/card_wrong_turn.png` (1200 x 675) | tweet 2; 51.4% and median 13 steps, sourced from `results/headlines.json` |
| Doom loops card | `media/card_doom_loops.png` (1200 x 675) | tweet 4; CA003 and CA001 effects, sourced from `rules/RESULTS.md` |
| Replay clip | `media/site_replay.mp4` (10 s) | tweet 1; headless capture of `site/data/replay.json` in the site layout |
| Replay of a held-out failed run | site, top section | the opening shot |
| The atlas sphere (152 states, real data) | site, behind the laptop | b-roll, background |
| Step timeline with "show the query" | site, check-a-log section | proof shot: every number has its Cypher |
| Sample logs | `site/samples/` (one SWE-agent winner, one loser, one Claude Code amber run) | drop-in demo without your own data |

## Still to capture

The minimum launch set needs one manual clip: about 20 seconds of the Claude Code hook firing on a real task. Record the moment its three lines appear after a failing step. Use a real session; skip the shot if no run triggers it.

The query shot, RL terminal, phone cut, site hero loop, Neo4j Browser shots and the additional results cards below are optional later assets.

## Neo4j Browser shots over Bolt

The graph per task is a single `.rl` file in Neo4j's embedded graph DB, and the `relate` CLI serves it over Bolt, so Neo4j Browser can draw it.

```bash
relate serve -d data/tasks/ByteInternet__pip-install-privates-20.rl --bolt 7687 --read-only
```

Open https://browser.neo4j.io, connect to `bolt://localhost:7687` (no auth), then run each query below and screenshot the graph view. The store is read-only, so nothing can change while you record. Stop the server with Ctrl+C.

| Shot | Query | What it shows |
|---|---|---|
| The task graph | `MATCH (a:State)-[n:NEXT]->(b:State) WHERE n.n >= 5 RETURN a, n, b` | the 21 moves at least 5 runs took, across the task's 40 states |
| The wrong turn | `MATCH (s:State)-[w:WRONG_TURN]->(t:Task) MATCH (s)-[n:NEXT]->(b) RETURN s, w, t, n, b` | the state where winners and losers split (gap 80.6 pts) and its next moves |
| One run's path | `MATCH (r:Run {resolved:false})-[v:VISITS]->(s:State) WITH r LIMIT 1 MATCH (r)-[v:VISITS]->(s) RETURN r, v, s` | a failed run threaded through shared states |
| The atlas | serve `data/atlas.rl` instead, then `MATCH (a:Pattern)-[l:LEADS_TO]->(b:Pattern) WHERE l.n >= 500 RETURN a, l, b` | cross-task states from the 496 training tasks |

Caption: "one graph per task, in neo4j's embedded graph db. runs that reach the same state share a node."

Before recording, set node captions in the Browser style panel to `key` for State and Pattern, and `id` for Run. Check the atlas threshold gives a readable picture; raise `l.n` if it is a hairball.

## The 4 results cards

One number per card, 1200 x 675, same type and colours as the site (black, off-white, the red for losses). Source line in small type at the bottom of each.

| Card | Big number | Line | Source |
|---|---|---|---|
| 1 | 9.7% | of agent steps came after the run had already lost | `results/headlines.json` |
| 2 | 51.4% | of failed runs took the losing branch at their task's wrong turn (33 tasks) | `results/headlines.json`, README |
| 3 | 0.64 | AUROC from the first 10 steps, vs 0.57 for the best baseline | `results/metrics.json` (within task, k=10) |
| 4 | -21.9 pts | resolve rate when the same error comes back 3 times, vs same-task runs (held out) | `rules/RESULTS.md` (CA003) |

All four are held-out numbers. Card 4 is launch-only (the rulebook is unannounced until launch).

## OG image

`docs/og.png` is the hero at 1200 x 630 with the launch flag on. At launch, copy it to `site/og.png` and add to `site/index.html`:

```html
<meta property="og:image" content="https://<final-domain>/og.png">
<meta name="twitter:card" content="summary_large_image">
```

It needs the final domain (see the Vercel rename steps in PROGRESS.md), so it is not wired in yet. Check it with a link-preview tool signed out after launch.

## Thread

The six-post primary thread is in `LAUNCH.md`. Use the replay on post 1, the wrong turn card on post 2, the manual hook clip on post 3, and the doom loops card on post 4.

## Video script (about 60 s)

| Time | On screen | Say |
|---|---|---|
| 0:00 to 0:10 | Replay goes red. | "this agent didn't fail at the end. it was lost at step 4, and kept going for 16 more steps." |
| 0:10 to 0:22 | Sphere, then the timeline. | "28,165 real agent runs on 620 tasks, merged into a graph per task. runs that reach the same state share a node, so every step has odds from real outcomes." |
| 0:22 to 0:34 | Numbers strip. | "on held-out tasks, 9.7% of all agent steps came after the run had already lost. failed runs hit that point at a median step 5, then went 13 more." |
| 0:34 to 0:46 | Hook shot, or skip to the query shot. | "in claude code it's a hook. silent while the light is green, three lines when it isn't. about 1% more input tokens." |
| 0:46 to 0:58 | RL terminal. | "and it's an rl environment: episodes can start at the exact state where a task's winners and losers split, replayed from a real run." |
| 0:58 to 1:00 | Logo, "follow for launch" or the repo link after launch. | "no model makes the call. every number is a count, and its cypher is one click away." |

Sources: step 4 and 16 more steps are the sample run on the site (ByteInternet/pip-install-privates-20, run 00007-1271); 28,165 runs and 620 tasks (`site/data/summary.json` counters); 9.7%, step 5 and 13 more (`results/headlines.json`); about 1% input tokens is the hook arm's 1.3% (95% CI -6.8% to 10.7%) in `results/token_overhead.json`; wrong-turn replay (`checkagent/rl/env.py`, `tests/test_rl_env.py`).

## Do not say

- That agents solve more tasks with Snag. Two live benches measured no lift (`results/lift.json`, `results/lift_v2.json`); the SWE-bench comparison is incomplete (`results/lift_swebench.json`).
- That the RL env trains a better agent. The GRPO smoke test only shows the loop runs: 0 of 36 episodes passed (`results/rl_smoke.json`).
- A rounded compute-savings headline. Quote early-stop rows as they are: stopping runs at their point of no return loses 2.2% of wins (site evidence strip, `site/data/summary.json` early_stop); the strictest row that loses at most 2% of wins saves 6.1% of steps and loses 1.3% (`results/headlines.json`).
- That the MCP route is cheap. It adds 57.3% input tokens on bench v2; the hook is the cheap route.

## Alt text

- Replay: "A coding agent's run replayed step by step. Each step gets a green, amber or red light; the run turns red at step 5 and continues for 13 more steps."
- Sphere: "A sphere of 152 agent states from 22,827 runs. Bigger dots were reached by more runs; brighter ones won more often than their task's usual rate; three red dots are points of no return."
- Query shot: "A step in the timeline opened to show the Cypher query behind its number and the count it returned."
- Neo4j Browser, wrong turn: "A task's graph in Neo4j Browser. One state node is highlighted as the wrong turn, with its next moves fanning out to states where runs went on to win or lose."
- Results cards: the alt text is the card's big number and line, written out in full.
