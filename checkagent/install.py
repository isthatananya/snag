"""python -m checkagent install claude-code [--finish-check] [--goal-check] [--dry-run] [--uninstall]
python -m checkagent install claude-code --mcp [--scope user|project|local] [--dry-run] [--uninstall]
python -m checkagent install codex [--goal-check] [--dry-run] [--uninstall]

Default: a hook in <config>/settings.json (checkagent/hook_start.py) on three events: PostToolUse,
PostToolUseFailure (failed calls) and PostToolBatch (calls rejected before they ran). It is silent
unless a proven rule fires (CA001 or CA003), and then adds at most 4 lines to the agent's context. No tool
calls and no extra turns: on bench v2 an earlier, more talkative version added about 1% input tokens, against
about 60% for the MCP route (results/token_overhead.json).

--finish-check (opt-in): one more event, Stop. When Claude Code is about to finish work that changed files, Codex runs
that work in a copy and Snag passes on a check that fails (checkagent/finish.py). One Codex session per request.

--mcp (opt-in): the three tools instead, so the agent can ask on demand.
  1. claude mcp add checkagent --scope user -e PYTHONPATH=<repo> -- <python> -m checkagent mcp
  2. copies skill/check-agent/ to <config>/skills/check-agent/

codex: the same hook in $CODEX_HOME/hooks.json, on PostToolUse (Codex sends it for failed commands too)
and on PreToolUse for patches (a rejected patch sends no PostToolUse). Codex asks you to trust it once.

Raw Cypher alternative (no Python tools):
  claude mcp add checkagent -- relate serve --mcp stdio --database <repo>/data/atlas.rl --read-only
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shlex
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILL = ROOT / "skill" / "check-agent"


def config_dir() -> Path:
    base = os.environ.get("CLAUDE_CONFIG_DIR")
    return Path(base) if base else Path.home() / ".claude"


def mcp_add_cmd(claude: str, scope: str) -> list[str]:
    return [claude, "mcp", "add", "checkagent", "--scope", scope, "-e", f"PYTHONPATH={ROOT}",
            "--", sys.executable, "-m", "checkagent", "mcp"]


EVENTS = ("PostToolUse", "PostToolUseFailure", "PostToolBatch")
MIN_CLAUDE = (2, 1, 139)          # the first version that runs `command` + `args` directly, without a shell


def hook_entry() -> dict:
    """No shell: faster, and the same on Windows with or without Git Bash."""
    return {"type": "command", "command": Path(sys.executable).as_posix(),
            "args": ["-S", (ROOT / "checkagent" / "hook_start.py").as_posix()], "timeout": 30}


def _is_ours(x: dict) -> bool:
    return bool(re.search(r"checkagent hook|checkagent/hook_start\.py", x.get("command", ""))) or any("checkagent/hook_start.py" in str(a) for a in x.get("args") or [])


def claude_version() -> tuple | None:
    claude = shutil.which("claude")
    try:
        out = subprocess.run([claude, "--version"], capture_output=True, text=True, timeout=30).stdout if claude else ""
    except (OSError, subprocess.TimeoutExpired):
        return None
    m = re.match(r"(\d+)\.(\d+)\.(\d+)", out)
    return tuple(map(int, m.groups())) if m else None


def _drop_ours(hooks: dict) -> bool:
    """Remove every Snag entry, from any event and any earlier version. True if there was one."""
    found = False
    for event in list(hooks):
        keep = [h for h in hooks[event] if not any(_is_ours(x) for x in h.get("hooks", []))]
        if len(keep) != len(hooks[event]):
            found = True
            hooks[event] = keep
            if not keep:
                del hooks[event]
    return found


def _load(settings: Path) -> dict:
    """The settings as they are, or SystemExit with a reason: we must not guess at a file we can't read."""
    if not settings.exists():
        return {}
    try:
        cfg = json.loads(settings.read_text(encoding="utf-8"))
    except ValueError as e:         # comments and trailing commas are the usual cause
        raise SystemExit(f"{settings} isn't plain JSON ({e}). Nothing was changed. Fix that line, then run this again.")
    if not isinstance(cfg, dict) or not isinstance(cfg.get("hooks", {}), dict):
        raise SystemExit(f"{settings} doesn't look like a settings file. Nothing was changed.")
    return cfg


def _save(settings: Path, cfg: dict) -> None:
    """Keep the file's line endings, so the diff shows only what changed, and a copy of what was there."""
    settings = settings.resolve()       # dotfiles are often symlinks: replace the file, not the link
    settings.parent.mkdir(parents=True, exist_ok=True)
    tmp = settings.with_name(settings.name + ".snag-tmp")
    crlf = False
    try:
        if settings.exists():
            crlf = b"\r\n" in settings.read_bytes()
            shutil.copy2(settings, tmp)     # so the new file keeps the old one's permissions
            shutil.copy2(settings, settings.with_name(settings.name + ".snag-backup"))
        tmp.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\r\n" if crlf else "\n")
        os.replace(tmp, settings)           # a crash leaves the old file or the new one, never half of one
    except OSError as e:
        tmp.unlink(missing_ok=True)
        raise SystemExit(f"Could not save {settings} ({e.strerror or e}). Nothing was changed.")


OPTIONS = {"goal_check": "SNAG_GOAL_CHECK", "finish_check": "SNAG_FINISH_CHECK"}


def add_hook(settings: Path, dry_run: bool = False, **options: bool) -> dict:
    """Merge the hook into a Claude Code settings.json, replacing any earlier install and keeping everything else.

    An option is on only if this install asks for it, so a plain install turns off an earlier one."""
    cfg = _load(settings)
    hooks = cfg.setdefault("hooks", {})
    _drop_ours(hooks)
    for event in EVENTS:
        entry = {"hooks": [hook_entry()]}
        hooks.setdefault(event, []).append(entry if event == "PostToolBatch" else {"matcher": "*", **entry})
    if options.get("finish_check"):
        hooks.setdefault("Stop", []).append({"hooks": [{**hook_entry(), "timeout": 440}]})
    env = {k: v for k, v in cfg.pop("env", {}).items() if k not in OPTIONS.values()}
    env |= {name: "1" for option, name in OPTIONS.items() if options.get(option)}
    if env:
        cfg["env"] = env
    if not dry_run:
        _save(settings, cfg)
    return cfg


def remove_hook(settings: Path) -> bool:
    """Take out only what add_hook put in. True if there was anything to remove."""
    cfg = _load(settings)
    found = _drop_ours(cfg.get("hooks", {}))
    ours = [k for k in cfg.get("env", {}) if k in OPTIONS.values()]
    if not found and not ours:
        return False
    for k in ours:
        del cfg["env"][k]
    for k in ("hooks", "env"):
        if k in cfg and not cfg[k]:
            del cfg[k]
    _save(settings, cfg)
    return True


def codex_dir() -> Path:
    base = os.environ.get("CODEX_HOME")
    return Path(base) if base else Path.home() / ".codex"


def codex_command(goal_check: bool = False) -> str:
    """Codex runs this in the session's shell: PowerShell on Windows, else bash or zsh."""
    e = hook_entry()
    words = [e["command"], *e["args"], "codex", *(["--goal-check"] if goal_check else [])]
    if os.name != "nt":
        return shlex.join(words)
    if not any(re.search(r"[^\w:./~+-]", w) for w in words):
        return " ".join(words)          # nothing to quote, so it runs in cmd too
    return "& " + " ".join("'" + w.replace("'", "''") + "'" if re.search(r"[^\w:./~+-]", w) else w for w in words)


def add_codex_hook(path: Path, dry_run: bool = False, goal_check: bool = False) -> dict:
    """Merge into Codex's hooks.json, replacing an earlier install and keeping everything else."""
    cfg = _load(path)
    hooks = cfg.setdefault("hooks", {})
    _drop_ours(hooks)
    entry = {"type": "command", "command": codex_command(goal_check), "timeout": 30}
    for event, matcher in (("PreToolUse", "^apply_patch$"), ("PostToolUse", "^(Bash|apply_patch)$")):
        hooks.setdefault(event, []).append({"matcher": matcher, "hooks": [dict(entry)]})
    if not dry_run:
        _save(path, cfg)
    return cfg


def codex(a) -> int:
    path = codex_dir() / "hooks.json"
    if a.uninstall:
        found = remove_hook(path)
        if found and json.loads(path.read_text(encoding="utf-8")) == {}:
            path.unlink()               # we made it, and nothing else is in it
        print(f"removed Snag from {path}" if found else f"nothing to remove in {path}")
        return 0
    if not codex_dir().is_dir():
        print(f"{codex_dir()} not found. Install Codex and run it once first.")
        return 1
    print(f"add hook to {path}: {codex_command(a.goal_check)}")
    add_codex_hook(path, a.dry_run, a.goal_check)
    if not a.dry_run:
        from .lights import build
        build()
        print("done. One step is left: Codex skips a new hook until you trust it. Start codex, type /hooks and trust Snag's two hooks.")
        print("Check that it works: python -m checkagent doctor")
    return 0


def remove_mcp(scope: str) -> bool:
    """Undo --mcp: the server, and the skill files we copied. True if there was anything to remove."""
    claude = shutil.which("claude")
    found = bool(claude) and subprocess.run([claude, "mcp", "remove", "checkagent", "--scope", scope],
                                            capture_output=True, text=True).returncode == 0
    dest = config_dir() / "skills" / "check-agent"
    for f in SKILL.iterdir():
        if (dest / f.name).is_file():
            (dest / f.name).unlink()
            found = True
    if dest.is_dir() and not any(dest.iterdir()):       # the user may keep files of their own there
        dest.rmdir()
    return found


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(prog="checkagent install")
    ap.add_argument("target", choices=["claude-code", "codex"])
    ap.add_argument("--scope", default="user", choices=["user", "project", "local"], help="for --mcp only; the hook is always for your user")
    ap.add_argument("--mcp", action="store_true", help="opt in to the MCP server and skill instead of the hook")
    ap.add_argument("--hook", action="store_true", help=argparse.SUPPRESS)  # the default; kept for old docs
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--goal-check", action="store_true", help="experimental and not ready: also compare edits with your request (off unless you pass this)")
    ap.add_argument("--finish-check", action="store_true", help="experimental: when Claude Code is about to finish, have Codex run the work and pass on a check "
                    "that fails. One Codex session each time, from your allowance, and Codex sends the code it reads to OpenAI")
    ap.add_argument("--uninstall", action="store_true", help="remove the hook and the goal check setting, or with --mcp the server and skill")
    a = ap.parse_args(argv)
    if a.uninstall and a.dry_run:
        ap.error("--dry-run only works for installing")
    if a.finish_check and (a.target != "claude-code" or a.mcp):
        ap.error("--finish-check is for the claude-code hook")
    if a.finish_check and not a.uninstall and not shutil.which("codex"):
        ap.error("--finish-check needs the codex command, signed in")
    if a.target == "codex":
        if a.mcp or a.scope != "user":
            ap.error("--mcp and --scope are for claude-code")
        return codex(a)
    if a.scope != "user" and not a.mcp:
        ap.error("--scope works only with --mcp. The hook holds paths on this machine, so it goes in your user settings")
    if a.uninstall and a.mcp:
        print("removed Snag's MCP server and skill" if remove_mcp(a.scope) else "no MCP server or skill to remove")
        return 0
    if a.uninstall:
        settings = config_dir() / "settings.json"
        print(f"removed Snag from {settings}" if remove_hook(settings) else f"nothing to remove in {settings}")
        return 0
    if not a.mcp:
        settings = config_dir() / "settings.json"
        have = claude_version()
        if have and have < MIN_CLAUDE:
            print(f"Claude Code {'.'.join(map(str, have))} is too old for this hook; update to "
                  f"{'.'.join(map(str, MIN_CLAUDE))} or newer (claude update). Nothing was changed.")
            return 1
        e = hook_entry()
        print(f"add hook to {settings} for {', '.join(EVENTS)}: {' '.join([e['command'], *e['args']])}")
        print(f"goal check: {'on (experimental, not ready)' if a.goal_check else 'off'}")
        if a.finish_check:
            print("finish check: on (experimental). Each finished request runs one Codex session from your allowance, and Codex sends the code it reads to OpenAI")
        add_hook(settings, a.dry_run, goal_check=a.goal_check, finish_check=a.finish_check)
        if not a.dry_run:
            from .lights import build
            build()
            if a.finish_check:
                print("When a request is finished, Claude Code waits for the check: about 15 seconds on a small project, never more than 7 minutes.")
            print("done. While it works, Claude Code will add at most 4 lines to the agent's context, and only when it repeats an error or its edits keep failing.")
            print("Check that it works: python -m checkagent doctor")
        return 0
    from importlib.util import find_spec
    if not find_spec("mcp"):
        print(f"The MCP route needs one more package. Run: {sys.executable} -m pip install mcp")
        return 1
    claude = shutil.which("claude")
    if not claude:
        print("claude CLI not found on PATH. Install Claude Code first: https://docs.claude.com/claude-code")
        return 1
    cmd = mcp_add_cmd(claude, a.scope)
    dest = config_dir() / "skills" / "check-agent"
    print("register MCP server:", " ".join(f'"{c}"' if " " in c else c for c in cmd))
    print(f"copy skill: {SKILL} -> {dest}")
    if a.dry_run:
        return 0
    existing = subprocess.run([claude, "mcp", "get", "checkagent"], capture_output=True, text=True)
    if existing.returncode == 0:
        print("a 'checkagent' MCP server is already registered; replacing it")
        subprocess.run([claude, "mcp", "remove", "checkagent", "--scope", a.scope], capture_output=True, text=True)
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(r.stdout.strip() or r.stderr.strip())
    if r.returncode != 0:
        return r.returncode
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copytree(SKILL, dest, dirs_exist_ok=True)
    print("done. In Claude Code, the tools are mcp__checkagent__check_me, wrong_turn and explain.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
