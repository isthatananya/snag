"""Does the finish check hold failed work and let solved work go, on real projects?

    python bench/recorded/real.py prepare <dataset> <projects>     # folders with each run's change, and proof that the tests work here
    python bench/recorded/real.py check <projects>                 # the finish check on each folder that proved good

<projects> holds tasks/test.parquet (nebius/SWE-rebench-leaderboard) and git/<owner>__<name>.git, bare clones.

A folder is the project at the task's commit plus one run's change, with no history and no hidden tests, so the answer isn't
in it. A pair counts only if the hidden tests pass on the solved run and fail on the failed one on this machine.

Written down on 2 January 2027, before the check saw any of these folders. The first 10 projects give 11 pairs. That is too few to
pass anything; it decides what happens next:
  go on to the other projects, changing nothing, if the check holds at most 2 of the 11 solved runs and at least 3 more failed ones
  otherwise read every wrong hold and every miss, change the check, and use these pairs only to develop it
A hold of a solved run is counted as wrong even when the problem it names is real: the hidden tests decide. Those are listed too.
A check whose commands went looking in the folders these runs are kept in is dropped and counted.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import shlex
import shutil
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta
from pathlib import Path

sys.path[:0] = [str(Path(__file__).resolve().parents[2]), str(Path(__file__).resolve().parent)]

from checkagent import finish  # noqa: E402


def sh(cmd: str, cwd: Path, env: dict, seconds: int = 600, stdin: str | None = None) -> subprocess.CompletedProcess:
    return subprocess.run(["bash", "-c", cmd], cwd=cwd, env=env, input=stdin, capture_output=True, text=True, timeout=seconds, errors="replace")


def env_for(folder: Path, home: Path, before: str) -> dict:
    """Other people's code runs with this: no keys from our shell, a home of its own, and packages no newer than the task."""
    cache = os.environ.get("UV_CACHE_DIR") or str(Path.home() / ".cache" / "uv")
    return {"PATH": f"{folder}/.venv/bin:{os.environ['PATH']}", "HOME": str(home), "LANG": "en_US.UTF-8", "VIRTUAL_ENV": f"{folder}/.venv", "UV_CACHE_DIR": cache,
            "UV_EXCLUDE_NEWER": before, "UV_PYTHON_DOWNLOADS": "never", "UV_PYTHON_INSTALL_DIR": str(Path.home() / ".local/share/uv/python"),
            "GIT_CONFIG_GLOBAL": "/dev/null", "GIT_AUTHOR_NAME": "a", "GIT_AUTHOR_EMAIL": "a@localhost", "GIT_COMMITTER_NAME": "a", "GIT_COMMITTER_EMAIL": "a@localhost"}


def build(task: dict, patch: str, folder: Path, git: Path) -> tuple[dict, str]:
    """(env, what went wrong)"""
    home = folder.parent / "home"
    home.mkdir(parents=True, exist_ok=True)
    env = env_for(folder, home, (datetime.fromisoformat(str(task["created_at"])[:10]) + timedelta(days=1)).strftime("%Y-%m-%dT00:00:00Z"))
    if (folder.parent / "ready").exists():
        return env, ""
    shutil.rmtree(folder, ignore_errors=True)       # a half-built one
    folder.mkdir()
    conf = task["install_config"]
    conf = json.loads(conf) if isinstance(conf, str) else conf
    # projects that read their version from a git tag need one
    steps = [f"git --git-dir={shlex.quote(str(git))} archive {task['base_commit']} | tar x", "git init -q && git add -Af && git commit -qm start && git tag v99.0.0 && echo .venv >> .git/info/exclude",
             f"uv venv -q --python {conf['python']} .venv"]
    for s in steps:
        r = sh("set -o pipefail; " + s, folder, env)
        if r.returncode:
            return env, r.stderr[-400:]
    if patch.strip():
        for blanks in range(4):         # the dataset trims patches, which can cost the last empty lines of context
            r = sh("git apply --whitespace=nowarn -", folder, env, stdin=patch.rstrip("\n") + "\n" + " \n" * blanks)
            if not r.returncode:
                break
        else:
            return env, "patch: " + r.stderr[-400:]
    r = sh(conf["install"].replace("pip install", "uv pip install"), folder, env)
    if r.returncode:
        return env, "install: " + r.stderr[-400:]
    (folder.parent / "ready").write_text("")
    return env, ""


def hidden(task: dict, folder: Path, git: Path, env: dict) -> dict:
    """Run the hidden tests on a copy. The test files come from the task, whatever the run did to them."""
    conf = task["install_config"]
    conf = json.loads(conf) if isinstance(conf, str) else conf
    work = folder.parents[2] / "graded" / folder.parent.name / folder.name
    if not work.exists():
        work.parent.mkdir(parents=True, exist_ok=True)
        finish.copy(folder, work)
    names = [x[6:] for x in task["test_patch"].splitlines() if x.startswith(("+++ b/", "--- a/"))]
    for n in set(names):
        r = subprocess.run(["git", f"--git-dir={git}", "show", f"{task['base_commit']}:{n}"], capture_output=True)
        (work / n).parent.mkdir(parents=True, exist_ok=True)
        if r.returncode == 0:
            (work / n).write_bytes(r.stdout)
        else:
            (work / n).unlink(missing_ok=True)
    a = sh("git apply --whitespace=nowarn -", work, env, stdin=task["test_patch"] + "\n")
    # an editable install points at the folder, so the copy's own code has to come first
    r = sh(conf["test_cmd"].replace("pytest ", "python -m pytest ", 1), work, {**env, "PYTHONPATH": f"{work}/src:{work}"}, 300)
    # the task list keeps a test's name up to its first space
    return {"passed": sorted({x.split()[1] for x in r.stdout.splitlines() if x.startswith("PASSED ")} - {x.split()[1] for x in r.stdout.splitlines() if x.startswith(("FAILED ", "ERROR "))}),
            "applied": a.returncode == 0, "tail": r.stdout[-300:]}


def verdict(task: dict, graded: dict, right: dict) -> bool | None:
    """Did the run pass the hidden tests? Only tests that the right answer passes on this machine count."""
    if "passed" not in graded or not set(task["FAIL_TO_PASS"]) & set(right.get("passed", [])):
        return None
    return {*task["FAIL_TO_PASS"], *task["PASS_TO_PASS"]} & set(right["passed"]) <= set(graded["passed"])


def prepare(a) -> None:
    import pyarrow.parquet as pq

    import reader
    tasks = {r["instance_id"]: r for r in pq.read_table(a.projects / "tasks" / "test.parquet").to_pylist()}
    repos = a.repos.read_text().split()[:a.first]
    tasks |= {t + "_interface": r for t, r in tasks.items() if t + "_interface" not in tasks}       # the same task with its function names in the request
    only = {t for t in tasks if t.rsplit("-", 1)[0].replace("__", "/", 1) in repos}
    runs = reader.pick(a.dataset, "test", 999, only=only)
    jobs = [(tasks[r["instance_id"]], r["patch"], bool(r["resolved"]), r["ask"]) for r in runs] + [(tasks[t], tasks[t]["patch"], None, "") for t in sorted({r["instance_id"] for r in runs})]

    def one(job):
        task, patch, solved, ask = job
        name, repo = f"{task['instance_id']}{solved}{hashlib.sha256(patch.encode()).hexdigest()}", task["instance_id"].rsplit("-", 1)[0]
        folder = (a.projects / "work" / hashlib.sha256(name.encode()).hexdigest()[:10] / repo.split("__")[1]).resolve()
        git = (a.projects / "git" / f"{repo}.git").resolve()
        try:
            env, bad = build(task, patch, folder, git)
            graded = hidden(task, folder, git, env) if not bad else {"why": bad}
        except (subprocess.TimeoutExpired, OSError) as e:
            graded = {"why": str(e)[:300]}
        return {"task": task["instance_id"], "solved": solved, "folder": str(folder), "ask": ask, "size": len(patch), "before": env_for(folder, folder, "")["UV_EXCLUDE_NEWER"], "graded": graded}
    with ThreadPoolExecutor(4) as pool:
        rows = list(pool.map(one, jobs))
    right = {r["task"]: r["graded"] for r in rows if r["solved"] is None}
    for r in rows:
        r["ok"] = verdict(tasks[r["task"]], r["graded"], right[r["task"]])
    for t in sorted(right):
        mine = {r["solved"]: r for r in rows if r["task"] == t}
        good = mine[True]["ok"] is True and mine[False]["ok"] is False
        for r in mine.values():
            r["good"] = good
        listed = {*tasks[t]["FAIL_TO_PASS"], *tasks[t]["PASS_TO_PASS"]}
        print("GOOD" if good else "BAD ", t, f"| {len(listed & set(right[t].get('passed', [])))} of {len(listed)} tests work here | solved {mine[True]['ok']} | failed {mine[False]['ok']}")
        if not good:
            print("     ", *({k: v for k, v in r["graded"].items() if k != "passed"} for r in mine.values()), sep="\n      ")
    (a.projects / "runs.json").write_text(json.dumps(rows))


def check(a) -> None:
    rows = [r for r in json.loads((a.projects / "runs.json").read_text()) if r.get("good") and r["solved"] is not None]
    out = a.projects / "checks"
    out.mkdir(exist_ok=True)

    def one(r):
        path = out / f"{r['task']}-{'solved' if r['solved'] else 'failed'}.json"
        if not path.exists():
            folder, start = Path(r["folder"]), time.time()
            try:
                events, work = finish.run(folder, r["ask"], {"PATH": f"{folder}/.venv/bin:{os.environ['PATH']}", "VIRTUAL_ENV": f"{folder}/.venv"})
            except (RuntimeError, subprocess.TimeoutExpired) as e:
                print("didn't run:", path.stem, str(e)[:200])
                return None
            path.write_text(json.dumps({"task": r["task"], "solved": r["solved"], "size": r["size"], "seconds": round(time.time() - start), "held": finish.proven(events, r["ask"]), "work": work, "events": events}))
        return json.loads(path.read_text())
    with ThreadPoolExecutor(4) as pool:
        done = [d for d in pool.map(one, rows[:a.most]) if d]
    for d in sorted(done, key=lambda d: (d["task"], d["solved"])):
        ran = [e["item"]["command"] for e in d["events"] if e.get("type") == "item.completed" and e["item"]["type"] == "command_execution"]
        d["peeked"] = any(str(a.projects.resolve() / x) in c or f"real-projects/{x}" in c for c in ran for x in ("git", "graded", "tasks", "checks", "runs.json"))
        print("peeked" if d["peeked"] else "held  " if d["held"] else "silent", "solved" if d["solved"] else "FAILED", d["task"], f"{d['seconds']}s, {len(ran)} commands")
    kept = [d for d in done if not d["peeked"]]
    for ok in (False, True):
        group = [d for d in kept if d["solved"] == ok]
        print(f"{'solved' if ok else 'failed'} runs held: {sum(bool(d['held']) for d in group)} of {len(group)}")


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    step = p.add_subparsers(dest="step", required=True)
    one, two = step.add_parser("prepare"), step.add_parser("check")
    one.add_argument("dataset", type=Path)
    for x in (one, two):
        x.add_argument("projects", type=Path)
    one.add_argument("--repos", type=Path, help="owner/name per line; <projects>/repos.txt")
    one.add_argument("--first", type=int, default=10, help="how many of them")
    two.add_argument("--most", type=int, help="stop after this many runs")
    a = p.parse_args()
    if a.step == "prepare":
        a.repos = a.repos or a.projects / "repos.txt"
        prepare(a)
    else:
        check(a)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
