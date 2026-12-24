"""Goal drift: is the agent still working on what the user asked for? No model involved.

The state atlas looks at how a run is going, never at what it is for, so an agent that calmly
solves the wrong problem stays green. This module compares each edit with the user's own words.

  broken_limit    the user said "don't touch X" (or "only change X") and the agent edited against it;
                  a later request to edit X lifts it
  unlinked_edit   the agent edited an existing file that nothing connects to the request

A file is linked to the request when any of these holds:
  1. the request names its path, file name or module
  2. its content, as the agent saw it, contains a term from the request
  3. a search for a term from the request returned it
  4. a linked file the agent read refers to its module, or it shares a traceback with one
Terms are the identifiers in the request (code spans, snake_case, CamelCase, dotted names, file names).
Too few terms means no opinion: a vague request can't be used to call an edit drift.

This is a prompt to re-read the request, not a verdict. It can't see an agent that is in a
linked file and has misunderstood the request. See results/drift.json for false alarms.
"""
from __future__ import annotations

import json
import re

MIN_TERMS = 2
EXTS = "py|js|jsx|ts|tsx|go|rs|java|rb|php|c|h|cc|cpp|hpp|cs|swift|kt|css|scss|html|vue|svelte|sql|sh|json|ya?ml|toml|cfg|ini|md|rst|txt|lock|env"
_FILE = re.compile(rf"(?<![\w/.-])((?:[\w.-]+/)*[\w.-]*\w\.(?:{EXTS}))(?![\w/])")
_DIR = re.compile(r"(?<![\w/.:-])((?:[\w.-]+/)+)(?![\w.])")
_SPAN = re.compile(r"`([^`\n]{2,80})`")
_IDENT = re.compile(r"[A-Za-z_][A-Za-z0-9_]{2,}")
_NEG = re.compile(r"\b(?:do not|don'?t|dont|never|without|avoid)\s+(?:\w+\s+){0,2}?(?:touch|edit|modify|chang|alter|mess)\w*|\bleave\b(?=.{0,80}\balone\b)", re.I)
_ONLY = re.compile(r"\bonly\s+(?:touch|edit|modify|change|work (?:on|in))\b", re.I)
# "now update X", "ok, please also rewrite X": the user asking for an edit, not talking about one
_ASKS = re.compile(r"\s*(?:(?:ok(?:ay)?|now|also|and|please|next|yes|actually|go ahead and|(?:you|u) (?:can|may|should)|can you|could you)\b[\s,:]*)*"
                   r"(?:edit|modify|change|touch|update|rewrite|fix|add|create|write|remove|delete|refactor|rename)\b", re.I)
_ASIDE = re.compile(r"\b(?:so|like|using|from|based|match\w*|per|according|because|since)\b", re.I)     # "fix a.py to match b.py"
_CLAUSE = re.compile(r"[\n;!?]|\.(?=\s|$)|,?\s+(?:but|instead|then)\s+", re.I)
# identifiers that say nothing about which part of a repo is meant
STOP = set("""self none true false null undefined import from class return print python python3 pytest unittest
javascript typescript django flask github https http www com org html json yaml readme todo error exception
traceback typeerror valueerror keyerror attributeerror indexerror assertionerror runtimeerror importerror
modulenotfounderror nameerror file line module test tests init main args kwargs str int dict list""".split())


class Event:
    """One thing the agent did. kind: view, search, edit, create, run, other."""

    def __init__(self, kind: str, path: str = "", query: str = "", output: str = ""):
        self.kind, self.path, self.query, self.output = kind, path, query, output


def norm(p: str, cwd: str | None = None) -> str:
    p = (p or "").replace("\\", "/").strip("'\" ")
    c = (cwd or "").replace("\\", "/").rstrip("/")
    if c and p.lower().startswith(c.lower() + "/"):
        p = p[len(c) + 1:]
    return p[2:] if p.startswith("./") else p


def terms(ask: str) -> set[str]:
    """Identifiers in the request, lowercased. Plain English words are left out."""
    out: set[str] = set()
    for w in _IDENT.findall(ask):
        if "_" in w.strip("_") or re.search(r"[a-z][A-Z]", w) or re.search(r"[A-Z]{2,}[a-z]", w):
            out.add(w.lower())
    for span in _SPAN.findall(ask):
        out.update(w.lower() for w in _IDENT.findall(span))
    for dotted in re.findall(r"\b[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)+", ask):
        out.update(w.lower() for w in _IDENT.findall(dotted))
    return {t for t in out if t not in STOP and len(t) > 3}


def limits(ask: str) -> tuple[set[str], set[str]]:
    """(forbidden, allowed) files and folders, from clauses like "don't touch X" and "only edit Y"."""
    no, only = set(), set()
    for clause in _CLAUSE.split(ask):
        for rx, bag in ((_NEG, no), (_ONLY, only)):
            m = rx.search(clause)
            if m:
                tail = clause[m.end():]
                bag.update(norm(x) for x in _FILE.findall(tail) + _DIR.findall(tail))
    return no, only - no


def lifted(ask: str) -> set[str]:
    """Files the user asked to edit after setting a limit: "only touch a.py", then "now update b.py".

    The newest instruction wins, so a limit set after that takes the file back.
    """
    out, limited = set(), False
    for clause in _CLAUSE.split(ask):
        no, only = limits(clause)
        if no or only:
            limited = True
            out = set() if only else {f for f in out if not any(_covers(r, f) for r in no)}
        elif limited and (m := _ASKS.match(clause)) and not _NEG.search(clause):
            tail = _ASIDE.split(clause[m.end():])[0]
            out.update(norm(x) for x in _FILE.findall(tail) + _DIR.findall(tail))
    return out


def _covers(rule: str, path: str) -> bool:
    if rule.endswith("/"):
        return path.startswith(rule) or f"/{rule}" in f"/{path}"
    return path == rule or path.endswith("/" + rule)


def _module(path: str) -> str:
    parts = re.sub(r"\.\w+$", "", path).split("/")
    return parts[-2] if parts[-1] in ("__init__", "index", "mod") and len(parts) > 1 else parts[-1]


def _has(text: str, words) -> bool:
    low = text.lower()
    return any(re.search(rf"(?<![a-z0-9_]){re.escape(w)}(?![a-z0-9_])", low) for w in words if w in low)


def check_drift(ask: str, events: list[Event]) -> list[dict]:
    """Findings in order, at most one per file and signal."""
    # the package's own name is in every file, so it links nothing
    tops = {norm(e.path).split("/")[0].lower() for e in events if "/" in e.path}
    want = terms(ask) - tops
    no, only = limits(ask)
    free = lifted(ask)
    linked: set[str] = set()
    linked_text: list[str] = []
    seen: dict[str, str] = {}
    created: set[str] = set()
    named = {norm(f) for f in _FILE.findall(ask)}
    found, done = [], set()

    def is_linked(p: str) -> bool:
        if p in linked:
            return True
        mod = _module(p).lower()
        ok = (any(_covers(n, p) for n in named)
              or (len(mod) > 3 and mod not in STOP and re.search(rf"(?<![a-z0-9_]){re.escape(mod)}(?![a-z0-9_])", ask.lower()))
              or _has(seen.get(p, ""), want)
              or (len(mod) > 2 and any(_has(t, [mod]) for t in linked_text)))
        if ok:
            linked.add(p)
            linked_text.append(seen.get(p, ""))
        return bool(ok)

    for i, e in enumerate(events):
        p = norm(e.path)
        if e.kind in ("view", "search", "run", "other"):
            # a command's output belongs to every file it names: "grep -n foo a.py", "sed -n 1,9p b.py"
            for q in {p} | {norm(f) for f in _FILE.findall(e.query)} if e.kind != "run" else {p}:
                if q:
                    seen[q] = seen.get(q, "") + "\n" + e.output
                    is_linked(q)
            hit = _has(e.query, want)
            files = {norm(f) for f in _FILE.findall(e.output)}
            if e.kind in ("search", "other") and hit:
                linked.update(files)
            elif "Traceback" in e.output and any(f in linked or any(f.endswith("/" + x) for x in linked) for f in files):
                linked.update(files)
            for line in e.output.splitlines() if e.kind == "search" else ():
                m = re.match(r"([^\s:]+\.\w+):", line)
                if m and _has(line, want):
                    linked.add(norm(m.group(1)))
        elif e.kind == "create":
            created.add(p)
        elif e.kind == "edit" and p and p not in created:
            allowed = any(_covers(r, p) for r in free)
            bad = None if allowed else next((r for r in no if _covers(r, p)), None)
            if bad or (only and not allowed and not any(_covers(r, p) for r in only)):
                if (p, "limit") not in done:
                    done.add((p, "limit"))
                    found.append({"step": i, "signal": "broken_limit", "file": p,
                                  "why": f"the request says not to change {bad}" if bad else
                                         "the request limits changes to " + ", ".join(sorted(only))})
            elif len(want) >= MIN_TERMS and (p, "link") not in done:
                if not (is_linked(p) or any(x.endswith("/" + p) or p.endswith("/" + x) for x in linked)):
                    done.add((p, "link"))
                    found.append({"step": i, "signal": "unlinked_edit", "file": p,
                                  "why": "nothing the agent read or searched connects this file to the request"})
    return found


def message(f: dict, ask: str) -> str:
    """What the agent sees: the file, the reason, and the user's own words."""
    said = " ".join(ask.split())
    said = said if len(said) <= 200 else said[:197].rsplit(" ", 1)[0] + "..."
    todo = ("Undo that change unless the user has since asked for it." if f["signal"] == "broken_limit" else
            "If the request needs this change, carry on. If not, undo it and go back to the request.")
    return f"goal check: you edited {f['file']}, but {f['why']}.\nthe request: \"{said}\"\nnext: {todo}"


# ---- Claude Code sessions ----

def _text(content) -> str:
    if isinstance(content, str):
        return content
    return "\n".join(b.get("text", "") for b in content or [] if isinstance(b, dict) and b.get("type") == "text")


def _bash(cmd: str, out: str, cwd=None) -> Event:
    from .adapters.claude_code import bash_action
    if cwd:
        cmd = cmd.replace(cwd.replace("\\", "/").rstrip("/") + "/", "")
    kind = {"view": "view", "search": "search"}.get(bash_action(cmd), "run")
    last = re.split(r"&&|;", cmd.strip().split("\n", 1)[0])[-1]
    m = re.search(r"\bsed\s+(?:-\w+\s+)*-i\b.*?\s(\S+\.\w+)\s*$", cmd.strip())
    if m:
        return Event("edit", norm(m.group(1), cwd), cmd, out)
    f = _FILE.findall(last) if kind == "view" else []
    return Event(kind, norm(f[-1], cwd) if f else "", cmd, out)


def read_session(lines) -> tuple[str, list[Event]]:
    """Claude Code JSONL -> (everything the user asked for, events). Later messages widen the request."""
    asks, evs, pend, cwd, known = [], [], {}, None, set()
    for line in lines:
        ev = json.loads(line) if isinstance(line, str) else line
        if ev.get("isSidechain") or ev.get("parent_tool_use_id") or ev.get("isMeta"):
            continue
        if ev.get("type", "user") not in ("user", "assistant"):       # api-request-blob repeats earlier calls
            continue
        cwd = cwd or ev.get("cwd")
        content = (ev.get("message") or {}).get("content")
        if ev.get("type") == "user":
            t = re.sub(r"<(system-reminder|command-\w+|local-command-\w+)>.*?</\1>", "", _text(content), flags=re.S).strip()
            if t:
                asks.append(t)
        for b in content if isinstance(content, list) else ():
            if not isinstance(b, dict):
                continue
            if b.get("type") == "tool_use":
                n, inp = b.get("name", ""), b.get("input") or {}
                p = norm(str(inp.get("file_path") or inp.get("notebook_path") or ""), cwd)
                if n == "Bash":
                    e = _bash(str(inp.get("command", "")), "", cwd)
                elif n in ("Read", "NotebookRead"):
                    e = Event("view", p)
                elif n in ("Grep", "Glob", "LS"):
                    e = Event("search", "", str(inp.get("pattern") or inp.get("path") or ""))
                elif n in ("Edit", "MultiEdit", "NotebookEdit"):
                    e = Event("edit", p)
                elif n == "Write":
                    e = Event("edit" if p in known else "create", p)
                else:
                    continue
                known.add(e.path)
                pend[b.get("id")] = e
                evs.append(e)
            elif b.get("type") == "tool_result" and b.get("tool_use_id") in pend:
                c = b.get("content")
                pend[b["tool_use_id"]].output = _text(c)
                if cwd:
                    pend[b["tool_use_id"]].output = pend[b["tool_use_id"]].output.replace(cwd.rstrip("/") + "/", "")
    return "\n".join(asks), evs
