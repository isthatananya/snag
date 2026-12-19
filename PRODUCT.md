# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Developers who run coding agents (Claude Code, SWE-agent and other MCP hosts) and want to know where a run went wrong, not only whether it failed. Secondary audience: people who train or evaluate coding agents and want the evidence behind each number.

## Product Purpose
A check-engine light for coding agents. Drop an agent log in the browser and see, step by step, where the run fell below the odds and the step after which it could no longer win, plus what winning runs did from that state. Success: a visitor drops a log or a sample and understands the verdict within one screen.

## Positioning
The light is a count, not a model's opinion: 28,165 real SWE-agent runs on 620 tasks merged into graphs, one per task, where runs that reach the same state share a node. Every rate is measured against the task's own base rate, with 95% CIs. No model touches a label, state or verdict.

## Operating Context
- Static site in `site/` (plain HTML, CSS, JS; no build step), deployed on Vercel (project check-agent-relate, root `site/`) and served locally by `python -m checkagent.demo`.
- Logs are parsed client-side by `site/parse.js`; nothing is uploaded. `tests/test_site_parser.py` keeps the JS parser in step with the Python grammar.
- Pages: `index.html` (replay, evidence, one real run, check a log, install) and `explore.html` (task graphs and atlas tables). Shared renderer `cluster.js` (subway map, lights, Cypher highlighting).

## Capabilities and Constraints
- Lights: green, amber, red, unknown. Red = past a point of no return (>= 10 runs reached the state, under 5% won).
- Terms: state, wrong turn, point of no return, atlas, base rate, pts (percentage points vs task base rate).
- All numbers on the page come from `site/data/*.json` exported from `results/`; none are hand-typed except those already in copy.

## Brand Commitments
Name "Snag". Tagline "A check-engine light for AI agents." The document-and-pulse mark represents a check-engine light for run logs.

## Evidence on Hand
Real: summary.json headlines (9.7% of steps after the point of no return; median doomed run crosses at step 5 and goes 13 more steps; early stop saves 9.74% of steps for 2.19% of wins lost), per-task graphs, three sample logs, saved Cypher queries. Absent and never to be fabricated: users, testimonials, logos, pricing, lift from the bench (bench was at ceiling, no lift).

## Product Principles
1. Show the verdict on a real run before explaining anything.
2. Every number is traceable to a count; say what it was measured against.
3. Honest about limits: weak early signal, no measured lift.
4. Private by default: logs never leave the browser.
