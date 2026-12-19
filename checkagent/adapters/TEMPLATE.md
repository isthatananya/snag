# Add your agent

Snag reads every agent through one schema, `Step` (`base.py`). An adapter turns one log file into a list of `Step`s. Nothing else in the code knows which agent wrote the log.

```python
Step(action="edit", target="src/utils.py", error=True, raw="Edit {...}", tokens=120, error_sig="3f2a9c01de")
```

| field | meaning |
|---|---|
| `action` | one of `search view create edit edit_test run_repro run_tests submit other` |
| `target` | file, script or search pattern the step acted on, repo-relative. Never an absolute path |
| `error` | the output showed a traceback, failing tests, a rejected edit or a tool error |
| `raw` | a short excerpt of the call, for display only |
| `tokens` | tokens spent on the step, if the log records them, else `None` |
| `error_sig` | `error_signature(output)` when `error`, else `None` |

## Mapping rules (keep them the same across agents)

| agent does | action |
|---|---|
| grep, find, ls, glob, code search | `search` |
| reads or scrolls a file | `view` |
| writes a new file | `create` |
| edits a source file | `edit` |
| edits a test file, or a file it created itself (scratch scripts) | `edit_test` |
| runs pytest, tox, unittest, a test runner | `run_tests` |
| runs a script (`python repro.py`) | `run_repro` |
| ends the session, submits | `submit` (add one at the end if the log has no explicit submit) |
| anything else that touches the environment | `other` |

Skip steps that don't touch the environment: planning tools, todo lists, subagent calls, chat.

## Steps

1. Copy `_template.py` to `<agent>.py` and fill in `detect` and `parse`.
2. Register it in `ADAPTERS` in `__init__.py`.
3. Add a small, synthetic fixture log to `tests/fixtures/` (no private code, no real paths) and a test in `tests/test_adapters.py` that pins the expected tokens.
4. Run `python -m pytest -q` and `python -m checkagent report tests/fixtures/<your fixture>`.

Wanted: Codex CLI, opencode, Aider, OpenHands, Cursor, Gemini CLI.
