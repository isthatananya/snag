# Try the goal check

Experimental. It warns Claude Code when it edits a file that has nothing to do with what you asked, or one you told it not to touch. No model, nothing leaves your machine.

## Install

Needs Python 3.12 and Claude Code 2.1.139 or newer (`claude --version`).

```bash
git clone --depth 1 -b goal-drift https://github.com/isthatananya/snag.git
cd snag
python -m pip install -r requirements.txt
python -m checkagent install claude-code --goal-check
```

Keep the folder, the hook runs from it. Restart Claude Code and use it as usual. This also turns on Snag's normal warnings for repeated errors and rejected edits.

## Check that it works

Work normally for a while, then look at the log. It only exists once there has been a warning.

```bash
cat ~/.snag/goal-checks.jsonl
```

Each line is one warning: time, type and file name.

## What to report

For each warning: was it right or wrong? And did your agent drift without a warning? Those misses matter most. [Open an issue](https://github.com/isthatananya/snag/issues) or DM @mandelbrotted.

## What it can't do

It can't see an agent that misunderstood you inside the right file. It stays quiet if your request names no code, files or functions. It caught 54% of wrong-task runs in testing, on short tasks.

## Remove it

```bash
python -m checkagent install claude-code --uninstall
```
