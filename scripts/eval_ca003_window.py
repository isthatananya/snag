"""Does CA003 still mean trouble when the three repeats must be close together?

Live, Snag speaks only when three repeats of an error fall within SPAN steps. CA003 itself counts
repeats over the whole run, and its published numbers don't change. This runs the closer version
through the same evidence gate. SPAN was picked from 20 labelled hits in one user's Claude Code and
Codex sessions, not from this data.

    python scripts/eval_ca003_window.py     -> results/ca003_window.json
"""
import json
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from checkagent.rules import evaluate_rule, load_rules, load_runs  # noqa: E402


def main():
    ca003 = next(r for r in load_rules() if r.ID == "CA003")

    def close(steps):
        seen, hits = {}, []
        for i, s in enumerate(steps):
            if s.error and s.error_sig:
                at = seen.setdefault(s.error_sig, [])
                at.append(i)
                if len(ca003.streak(at)) >= 3:
                    hits.append(i)
        return hits

    def spread(steps):
        """What the live warning no longer says: CA003 fires, but never with three repeats close together."""
        return [] if close(steps) else ca003.detect(steps)

    runs = load_runs()
    out = {"span": ca003.SPAN}
    for name, detect in (("close", close), ("spread", spread)):
        rule = SimpleNamespace(ID="CA003", NAME=name, SUMMARY=name, FIX_HINT="", detect=detect)
        r = evaluate_rule(rule, runs)
        out[name] = {k: r[k] for k in ("status", "why", "train", "test")}
        for split in ("train", "test"):
            t = r[split]
            print(name, split, t["hit_runs"], "runs", t["hit_tasks"], "tasks; effect", t["effect"], t["ci95"],
                  "matched", t["length_matched"]["effect"], t["length_matched"]["ci95"], r["status"] if split == "test" else "")
    (ROOT / "results" / "ca003_window.json").write_text(json.dumps(out, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
