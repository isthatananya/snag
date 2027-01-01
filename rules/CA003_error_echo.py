"""Hitting the same error over and over."""
from checkagent.rules import name_files

ID = "CA003"
NAME = "error echo"
SUMMARY = "the same error signature 3 or more times"
FIX_HINT = "This error has come back 3 times. Change approach: read the traceback's last frame and fix that, or revert."
NEEDS_ERROR = True          # fires only on a step that errored, so the hook can skip it after a clean one
SPEAK_AT = (3, 5, 8)         # repeats at which to speak; in between the rule still fires, silently
SPAN = 5                     # speak only if three repeats fall within this many steps, reads and searches aside (results/ca003_window.json)


def streak(steps, at):
    """The newest repeats that came close together: every three in a row within SPAN steps.
    Reading and searching between two tries is part of the same try, so those steps are not counted."""
    def apart(a, b):
        return sum(1 for j in range(at[a] + 1, at[b] + 1) if steps[j].action not in ("view", "search") or j in at)
    i = len(at) - 1
    if i < 2 or apart(i - 2, i) > SPAN:
        return at[-1:]
    i -= 2
    while i > 0 and apart(i - 1, i + 1) <= SPAN:
        i -= 1
    return at[i:]


def repeats(steps):
    """For each error: (step, {what repeats: the steps it was seen at}). When fewer tests fail than ever
    before with this error, that is progress: the count starts again."""
    from checkagent.adapters.base import error_keys
    seen, fewest = {}, {}
    for i, s in enumerate(steps):
        keys = error_keys(s)
        n = getattr(s, "fails", None)
        for k in keys:
            if n and n < fewest.get(k, n + 1):
                if k in fewest:
                    seen[k] = []
                fewest[k] = n
            seen.setdefault(k, []).append(i)
        if keys:
            yield i, {k: seen[k] for k in keys}


def detect(steps):
    return [i for i, found in repeats(steps) if any(len(at) >= 3 for at in found.values())]


def warns(steps):
    """The steps of detect() at which the repeats are also close together, so that the live hook would speak."""
    return [i for i, found in repeats(steps) if any(len(streak(steps, at)) >= 3 for at in found.values())]


_SETUP = ("no module named", "command not found", "no such file or directory", "improperlyconfigured",
          "importerror", "permission denied", "could not connect", "connection refused")


def describe(steps):
    """The loop in the agent's own terms: which error, how often, and what it already tried.

    Repeats spread over a long session are usually separate problems: return False and stay silent.
    """
    last = steps[-1]
    line = getattr(last, "error_line", None)
    found = {}
    for _, found in repeats(steps):
        pass
    key, at = max(((k, streak(steps, a)) for k, a in found.items()), key=lambda x: len(x[1]), default=(None, []))
    if len(at) < 3:
        return False
    if not line and key[1]:
        line = f"{key[1]} failed"
    say = [f"same error {len(at)} times" + (f": {line}" if line else "")]
    since = steps[at[0]:]
    tries = [s for s in since if s.action in ("edit", "edit_test")]
    files = name_files(tries)
    cmds = {" ".join((s.command or s.raw).split()) for s in since if (s.command or s.raw) and s.action in ("run_repro", "run_tests", "other")}
    done = []
    if files:
        bad = sum(s.error for s in tries)
        done.append(f"{len(tries)} edit{'s' * (len(tries) > 1)} to {files}"
                    + ("" if not bad else " (all failed)" if bad == len(tries) else f" ({bad} failed)"))
    if len(cmds) > 1:
        done.append(f"{len(cmds)} different commands")
    if done:
        say.append("since the first one: " + ", ".join(done))
    if line and any(w in line.lower() for w in _SETUP):
        say.append("next: this looks like setup, not your fix. find how this repo runs its own tests or scripts")
    elif done:
        say.append("next: don't repeat those. re-read the line that fails, then try a different fix")
    else:
        say.append("next: re-read the line that fails, then change something before you run it again")
    return {"say": say, "count": len(at), "due": len(at) in SPEAK_AT, "key": "|".join(x or "" for x in key)}
