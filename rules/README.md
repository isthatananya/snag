# The doom-loop rulebook

One file per rule. A rule is an overlay on a run's steps: it never changes the state grammar, the graphs or any published number. It only says "this run is doing X right now".

```python
ID = "CA006"
NAME = "short name"
SUMMARY = "one line: exactly what it matches"
FIX_HINT = "one line the agent can act on"

def detect(steps) -> list[int]:
    ...  # indices of the steps where the rule fires
```

Set `NEEDS_ERROR = True` if the rule can only fire on a step that errored: the hook then skips it after a clean step.

`steps` is a list of `checkagent.adapters.Step` (`action`, `target`, `error`, `error_sig`, ...), so a rule works for every agent with an adapter.

A rule only lights the check-engine light after it passes the evidence gate: `python -m checkagent rules eval`. See [RESULTS.md](RESULTS.md) and [CONTRIBUTING.md](../CONTRIBUTING.md).
