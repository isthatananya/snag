"""Which files a shell command edits, and what it does after that.

Live agents often edit through the shell instead of the edit tool: a heredoc into a file, sed -i, a short Python
script. One call often edits a file and then runs the tests. This module splits such a call into those two parts.

    shell_writes(cmd, cwd) -> (writes, rest, chained, tool)
        writes   [(path, new)] files whose text the command wrote. `new`: it did not need the file to exist.
                 The path is absolute when cwd is known, and "" when the command doesn't say which file
        rest     the other commands, from the last edit of a project file on. Tests that ran before it say nothing about it
        chained  the rest runs only if the write worked (&&)
        tool     what made the last write: python, sed, cat, ...

What counts: text the agent wrote itself. The output of a program sent to a file (`pytest > out.log`) does not, nor
do copies, or files on another machine (ssh, docker). When in doubt a command is not an edit: calling a test run an
edit is worse than missing an edit. site/parse.js holds the same code; tests/test_shell_edits.py compares them.
"""
from __future__ import annotations

import re

# no command without one of these can write a file, and most commands have none of them
_MAYBE = re.compile(r"(?<![0-9&=<-])>(?!&|\s*/dev/null)|\bsed\b|\bperl\b|\btee\b|\bpatch\b|\bapply\b|write|open\(")
_TOKEN = re.compile(
    r"(?P<space>(?:[ \t\r]|\\\n)+)"
    r"|(?P<comment>(?<![^\s;|&()])#[^\n]*)"
    r"|(?P<here><<-?[ \t]*(?:'[^'\n]+'|\"[^\"\n]+\"|\\?[\w.-]+))"
    r"|(?P<redir>&>>?|(?<![^\s;|&()])\d+(?:>>|>\||>&|<&|>|<)|<<<|>>|>\||>&|<&|<>|>(?!\()|<(?!\())"
    r"|(?P<op>&&|\|\||;;|\|&|[;|&\n()])"
    r"|(?P<sq>\$?'(?:[^'\\]|\\[^']|(?<=\\)')*')"
    r"|(?P<dq>\"(?:[^\"\\`$]|\\.|\$(?!\()|`[^`]*`|\$\((?:[^()]|\([^()]*\))*\))*\")"
    r"|(?P<sub>\$\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|`[^`]*`|[<>]\((?:[^()]|\([^()]*\))*\))"
    r"|(?P<esc>\\.)"
    r"|(?P<text>[^\s;|&()<>'\"`\\$]+|\$\{[^}]*\}|.)", re.S)
_KEYWORDS = {"do", "then", "else", "elif", "if", "while", "until", "!", "{", "}", "time", "sudo", "nohup", "command", "exec", "builtin"}
_TYPED = {"cat", "echo", "printf"}       # what they print is text from the command itself, or from files
_ASSIGN = re.compile(r"[A-Za-z_]\w*=", re.A)
_VAR = re.compile(r"\$(?:\{(\w+)\}|(\w+))", re.A)
_SYSTEM = re.compile(r"/(?:dev|proc|sys)/")
_TEMP = re.compile(r"/(?:private/)?(?:var/)?tmp/|/dev/shm/")
_DATA = re.compile(r"\.(?:json|jsonl|csv|tsv|log|out|txt|png|jpe?g|gif|svg|pdf|bin|raw|npy|npz|pkl|parquet|db|sqlite|wav|mp[34]|zip|gz)$", re.I)
_PY = re.compile(r"(?:\S*/)?(?:python[\d.]*|py)$")
_PY_ARG = r"((?:[^(),\[\]]|\((?:[^()]|\([^()]*\))*\)|\[[^\]]*\])+)"          # one argument, brackets balanced
_PY_OPEN = re.compile(r"(?<![\w.])open\(\s*" + _PY_ARG + r",\s*(?:mode\s*=\s*)?['\"]([rwax]?[bt]?\+?[bt]?)['\"]")
_PY_PATH = re.compile(r"(\b[A-Za-z_]\w*|\b(?:pathlib\.)?Path\([^()]*\)|\([^()\n]*(?:\([^()]*\)[^()\n]*)*\))\.(?:write_text|write_bytes|open\(\s*['\"][wax]['\"])")
_PY_READ = re.compile(r"(?<![\w.])open\(\s*" + _PY_ARG + r"(?:,\s*(?:mode\s*=\s*)?['\"]r[bt+]?['\"]|,\s*encoding\b[^()]*)?\s*\)"
                      r"|(\b[A-Za-z_]\w*|\b(?:pathlib\.)?Path\([^()]*\)|\([^()\n]*(?:\([^()]*\)[^()\n]*)*\))\.(?:read_text|read_bytes|open)\(\s*(?:\)|encoding)"
                      r"|\breadFile(?:Sync)?\(\s*" + _PY_ARG)
_JS_WRITE = re.compile(r"\b(?:write|append)File(?:Sync)?\(\s*" + _PY_ARG)
_PY_TEXT = re.compile(r"[rbuf]{0,2}('{3}|\"{3}).*?\1", re.S | re.I)       # old and new text: code in it doesn't run
_STR = re.compile(r"[rbuf]{0,2}(?:'([^'\n]*)'|\"([^\"\n]*)\")", re.I)


class Command:
    """One simple command: its words without quotes, its redirects, its heredoc, and the operator before it.

    read_commands adds `run`, the words that say what runs, and `background`: the call may end before it does."""

    def __init__(self, before: str):
        self.words, self.redirects, self.heredoc, self.before, self.text = [], [], "", before, ""
        self.run, self.background = [], False


def split_commands(cmd: str) -> list[Command]:
    out, cur, word, want, waiting = [], Command(""), None, None, []
    pos, n = 0, len(cmd)

    def end_word():
        nonlocal word, want
        if word is not None:
            if want:
                cur.redirects.append((want, word))
                want = None
            else:
                cur.words.append(word)
        word = None

    while pos < n:
        m = _TOKEN.match(cmd, pos)
        kind, t = m.lastgroup, m.group(0)
        pos = m.end()
        if kind in ("sq", "dq", "sub", "esc", "text"):
            if kind == "sq":
                t2 = t[t.index("'") + 1:-1]
            elif kind == "dq":
                t2 = re.sub(r'\\(["\\$`])', r"\1", t[1:-1])
            elif kind == "esc":
                t2 = t if t[1].isalnum() else t[1]          # a Windows path keeps its backslashes
            else:
                t2 = t
            word = (word or "") + t2
            cur.text += t
            continue
        end_word()
        if kind == "redir":
            want = t
            cur.text += t
        elif kind == "here":
            tag = re.sub(r"^<<-?[ \t]*\\?", "", t).strip("'\"")
            waiting.append((cur, tag))
        elif kind == "op":
            if cur.words or cur.redirects:
                out.append(cur)
                cur = Command(t)
            elif t not in "()\n" or not cur.before:
                cur.before = t
            if t == "\n" and waiting:
                for owner, tag in waiting:
                    e = re.compile(r"^\t*" + re.escape(tag) + r"[ \t\r]*$", re.M).search(cmd, pos)
                    owner.heredoc += cmd[pos:e.start() if e else n]
                    pos = min(e.end() + 1, n) if e else n
                waiting = []
        else:
            cur.text += " "
    end_word()
    if cur.words or cur.redirects:
        out.append(cur)
    return out


def read_commands(cmd: str) -> list[Command]:
    """The commands of a call, each with what it runs: no keywords or NAME=value, and the call's own variables filled in."""
    commands = split_commands(cmd + "\n:")           # the extra one carries an "&" at the end
    env: dict[str, str] = {}

    def expand(w):
        return _VAR.sub(lambda m: env.get(m.group(1) or m.group(2), m.group(0)), w)

    started = 0
    for k, c in enumerate(commands):
        if c.before == "&":
            for x in commands[started:k]:
                x.background = True
            started = k
        words = list(c.words)
        while words and words[0] in _KEYWORDS:
            words.pop(0)
        if words[:1] == ["for"] and "in" in words[2:3]:
            env[words[1]] = expand(words[3]) if len(words) > 3 else ""
            continue
        if words[:1] in (["export"], ["local"]):
            words.pop(0)
        if words and all(_ASSIGN.match(w) for w in words):
            for w in words:
                name, value = w.split("=", 1)
                env[name] = "/tmp/new" if "mktemp" in value else expand(value)
            continue
        while words and _ASSIGN.match(words[0]):
            words.pop(0)
        c.run = [expand(w) for w in words]
        c.redirects = [(op, expand(f)) for op, f in c.redirects]
        if c.run[:1] == ["wait"]:
            for x in commands[:k]:
                x.background = False
    return commands[:-1] if commands and commands[-1].words == [":"] else commands


def is_temp(path: str, cwd: str | None = None) -> bool:
    """Scratch space: outside the project, so never its source."""
    root = (cwd or "").replace("\\", "/").rstrip("/")
    return not (root and path.startswith(root + "/")) and bool(_TEMP.match(path) or "/scratchpad/" in path)


def _join(path: str, folder: str | None) -> str:
    path = path.replace("\\", "/")
    if not folder or re.match(r"[/~$`]|[A-Za-z]:", path):
        return path
    path = f"{folder.rstrip('/')}/{path}"
    path = re.sub(r"/(?:\./)+", "/", path)
    while re.search(r"/(?!\.\./)[^/]+/\.\./", path):
        path = re.sub(r"/(?!\.\./)[^/]+/\.\./", "/", path, count=1)
    return path


def _in_place(name: str, args: list[str]) -> list[str] | None:
    """The files sed or perl edits in place. None: it only prints."""
    files, inplace, script, i = [], False, False, 0
    while i < len(args):
        a = args[i]
        i += 1
        if a.startswith("--"):
            inplace = inplace or a.startswith("--in-place")
            script = script or a.startswith(("--expression", "--file"))
        elif a.startswith("-") and len(a) > 1:
            flags = re.match(r"-([0-9A-Za-z]*)", a).group(1)
            if name == "sed":
                k = re.match(r"[nErsuz]*", flags).group(0)
                rest = flags[len(k):]
                if rest[:1] == "i":
                    inplace = True
                    if i < len(args) and args[i] == "":         # sed -i '' on a Mac
                        i += 1
                elif rest[:1] in ("e", "f"):
                    script = True
                    i += a == "-" + k + rest[:1]                # else the script is glued to the flag
            else:
                inplace = inplace or "i" in flags.split("e")[0] and not flags.startswith("I")
                if flags[-1:] in ("e", "E"):
                    script = True
                    i += 1
        elif not script:
            script = True                                        # the first plain word is the script
        else:
            files.append(a)
    return files if inplace else None


def _names(expr: str, script: str, args: list[str], depth: int = 0) -> list[str]:
    """The file names a Python expression stands for, as far as they are written out in the script."""
    expr = expr.strip()
    m = re.fullmatch(r"(?:pathlib\.)?Path\((.*)\)(?:\.(?:expanduser|resolve|absolute)\(\))*", expr, re.S)
    if m and "(" not in m.group(1):
        expr = m.group(1).strip()
    m = re.fullmatch(r"(?:sys\.)?argv\[(\d)\]", expr)
    if m:
        return args[int(m.group(1)) - 1:int(m.group(1))]
    if re.fullmatch(r"[A-Za-z_]\w*", expr):
        if depth > 3:
            return []
        name = re.escape(expr)
        loops = re.findall(r"\bfor\s+" + name + r"\s+in\s+[\[(]([^\])]*)[\])]\s*:", script)
        if loops:
            return [a or b for a, b in _STR.findall(loops[-1])]
        loops = re.findall(r"\bfor\s+" + name + r"\s+in\s+([A-Za-z_]\w*)\s*:", script)
        sets = re.findall(r"(?:^|[;\n,]|\bas\b)[ \t]*" + name + r"\s*=(?!=)\s*([^\n;]+)", script)
        sets = [x for x in sets if x.strip() != expr and not re.match(r"(?:pathlib\.)?Path\(\s*" + name + r"\s*\)", x)]
        if sets or loops:
            return _names((sets or loops)[-1], script, args, depth + 1)
        if re.search(r"(?:^|[\n;])[ \t]*" + name + r"\s*,[^=\n]*=\s*(?:map\([\w.]+,\s*)?sys\.argv\[1:", script):
            return args[:1]
        out = []                    # def edit(path, old, new): ... edit("a.py", ...)
        for f in re.findall(r"\bdef\s+(\w+)\(\s*" + name + r"\b", script):
            for arg in re.findall(r"(?<!def )\b" + f + r"\(\s*((?:[^(),\[\]]|\([^()]*\))+)", script):
                out += [x for x in _names(arg, script, args, depth + 1) if x not in out]
        return out
    if re.match(r"[\[(].*,", expr):
        return [a or b for a, b in _STR.findall(expr)]
    parts = [a or b for a, b in _STR.findall(expr)]
    lead = re.match(r"(?:(?:pathlib\.)?Path\(|\(|os\.path\.join\()*\s*([A-Za-z_]\w*)\s*[/,+]", expr)
    if lead and parts:
        base = _names(lead.group(1), script, args, depth + 1)
        if "/" not in re.sub(_STR, "", expr) and "join(" not in expr:          # p + ".tmp"
            return [base[0] + "".join(parts)] if base else []
        return [base[0].rstrip("/") + "/" + "/".join(p.strip("/") for p in parts)] if base else ["/".join(parts)]
    if not parts or "{" in "".join(parts):
        return []
    return ["/".join([parts[0]] + [p.strip("/") for p in parts[1:]])] if "/" in re.sub(_STR, "", expr) or "join(" in expr else parts[:1]


def _script_writes(script: str, args: list[str], folder: str | None, cwd: str | None) -> list[tuple[str, bool]]:
    """Files an inline Python or Node script edits. A file it only writes is the program's output if it looks like data."""
    script = _PY_TEXT.sub("''", script)
    exprs = [m.group(1) for m in _PY_OPEN.finditer(script) if re.search(r"[wax+]", m.group(2))]
    exprs += [m.group(1) for m in _PY_PATH.finditer(script)] + [m.group(1) for m in _JS_WRITE.finditer(script)]
    read = {(a or b or c).strip() for a, b, c in _PY_READ.findall(script)}
    read_names = {n for e in read for n in _names(e, script, args)}
    out = []
    for e in dict.fromkeys(x.strip() for x in exprs):
        for name in _names(e, script, args) or [""]:
            path = _join(name, folder) if name else ""
            changed = e in read or name in read_names               # read it, then wrote it back
            if changed or name and not _DATA.search(path) and not is_temp(path, cwd):
                out.append((path, not changed))
    return out


def shell_writes(cmd: str, cwd: str | None = None) -> tuple[list[tuple[str, bool]], list[Command], bool, str]:
    if not cmd or not _MAYBE.search(cmd):
        return [], [], False, ""
    folder = (cwd or "").replace("\\", "/") or None
    made: set[str] = set()              # files this command wrote with a program's output
    writes, rest, chained, tool = [], [], False, ""
    commands = read_commands(cmd)
    for k, c in enumerate(commands):
        words = c.run
        name = words[0].rsplit("/", 1)[-1] if words else ""
        args = words[1:]
        if name == "cd":
            if args and not args[0].startswith("-"):
                folder = _join(args[0], folder)
            continue
        found: list[tuple[str, bool]] = []
        if name == "xargs" or name == "find":
            at = next((i for i, w in enumerate(args) if w in ("sed", "perl")), None)
            if at is not None and _in_place(args[at], args[at + 1:]) is not None:
                found = [("", False)]
        elif name in ("sed", "perl"):
            files = _in_place(name, args)
            if files is not None:
                found = [(_join(f, folder), False) for f in files] or [("", False)]
        elif _PY.match(name) or name == "node":
            inline = c.heredoc if not args or args[0] == "-" or not [a for a in args if not a.startswith("-")] else ""
            flag = next((i for i, a in enumerate(args) if re.fullmatch(r"-[A-Za-z]*[ce]", a)), None)
            if flag is not None and flag + 1 < len(args) and all(a.startswith("-") for a in args[:flag]):
                inline, args = args[flag + 1], args[flag + 1:]
            if inline:
                found = _script_writes(inline, [a for a in args[1:]], folder, cwd)
        elif name == "patch" and "--dry-run" not in args or name == "git" and args[:1] == ["apply"] and not {"--check", "--stat"} & set(args):
            files = re.findall(r"^\+\+\+ (?:b/)?(\S+)", c.heredoc, re.M)
            found = [(_join(f, folder), False) for f in files if f != "/dev/null"] or [("", False)]
        elif name in ("mv", "cp"):
            plain = [a for a in args if not a.startswith("-")]
            if len(plain) == 2 and _join(plain[0], folder) in made:
                found = [(_join(plain[1], folder), False)]
        outs = [(op, _join(f, folder)) for op, f in c.redirects if op in (">", ">>", ">|", "1>", "1>>")]
        before = commands[k - 1] if k and c.before in ("|", "|&") else None
        typed = name in _TYPED
        if not name and c.words[:1] == ["}"]:                     # { echo a; echo b; } > file
            at = next((i for i in range(k - 1, -1, -1) if commands[i].words[:1] == ["{"]), k)
            typed = at < k and all(next((w for w in x.words if w != "{"), "") in _TYPED for x in commands[at:k])
        if name == "tee":
            src = before.words[0] if before and before.words else ""
            typed = bool(c.heredoc) or src in _TYPED
            outs += [(">>" if {"-a", "--append"} & set(args) else ">", _join(a, folder)) for a in args if not a.startswith("-")]
        for op, f in outs:
            if _SYSTEM.match(f) and not _TEMP.match(f):
                continue
            if typed and f not in made:                # `echo end >> out.log` after a program wrote to it is a log too
                found.append((f, op in (">", ">|", "1>")))
            else:
                made.add(f)
        if found:
            chained = k + 1 < len(commands) and commands[k + 1].before == "&&"
            writes += found
            if not all(p and is_temp(p, cwd) for p, _ in found):
                rest.clear()
            tool = "python" if _PY.match(name) else name
        elif words and name not in ("done", "fi", "esac"):
            rest.append(c)
    return writes, rest, chained, tool


_TOOL_FAILED = re.compile(r"^(?:\S*/)?(?:sed|perl|patch|tee)\b[^\n]*:.*|^error: (?:patch failed|corrupt patch|.*patch does not apply).*|^Hunk #\d+ FAILED.*", re.M)
_SCRIPT_FAILED = re.compile(r"(?:Traceback \(most recent call last\):\n)?(?:[ \t][^\n]*\n)*?[ \t]*File \"<(?:stdin|string)>\"[^\n]*\n(?:[ \t][^\n]*\n)*[^\n]*\n?"
                            r"|\[(?:stdin|eval)\]:\d+\n.*?\n\w*Error[^\n]*\n(?:[ \t]+at [^\n]*\n?)*", re.S)
_NO_ACCESS = re.compile(r"^.*(?:No such file or directory|Permission denied|Is a directory|Read-only file system|cannot create).*", re.M)


def write_failed(text: str, tool: str, paths: list[str], rest: list[Command]) -> tuple[bool, str]:
    """(did the write itself fail, the output without that failure). What ran after it may have failed too."""
    if tool in ("python", "node"):
        # two inline scripts in one call look the same in a traceback: then don't blame the write
        if any(re.match(r"(?:\S*/)?(?:python[\d.]*|node)\s+(?:-\S*\s*)*(?:$|[\"'])", c.text.strip()) for c in rest):
            return False, text
        m = _SCRIPT_FAILED.search(text)
    elif tool in ("sed", "perl", "patch", "git", "tee"):
        m = _TOOL_FAILED.search(text)
    else:
        m = next((m for m in _NO_ACCESS.finditer(text) if any(p and p.rsplit("/", 1)[-1] in m.group(0) for p in paths)), None)
    return (True, text[:m.start()] + text[m.end():]) if m else (False, text)
