# The goal check (not ready)

**It's off by default, and it isn't ready to use.** In 46 real Claude Code and Codex sessions from one developer, it would have warned 14 times, and none of those warnings were right. Claude Code judged them, and nobody has checked that by hand. The instructions below are for people who want to help fix it. To try Snag, follow [the setup guide](try-snag.md) instead.

It warns Claude Code or Codex when it edits a file that has nothing to do with what you asked, or one you told it not to touch. No model, nothing leaves your machine.

## Install

Needs Python 3.11 or newer, and Claude Code 2.1.139 or newer (`claude --version`) or Codex 0.177 or newer (`codex --version`).

```bash
git clone --depth 1 https://github.com/isthatananya/snag.git
cd snag
python -m pip install -r requirements.txt
```

For Claude Code:

```bash
python -m checkagent install claude-code --goal-check
```

Restart Claude Code and use it as usual.

For Codex:

```bash
python -m checkagent install codex --goal-check
```

Start `codex`, type `/hooks`, and trust Snag's two hooks. Codex skips them until you do. It checks edits made with `apply_patch`, not files written by shell commands. Live warnings were tested with `codex exec` only, not the desktop app.

To turn it off again, run the same install command without `--goal-check`.

Keep the folder, the hook runs from it. This also turns on Snag's normal warnings for repeated errors and rejected edits.

## Check that it works

Work normally for a while, then look at the log. It only exists once there has been a warning.

```bash
cat ~/.snag/goal-checks.jsonl
```

Each line is one warning: time, type and file name.

## What to report

For each warning: was it right or wrong? And did your agent drift without a warning? Those misses matter most. [Open an issue](https://github.com/isthatananya/snag/issues) or DM @mandelbrotted.

## What it can't do

It can't see an agent that misunderstood you inside the right file. It stays quiet if your request names no code, files or functions. A later request lifts an earlier limit: after "only touch a.py", saying "now update b.py" allows `b.py`. Creating a new file never warns. It caught 54% of wrong-task runs in testing, on short tasks.

## Remove it

```bash
python -m checkagent install claude-code --uninstall
python -m checkagent install codex --uninstall
```
