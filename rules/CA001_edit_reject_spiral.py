"""Edits keep getting rejected or erroring, back to back."""
from checkagent.rules import name_files

ID = "CA001"
NAME = "edit-reject spiral"
SUMMARY = "2 or more consecutive edits that were rejected or errored"
FIX_HINT = "Stop editing. Re-read the exact lines you are changing (with line numbers), then make one small edit."
NEEDS_ERROR = True          # fires only on a step that errored, so the hook can skip it after a clean one
SPEAK_AT = (2, 3, 5, 8)      # rejections at which to speak; in between the rule still fires, silently


def detect(steps):
    hits, run = [], 0
    for i, s in enumerate(steps):
        if s.action in ("edit", "edit_test") and s.error:
            run += 1
            if run >= 2:
                hits.append(i)
        else:
            run = 0
    return hits


def describe(steps):
    """Name the files and the last reason. When a file is unknown, the general hint is better."""
    run = []
    for s in reversed(steps):
        if s.action not in ("edit", "edit_test") or not s.error:
            break
        run.append(s)
    out = {"count": len(run), "due": len(run) in SPEAK_AT, "key": "", "say": None}
    files = name_files(run[::-1])
    if files:
        why = f": {steps[-1].error_line}" if getattr(steps[-1], "error_line", None) else ""
        move = ("that command isn't installed here, so trying it again won't help. use your own edit tool, or write the file another way"
                if "command not found" in why else "re-read the exact lines you are changing, then make one small edit")
        out.update(key=files, say=[f"{len(run)} failed edits in a row on {files}{why}", f"next: {move}"])
    return out
