# Where Snag is going, and what we know so far

2 January 2027. Results, including the bad ones, and the plan they lead to.

## The goal

> A check-engine light for any coding agent. It notices a run going wrong, warns the agent in time, and more tasks get solved as a result.

The last part is the one that counts. **Nobody has shown it yet, for Snag or with Snag.** Most of what follows is about finding out whether it can be done.

At the goal, Snag:

| Feature | Now |
|---|---|
| Watches a run after every step, on Claude Code, Codex and Antigravity | Claude Code and Codex |
| Speaks when stepping in would help, not when a run only looks bad | **Not yet.** No rule can tell |
| Checks that finished work does what was asked | Built, too strict, off by default |
| Warns with evidence: what failed, what was tried, what was never checked | Quotes the error, and for finished work the failing command |
| Offers a way out: one check to run, or the last good point | Not yet |
| Interrupts at most 15% of runs that would have succeeded | The live rules do, at 5% or less. The finish check doesn't |
| Shows a live light in the status line | Not yet |
| Reports on past runs, and checks a log in the browser without uploading it | Works |
| Rescores itself when agents change, and drops rules that stop working | One command rescores. Dropping is by hand |

## What we found

### 1. The rules don't tell a failing run from a good one on current agents

The published patterns come from SWE-agent runs. We scored all five rules, and two new ones, on 738 recorded Claude Code and Codex runs. In each of the 183 pairs, the same setup both solved and failed the same task, so a hard task can't explain the difference. The pass marks were committed before scoring.

- **None passed.** Passing takes 10 points. The scores run from -5.8 to +3.9.
- **The two live rules** warned in 4 of 362 failed and 1 of 376 solved runs (CA001), and 19 and 19 (CA003).
- **A trained detector did no better.** It learned from 7,441 other runs. Shown a solved and a failed run of one task, it picked the failed one 49% to 51% of the time up to step 80. A weak clue planted in the data was found, so the test can see one.

This doesn't show that the warnings are useless to an agent that is stuck. It shows that they don't predict failure. [All numbers](../bench/recorded/README.md)

### 2. Reading the change helps, but not enough

Codex read the request and the final change for 20 pairs, without running anything. It ranked the failed run first 72% of the time, but at its best threshold it warned in 5 of 20 solved runs.

### 3. Running the finished work finds real problems, and too many of them

With `--finish-check`, Snag has Codex try the work in a copy when Claude Code says it is done. Snag speaks only if Codex's own log shows the command, and the words it contradicts are in the request.

On real projects it held **5 of 7 failed runs and 4 of 5 solved ones**. The limit we had written down was 2 solved runs out of 11, so it failed, and we stopped after 12 of the 22 runs. Only 2 of the 5 failed runs were clearly held for what the hidden tests check. The wrong holds were about cases at the edge of the request.

### 4. Snag misread some sessions

- 12 of the 738 runs ended red, which says "finished without editing source". 9 of the 12 had edited source, with shell commands. With #19's reader, 5 are red and 2 of those are wrong.
- That reader finds the edits in 722 of the 728 runs that changed code.
- It missed tests that passed in coloured output, such as pytest's `243 passed` in green. Fixed here.
- A pytest that crashed before running, piped through `tail`, read as a pass. Fixed here.
- Of 30 reports read next to their runs, 3 say the tests pass when only a narrower check did. That comes from the frozen state rules, so it is not fixed.

### 5. A session can be copied from any step

We copied a small Claude Code session at each of its 11 steps, with a scripted model on localhost. All 11 copies had the right files and conversation, and finished correctly. So we can warn some copies, leave others alone, and compare. The same with a real model is untested.

## What the research says

| Finding | Source |
|---|---|
| Among attempts at the same task, early steps barely predict which will fail: about 0.50, where 0.50 is guessing, and 0.56 late in the run. 147,002 runs | [Continue or Restart?](https://arxiv.org/abs/2610.35971) |
| In 85% of the failed runs that were replayed, the known fix still worked after the agent had stopped trying. The files weren't ruined. Whether the agent could have recovered is another question | [Failure is a Process](https://arxiv.org/abs/2607.09510) |
| A vague "you may be failing" never clearly helped, and cost one model 25 to 30 points. Question and web tasks, not coding | [The Intervention Paradox](https://arxiv.org/abs/2602.03338) |
| Going back and naming the failed check recovered 45% of wrong runs, against 36% for "recheck" and 16% for a plain retry. Small models, not coding | [Real-Time Detection and Repair](https://arxiv.org/abs/2608.02464) |
| A model that stops bad steps before they run took one agent from 15 to 22 of 50 coding tasks, and Claude Sonnet 4.6 from 30 to 33. One run per task | [HiSentinel](https://arxiv.org/abs/2609.39957) |
| Restarting with the old changes on offer raised solved coding tasks from 66.6% to 71.8% on one model | [Fail-Fast, Restart-Smart](https://arxiv.org/abs/2608.03222) |
| Blocking every forbidden action didn't solve more tasks: 72.7% without, 70.9% with | [LeanGuard](https://arxiv.org/abs/2611.02332) |
| The value of stepping in can be measured by deciding at random whether to. Customer service and phone tasks | [Knowing When to Intervene](https://arxiv.org/abs/2611.09792) |

What we take from it:

- **Don't guess early.** The papers and our own detector agree that there is little to see.
- **Say what failed.** A named, failing check is the kind of message with the best evidence behind it.
- **Count the harm.** A warning that breaks good runs can cost more than it saves, most of all on a strong agent that rarely fails.

In the searches we did, nobody had measured which moments a warning rescues on real coding tasks, with rules anyone can read, on the agents people use. That is the gap Snag could fill. It was a handful of searches, so look again before claiming it.

## What comes next

1. **Make the finish check hold only when what was asked for is broken.** Develop it on the first 10 projects, which have now been seen. Score it once on others.
2. **Measure whether it helps.** Copy runs at the point where it speaks. Warn some, leave some alone, and give some a plain "recheck your work". It helps if more warned copies end up solved, after counting the good runs it broke.
3. **Prove it in the open.** Five tasks and five models, four times each, with and without Snag: 200 runs, every result published. In our simulation that has a 72% chance of showing a gain of 19 points. Smaller gains need more runs.

**Stop rules.** If naming the exact problem doesn't rescue clearly more runs than "recheck your work", no real warning will either, and we publish that.

## For the owner to decide

- **Should CA001 and CA003 keep speaking live?** They fail the recorded test, but they are rare, and nobody has measured whether they help a stuck agent. This PR leaves them on.
- **May Snag use a model?** The README says no model makes the call. The finish check breaks that, on purpose and only when asked for: Codex looks for the problem, and plain code decides whether the evidence counts.
