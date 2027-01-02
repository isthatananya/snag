"""What a shell call does, from the programs it runs and not from words that appear in it.

    call_action(commands) -> (action, command)        the most telling thing the call does, and the command that does it
    call_outcome(commands, failed, text) -> [(action, error), ...]        the same once the output is known

`pip install pytest`, `git commit -m "run pytest"` and `ps | grep pytest` run no tests; `$PY -m pytest` and
`timeout 60 uv run pytest | tail` do. Tests come first, then a script, then anything else that acts, then the last
thing the call looked at. Tests left in the background have no result yet, so they are not a test run.

Used for live agents only: the graphs keep the grammar they were built with. site/parse.js holds the same code, and
both are tested on tests/fixtures/shell_commands.json.
"""
from __future__ import annotations

import re

from ..grammar import _FAIL, _PASS
from .base import _ANSI, _ZERO, output_error
from .shell import Command, read_commands

_RUNNERS = {"pytest", "py.test", "tox", "nox", "nosetests", "trial", "runtests", "vitest", "jest", "mocha", "rspec", "phpunit", "ctest"}
_TEST_VERB = {"cargo": "test nextest", "go": "test", "swift": "test", "dotnet": "test", "deno": "test", "playwright": "test"}
_TEST_TARGET = {"make": "test", "mvn": "test", "mvnw": "test", "gradle": "test check", "gradlew": "test check"}
_TEST_MODULES = {"pytest", "unittest", "nose", "twisted.trial", "tox", "nox"}
_TOOL_MODULES = {"pip", "venv", "ensurepip", "json", "http", "build", "twine", "ruff", "mypy", "black", "isort", "py_compile", "compileall"}
_RUNS_NOTHING = {"--collect-only", "--co", "--version", "-V", "--help", "-h", "--list", "--no-run"}
_TEST_SCRIPT = re.compile(r"(?:test(?::\S+)?|vitest|jest)$")
_PYTHON = re.compile(r"(?:python[\d.]*|py)$")
_SCRIPT = re.compile(r"[^-].*\.(?:py|sh)$")

# how test runners other than the grammar's pytest and unittest sum up
_TESTS_PASSED = re.compile(r"^[.sxX]+ +\[100%\]|[ℹ#] pass [1-9]|^ok\s+\S+\s+(?:[\d.]+s|\(cached\))|Test run with \d+ tests?\b.* passed|test result: ok"
                           r"|\b[1-9]\d* passing\b|\b[1-9]\d* examples?, |Tests run: [1-9]|BUILD SUCCESS", re.M)
_TESTS_FAILED = re.compile(r"[ℹ#] fail [1-9]|Test run with \d+ tests?\b.* failed|\b[1-9]\d* (?:failing|failures?)\b|(?:Failures|Errors): [1-9]|BUILD FAIL"
                           r"|^(?=[.sxX]*[FE])[.sxXFE]+ +\[ *\d+%\]", re.M)
_NOT_FOUND = re.compile(r"^.*python[\d.]*(?:\.exe)?: (?:No module named|Error while finding module) ", re.M | re.I)            # `python -m x` without x
# Claude Code's own words for a call it stopped waiting for
_STILL_RUNNING = re.compile(r"^Command (?:running in background with ID|.{0,60}moved to the background \(ID)", re.M)

_VIEW = set("cat head tail less more nl sed bat get-content gc type".split())
_SEARCH = set("grep egrep rg find ls tree locate which pwd get-childitem gci dir select-string sls get-location test-path".split())
# these set something up, report or filter: what a call does is in its other commands
_QUIET = set("""cd pushd popd echo printf set export unset true false : sleep wait test read source . trap exit return break continue done fi esac
    chmod mkdir rm touch date wc sort uniq cut tr awk jq diff cmp du df ps pgrep uptime set-location push-location select-object where-object
    foreach-object sort-object measure-object out-string format-table format-list""".split())
_GIT_LOOKS = set("diff status log show add stash branch rev-parse fetch ls-files".split())

# options that take a value, so that the value is not taken for the program
_VALUED = {
    "xargs": {"-n", "-P", "-I", "-L"}, "timeout": {"-k", "-s", "--signal", "--kill-after"}, "nice": {"-n"}, "env": {"-u", "-C"},
    "git": {"-C", "-c"},
    "uv": {"--with", "--python", "-p", "--extra", "--group", "--project", "--directory", "--package", "--env-file"},
    "npm": {"--prefix", "--filter", "--cwd", "--dir", "--workspace", "-C", "-F", "-w", "workspace"}}
_PLAIN = {"nice", "nohup", "time", "caffeinate", "env", "xargs", "npx", "bunx", "uvx"}          # wrapper [options] program ...
_WITH_VERB = {"uv": "run", "poetry": "run", "pipenv": "run", "pdm": "run", "rye": "run", "hatch": "run", "bundle": "exec"}
_ELSEWHERE = {"docker", "docker-compose", "podman", "conda", "mamba"}          # wrapper ... run ... program
_NPM = {"npm", "pnpm", "yarn", "bun"}


def _name(word: str) -> str:
    return re.sub(r"\.(?:exe|cmd|m?js)$", "", re.split(r"[\\/]", word)[-1].lower())


def _after_options(args: list[str], tool: str) -> list[str]:
    i, valued = 0, _VALUED.get(tool, ())
    while i < len(args) and (args[i].startswith("-") or args[i] in valued):
        i += 2 if args[i] in valued and i + 2 < len(args) else 1           # "pnpm -w test": -w has no value there
    return args[i:]


def _unwrap(run: list[str]) -> list[str]:
    """["timeout", "60", "uv", "run", "pytest"] -> ["pytest"]"""
    while run:
        name, args = _name(run[0]), run[1:]
        if name in _PLAIN:
            inner = _after_options(args, "npm" if name in ("npx", "bunx") else "uv" if name == "uvx" else name)
            while name == "env" and inner and "=" in inner[0]:
                inner = inner[1:]
        elif name == "timeout":
            inner = _after_options(args, name)[1:]
        elif name == "perl" and "exec @ARGV" in " ".join(args[:2]):            # perl -e 'alarm 60; exec @ARGV' pytest
            inner = args[2:]
            inner = inner[1:] if inner and inner[0].isdigit() else inner
        elif args[:1] == [_WITH_VERB.get(name)]:
            inner = _after_options(args[1:], name)
            if inner and inner[0].endswith(".py"):
                inner = ["python", *inner]
        elif name in _NPM:
            inner = _after_options(args, "npm")
            if not inner or inner[0] not in ("exec", "dlx", "x"):
                return [run[0], *inner]
            inner = _after_options(inner[1:], "npm")
        elif name == "node" and _after_options(args, name) and _name(_after_options(args, name)[0]) in _RUNNERS:
            inner = _after_options(args, name)
        elif name in _ELSEWHERE and {"run", "exec"} & set(args):
            at = next((i for i, a in enumerate(args) if _name(a) in _RUNNERS or _PYTHON.match(_name(a))), None)
            if at is None:
                return run
            inner = args[at:]
        else:
            return run
        run = inner
    return []


def _python(args: list[str]) -> str:
    if args and args[0] in _RUNS_NOTHING:
        return ""
    for i, a in enumerate(args):
        if a == "-m" and i + 1 < len(args):
            module = args[i + 1]
            if module == "coverage":
                return _python(args[i + 3:])
            if module in _TEST_MODULES:
                return "run_tests"
            return "other" if module.split(".")[0] in _TOOL_MODULES else "run_repro"
        if a == "-c":
            return "run_repro"
        if not a.startswith("-") and args[i - 1:i] not in (["-W"], ["-X"]):
            file, then = a.replace("\\", "/").rsplit("/", 1)[-1], args[i + 1:i + 2]
            return "run_tests" if file == "runtests.py" or file in ("manage.py", "setup.py") and then == ["test"] else "run_repro"
    return "run_repro"


def _kind(c: Command) -> str:
    """One command's action; "" when it is only there for the others."""
    run = _unwrap(c.run)
    if not run or run[0].startswith(("[", "$")):            # a test, or a PowerShell variable: $x = 1
        return ""
    name, args = _name(run[0]), run[1:]
    if name == "coverage":
        return _python(args[1:]) if args[:1] == ["run"] else "other"
    if name in _NPM:
        if args[:1] in (["run"], ["run-script"]):
            args = _after_options(args[1:], "npm")
        return "run_tests" if args and _TEST_SCRIPT.match(args[0]) else "other"
    plain = [a for a in args if not a.startswith(("-", "+"))]
    tests = (name in _RUNNERS or plain[:1] and plain[0] in _TEST_VERB.get(name, "").split() or name == "node" and "--test" in args
             or any(re.split(r"[-_:]", a)[0] in _TEST_TARGET.get(name, "").split() for a in plain))
    if tests or _PYTHON.match(name):
        act = "run_tests" if tests else _python(args)
        return "other" if act == "run_tests" and _RUNS_NOTHING & set(args) else act
    if name in ("bash", "sh", "zsh"):
        return "run_repro" if args and not args[0].startswith("-") and args[0].endswith(".sh") else "other"
    if name == "git":
        verb = _after_options(args, name)[:1]
        return "search" if verb == ["grep"] else "" if verb and verb[0] in _GIT_LOOKS else "other"
    if name in _VIEW:
        return "view"
    if name in _SEARCH:
        return "search"
    if name in _QUIET:
        return ""
    return "run_repro" if re.search(r"[\\/]", run[0]) and _SCRIPT.match(name) else "other"


def _flat(commands: list[Command]) -> list[Command]:
    """With the commands inside `bash -c '...'` in its place."""
    out = []
    for c in commands:
        run = _unwrap(c.run)
        flag = next((i for i, a in enumerate(run) if re.match(r"-\w*c$", a)), None) if run and _name(run[0]) in ("bash", "sh", "zsh") else None
        inner = _flat(read_commands(run[flag + 1])) if flag and flag + 1 < len(run) else []
        if inner:
            inner[0].before = c.before
        for x in inner:
            x.background = x.background or c.background
        out += inner or [c]
    return out


def call_action(commands: list[Command]) -> tuple[str, Command | None]:
    found: dict[str, Command] = {}
    for c in _flat(commands):
        kind = _kind(c)
        if c.background and kind in ("run_tests", "run_repro"):
            kind = "other"
        if kind in ("view", "search"):
            if c.before in ("|", "|&"):             # it shows what came before it
                continue
            found["look"] = c
        else:
            found.setdefault(kind, c)
    for kind in ("run_tests", "run_repro", "other"):
        if kind in found:
            return kind, found[kind]
    return (_kind(found["look"]), found["look"]) if "look" in found else ("", None)


def tests_result(text: str, runs: int) -> bool | None:
    """Did the tests pass? None: the text doesn't say so for each of the `runs`, and one of them may have failed unseen."""
    text = _ZERO.sub("", _ANSI.sub("", text))           # a colour code runs into the number: "\x1b[1m243 passed"
    if output_error(text) or _FAIL.search(text) or _TESTS_FAILED.search(text) or _NOT_FOUND.search(text):
        return False
    return True if max(len(x.findall(text)) for x in (_PASS, _TESTS_PASSED)) >= runs else None


def call_outcome(commands: list[Command], failed: bool | None, text: str) -> list[tuple[str, bool]]:
    """`failed`: the call's exit code, None when it was about something else. It speaks for the command that matters only if
    nothing after it can change it, as `pytest | tail` and `pytest; echo done` do. Then the output has to say. Tests whose
    result nobody saw are "other"."""
    commands = _flat(commands)
    action, c = call_action(commands)
    if action in ("", "view", "search"):        # these can show an error message that is not theirs
        return [(action or "other", bool(failed))]
    if _STILL_RUNNING.search(text):
        return [("other", False)]
    after = commands[commands.index(c) + 1:]
    exit_seen = failed is not None and c.words[0] not in ("if", "while", "until", "!") and all(x.before == "&&" for x in after)
    if action == "run_repro":               # a script that catches its error and prints it has still reproduced it
        return [(action, failed or output_error(text) or bool(_NOT_FOUND.search(text)))]
    if exit_seen and not failed:
        return [(action, False)]
    if action == "other":
        shows = any((_kind(x) in ("view", "search") or x.run[:1] == ["git"]) and x.before not in ("|", "|&") for x in commands)
        return [(action, failed or not shows and output_error(text))]
    passed = tests_result(text, sum(_kind(x) == "run_tests" for x in commands)) if after or failed is None else False
    if passed is None and exit_seen:
        passed = False
    later = bool(failed) and any(_kind(x) in ("run_repro", "other") for x in after)            # `pytest && git push`: the push failed
    if passed is None:
        return [("other", later)]
    return [(action, not passed)] + ([("other", True)] if passed and later else [])
