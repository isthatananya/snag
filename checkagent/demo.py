"""make demo: everything from the committed .rl stores, no keys, no downloads.

1. Opens the atlas and a task store through Relate and prints their counts.
2. Prints the early-warning table (results/metrics.json) and the headline numbers.
3. Runs `checkagent check` on two partial runs.
4. Serves site/ on http://localhost:8765 and opens the browser (Ctrl+C to stop).

Usage: python -m checkagent.demo [--no-serve]
"""
from __future__ import annotations

import argparse
import functools
import http.server
import json
import webbrowser
from pathlib import Path

import relate

from .check import check, render

ROOT = Path(__file__).resolve().parent.parent


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-serve", action="store_true")
    ap.add_argument("--port", type=int, default=8765)
    a = ap.parse_args()

    with relate.connect(str(ROOT / "data" / "atlas.rl"), read_only=True) as c:
        at = c.execute("MATCH (a:Atlas) RETURN a.n_tasks AS tasks, a.n_runs AS runs, a.n_live_runs AS live").single().data()
        pats = c.execute("MATCH (p:Pattern) RETURN count(p) AS n").single().data()["n"]
    stores = sorted((ROOT / "data" / "tasks").glob("*.rl"))
    print(f"atlas.rl: {at['runs']:,} runs ({at['live']} live) over {at['tasks']} train tasks, {pats:,} patterns")
    print(f"data/tasks: {len(stores)} per-task Relate stores")

    m = json.loads((ROOT / "results" / "metrics.json").read_text(encoding="utf-8"))
    print("\nEarly warning on held-out tasks: AUROC within task [95% CI]   (pooled across tasks)")
    for k, rows in m["by_k"].items():
        print(f"  first {k} steps")
        for name, r in rows.items():
            print(f"    {name:<30} {r['auroc_within_task']:.3f} [{r['auroc_within_task_ci'][0]:.3f}, "
                  f"{r['auroc_within_task_ci'][1]:.3f}]   ({r['auroc_pooled']:.3f})")
    h = json.loads((ROOT / "results" / "headlines.json").read_text(encoding="utf-8"))
    print(f"\n{h['pct_steps_after_point_of_no_return']['value']}% of steps on held-out tasks came after the run "
          f"had already lost; median doomed run crossed at step {h['median_step_failed_runs_became_dead']['value']:.0f}.")
    lift = ROOT / "results" / "lift.json"
    if lift.exists():
        L = json.loads(lift.read_text(encoding="utf-8"))
        w, wo = L["conditions"]["with"], L["conditions"]["without"]
        print(f"Lift bench: {w['resolved']}/{w['runs']} with Snag, {wo['resolved']}/{wo['runs']} without "
              f"(ceiling; no lift measurable).")

    for acts in (["search", "view", "edit!"], ["search", "view", "create", "run_repro!", "edit", "run_repro"]):
        print("\n$ python -m checkagent check --actions \"" + " ".join(acts) + "\"")
        print(render(check(acts), color=False))

    if a.no_serve:
        return
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT / "site"))
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", a.port), handler)
    url = f"http://localhost:{a.port}/"
    print(f"\nSite: {url}   explorer: {url}explore.html   (Ctrl+C to stop)")
    webbrowser.open(url)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
