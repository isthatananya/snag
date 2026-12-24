# Try Snag for a day

Snag watches Claude Code or Codex while it works and speaks up when the agent is stuck: the same error three times, or edits that keep getting rejected. No API key, no model, and nothing leaves your machine.

You need Python 3.11 or newer, and Claude Code 2.1.139+ or Codex 0.177+.

## 1. Install (about 2 minutes)

Put it somewhere it can stay. The hook runs from this folder.

Mac or Linux:

```bash
git clone --depth 1 https://github.com/isthatananya/snag.git
cd snag
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Windows (PowerShell):

```powershell
git clone --depth 1 https://github.com/isthatananya/snag.git
cd snag
py -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
```

Then pick your agent. On Windows, write `.venv\Scripts\python` instead of `python` from here on.

```bash
python -m checkagent install claude-code --goal-check
python -m checkagent install codex --goal-check
```

`--goal-check` is experimental. It also warns when the agent edits a file you told it not to touch, or one that has nothing to do with your request. Leave it out if you only want the basics.

**Codex only:** start `codex`, type `/hooks`, and trust Snag's two hooks. Codex skips them until you do.

## 2. Check that it works

```bash
python -m checkagent doctor
```

It runs your installed hook on a fake session and shows what your agent would see. Then restart Claude Code or Codex.

## 3. Use your agent as usual

Snag is quiet most of the time. That's normal: it speaks only when something looks stuck. To see what it has said:

```bash
python -m checkagent log
```

You can also check a session you already have, including old ones that went badly. Claude Code keeps them in `~/.claude/projects/`, Codex in `~/.codex/sessions/`.

```bash
python -m checkagent report path/to/session.jsonl --format md
```

## 4. Tell me what happened

1. Did the install work the first time? If not, where did it stop?
2. For each warning in `log`: was it right, wrong, or right but useless?
3. Did your agent get stuck or wander off **without** a warning? These matter most.
4. Did the agent do anything different after a warning?
5. Would you keep it on? Why or why not?

DM [@mandelbrotted](https://x.com/mandelbrotted) or [open an issue](https://github.com/isthatananya/snag/issues). If you paste the log, read it first: it can contain error messages, file names and parts of your request.

## Remove it

```bash
python -m checkagent install claude-code --uninstall
python -m checkagent install codex --uninstall
```

Then delete the `snag` folder and `~/.snag`.

## What it can't do yet

- The warnings are based on 28,165 recorded runs of a different agent (SWE-agent, Python repos). Nobody has measured yet whether Snag makes Claude Code or Codex solve more tasks. That's partly what your feedback is for.
- It can't tell when the agent misunderstood you but is working in the right file.
- Cursor isn't supported yet.
