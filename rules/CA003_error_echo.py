"""Hitting the same error over and over."""
ID = "CA003"
NAME = "error echo"
SUMMARY = "the same error signature 3 or more times"
FIX_HINT = "This error has come back 3 times. Change approach: read the traceback's last frame and fix that, or revert."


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

    Returns False when the readable lines show these were different errors behind one signature (a bare
    "Traceback" line hashes the same for all of them). Then there is no loop and nothing should fire.
    """
    last = steps[-1]
    line = getattr(last, "error_line", None)
    at = [i for i, s in enumerate(steps) if s.error and s.error_sig == last.error_sig]
    if line:
        kind = line.split(":")[0]
        at = [i for i in at if (getattr(steps[i], "error_line", None) or line).split(":")[0] == kind]
        if len(at) < 3:
            return False
    say = [f"same error {len(at)} times" + (f": {line}" if line else "")]
    since = steps[at[0]:]
    tries = [s for s in since if s.action in ("edit", "edit_test")]
    files = list(dict.fromkeys(s.target for s in tries if s.target))
    cmds = {s.raw for s in since if s.raw and s.action in ("run_repro", "run_tests", "other")}
    done = []
    if tries and files:
        shown = ", ".join(files[:3]) + (f" and {len(files) - 3} more" if len(files) > 3 else "")
        bad = sum(s.error for s in tries)
        done.append(f"{len(tries)} edit{'s' * (len(tries) > 1)} to {shown}"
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
    return {"say": say, "count": len(at), "key": last.error_sig}
