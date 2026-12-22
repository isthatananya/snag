"""Edits keep getting rejected or erroring, back to back."""
ID = "CA001"
NAME = "edit-reject spiral"
SUMMARY = "2 or more consecutive edits that were rejected or errored"
FIX_HINT = "Stop editing. Re-read the exact lines you are changing (with line numbers), then make one small edit."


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
    """Name the file and the reason. Without a file name the general hint is better."""
    run = []
    for s in reversed(steps):
        if s.action not in ("edit", "edit_test") or not s.error:
            break
        run.append(s)
    files = {s.target for s in run if s.target}
    if len(files) != 1:
        return None
    f = files.pop()
    why = f": {steps[-1].error_line}" if getattr(steps[-1], "error_line", None) else ""
    return {"say": [f"{len(run)} failed edits in a row on {f}{why}",
                    "next: re-read the exact lines you are changing, then make one small edit"],
            "count": len(run), "key": f}
