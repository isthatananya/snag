"""Hitting the same error over and over."""
import re

from checkagent.rules import name_files

ID = "CA003"
NAME = "error echo"
SUMMARY = "the same error signature 3 or more times"
FIX_HINT = "This error has come back 3 times. Change approach: read the traceback's last frame and fix that, or revert."
NEEDS_ERROR = True          # fires only on a step that errored, so the hook can skip it after a clean one
SPEAK_AT = (3, 5, 8)         # repeats at which to speak; in between the rule still fires, silently
SPAN = 5                     # speak only if three repeats fall within this many steps (results/ca003_window.json)
_CLEAN = re.compile(r"\b0 (?:failed|failures?|errors?)\b", re.I)
_DIRTY = re.compile(r"\b[1-9]\d* (?:failed|failures?|errors?)\b", re.I)


def streak(at):
    """The newest repeats that came close together: every three in a row within SPAN steps."""
    i = len(at) - 1
    if i < 2 or at[i] - at[i - 2] > SPAN:
        return at[-1:]
    i -= 2
    while i > 0 and at[i + 1] - at[i - 1] <= SPAN:
        i -= 1
    return at[i:]


def detect(steps):
    hits, seen = [], {}
    for i, s in enumerate(steps):
        sig = getattr(s, "error_sig", None)
        if s.error and sig:
            seen[sig] = seen.get(sig, 0) + 1
            if seen[sig] >= 3:
                hits.append(i)
    return hits


_SETUP = ("no module named", "command not found", "no such file or directory", "improperlyconfigured",
          "importerror", "permission denied", "could not connect", "connection refused")


def describe(steps):
    """The loop in the agent's own terms: which error, how often, and what it already tried.

    The signature is loose: No module named 'a' and No module named 'b' share one, and so do all bare
    "Traceback" lines. When the log has readable error lines, count only the ones that match. Fewer than
    3 means the agent is moving from error to error, not looping, so return False and stay silent.
    The same goes for repeats spread over a long session, and for output like "0 failed".
    """
    from checkagent.adapters.base import same_error
    last = steps[-1]
    line = getattr(last, "error_line", None)
    at = [i for i, s in enumerate(steps) if s.error and s.error_sig == last.error_sig]
    if any(getattr(s, "error_line", None) for s in steps):
        at = [i for i in at if line and same_error(steps[i].error_line) == same_error(line)]
        if line and _CLEAN.search(line) and not _DIRTY.search(line):
            return False
    at = streak(at)
    if len(at) < 3:
        return False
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
    return {"say": say, "count": len(at), "due": len(at) in SPEAK_AT, "key": f"{last.error_sig}:{same_error(line)}"}
