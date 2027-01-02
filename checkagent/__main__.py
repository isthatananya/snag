"""python -m checkagent <command>

  check     the light for a run so far           (checkagent/check.py)
  report    lights and rule hits for a batch     (checkagent/report.py)
  finish    run finished work against its request (checkagent/finish.py)
  rules     eval | list                          (checkagent/rules.py)
  install   claude-code | codex                  (checkagent/install.py)
  doctor    is it installed, and does it warn?   (checkagent/doctor.py)
  log       the warnings given so far            (checkagent/doctor.py)
  mcp       run the MCP server on stdio          (checkagent/mcp_server.py)
  hook      what Claude Code and Codex run       (checkagent/hook.py)
"""
import sys


def main() -> int:
    cmd, rest = (sys.argv[1], sys.argv[2:]) if len(sys.argv) > 1 else ("", [])
    if cmd == "check":
        from .check import main as m
    elif cmd == "report":
        from .report import main as m
    elif cmd == "finish":
        from .finish import main as m
    elif cmd == "rules":
        from .rules import main as m
    elif cmd == "install":
        from .install import main as m
    elif cmd in ("doctor", "log"):
        from .doctor import doctor, show_log
        return doctor() if cmd == "doctor" else show_log(rest)
    elif cmd == "mcp":
        from .mcp_server import main as m
    elif cmd == "hook":
        from .hook import main as hook_main
        return hook_main(rest, watchdog=True)
    else:
        print(__doc__)
        return 2
    return m(rest)


def run() -> int:
    try:
        return main()
    except ModuleNotFoundError as e:
        if (e.name or "").split(".")[0] == "checkagent":
            raise
        extra = "requirements.txt" if e.name == "relate" else "requirements-dev.txt"
        print(f"{e.name} is missing. Run: {sys.executable} -m pip install -r {extra}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(run())
