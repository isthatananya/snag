---
name: check-agent-cypher
description: Check-engine light for coding agents, zero-code route (relate serve --mcp, raw Cypher). Before your first source edit, after any step that errors, and before you finish, ask the Snag atlas (MCP server "checkagent", tool read_cypher) how runs in your state fared and what winners did next.
---

# Snag

The `checkagent` MCP server is a read-only graph of 22,827 real SWE-agent runs on 496 tasks.
It knows which agent states lead to resolved bugs and which lead nowhere, measured within each task.

## When to check

1. Before your first edit to a source file.
2. Right after any step whose output was an error, a traceback or failing tests.
3. Before you declare the task done (append `submit` to your history and check that).

## How to describe yourself

Keep a running list of your steps, oldest first, one token per step:

| You did | Token |
|---|---|
| Grep, Glob, `ls`, `find`, `grep` | `search` |
| Read, `cat`, `head`, `sed -n` | `view` |
| Write a new file | `create` |
| Edit an existing non-test source file | `edit` |
| Edit a test file or your own scratch script | `edit_test` |
| Run a python script that is not the test suite | `run_repro` |
| Run pytest / unittest / tox | `run_tests` |
| Finish and hand back | `submit` |
| Anything else | `other` |

Append `!` when that step's output showed an error, a traceback, failing tests or a non-zero exit, e.g. `run_tests!`.

## The call

Call `read_cypher` on the `checkagent` server with `parameters: {"actions": [...your tokens...]}` and this exact statement:

```cypher
// Check me: the check-engine light for a live agent.
// Input $actions: the agent's own action history, oldest first, one token per
// step, from: search view create edit edit_test run_repro run_tests submit other.
// Append "!" when that step's output was an error, e.g.
//   {"actions": ["search", "view", "run_repro!", "edit", "run_tests!"]}
// The query walks the same deterministic grammar as checkagent/grammar.py
// inside the graph DB, finds the agent's state in the atlas, and returns the light
// plus what runs that reached this state did next, ranked by within-task advantage.
WITH [t IN $actions | {a: CASE WHEN t ENDS WITH '!' THEN left(t, size(t) - 1) ELSE t END,
                       x: CASE WHEN t ENDS WITH '!' THEN 1 ELSE 0 END}] AS steps
WITH steps, reduce(s = {R: 0, E: 0, T: 0, P: 0, a: 'start', x: 0}, st IN steps | {
       R: CASE WHEN st.a = 'run_repro' AND st.x = 1 AND s.E = 0 THEN 1 ELSE s.R END,
       E: CASE WHEN st.a = 'edit' THEN 1 ELSE s.E END,
       T: CASE WHEN st.a = 'run_tests' THEN 1 ELSE s.T END,
       P: CASE WHEN st.a = 'edit' THEN 0
               WHEN st.a IN ['run_tests', 'run_repro'] AND s.E = 1 THEN 1 - st.x
               ELSE s.P END,
       a: st.a, x: st.x}) AS s
WITH CASE WHEN size(steps) = 0 THEN 'start'
          ELSE 'R' + toString(s.R) + 'E' + toString(s.E) + 'T' + toString(s.T) + 'P' + toString(s.P)
               + '|' + s.a + '|X' + toString(s.x) END AS key
OPTIONAL MATCH (p:Pattern {key: key})
// Fallback for rare states: same R, E, P and X flags, any T and last action, run-weighted.
// (SWE-agent rarely ran a test runner, so T=1 states are sparse in the atlas.)
OPTIONAL MATCH (m:Pattern {kind: 'state'})
WHERE key <> 'start' AND NOT m.low_support AND m.key <> 'start'
  AND left(m.key, 4) = left(key, 4) AND substring(m.key, 6, 2) = substring(key, 6, 2)
  AND right(m.key, 2) = right(key, 2)
WITH key, p, sum(m.n_runs * m.mean_adv) / CASE WHEN sum(m.n_runs) > 0 THEN sum(m.n_runs) END AS milestone_adv
OPTIONAL MATCH (p)-[l:LEADS_TO]->(nxt:Pattern)
WHERE l.n >= 10 AND l.n_tasks >= 3
WITH key, p, milestone_adv, l, nxt ORDER BY l.mean_adv DESC
WITH key, p, milestone_adv, collect(CASE WHEN l IS NULL THEN NULL ELSE {
       action: l.action, next_state: nxt.key, runs: l.n, tasks: l.n_tasks,
       adv: round(l.mean_adv, 3), ci: [round(l.ci_lo, 3), round(l.ci_hi, 3)],
       resolved_runs: l.n_resolved} END) AS moves
RETURN key AS state,
       p.label AS meaning,
       CASE WHEN p IS NOT NULL AND p.dead AND NOT p.low_support THEN 'red'
            WHEN p IS NOT NULL AND NOT p.low_support THEN CASE WHEN p.mean_adv < 0 THEN 'amber' ELSE 'green' END
            WHEN milestone_adv IS NULL THEN 'unknown'
            WHEN milestone_adv < 0 THEN 'amber'
            ELSE 'green' END AS light,
       CASE WHEN p IS NOT NULL AND NOT p.low_support THEN 'state' ELSE 'milestones' END AS light_from,
       round(milestone_adv, 3) AS milestone_adv,
       p.n_runs AS runs_seen, p.n_tasks AS tasks_seen,
       round(p.mean_adv, 3) AS adv_vs_task_base_rate,
       [round(p.ci_lo, 3), round(p.ci_hi, 3)] AS adv_ci95,
       round(p.pooled_rate, 3) AS resolve_rate_here,
       moves[0..3] AS best_next,
       moves[-1..] AS worst_next

```

## Reading the verdict

- `light`: `green` (runs here do at least as well as their task's base rate), `amber` (worse), `red` (point of no return: under 5% of runs here ever resolved), `unknown`.
- `adv_vs_task_base_rate` with `adv_ci95`: how much better or worse runs in this state did than other runs of the same task.
- `best_next` / `worst_next`: what runs that reached this state did next, with support and CI.

Treat it as evidence, not orders. On amber or red, stop and change course: if you have not confirmed your fix, run the tests or a script that exercises it; if you have not edited source yet, find and fix the cause instead of submitting.
