"""The in-browser parser (site/parse.js) + grammar (site/cluster.js walk) must agree with Python.

Runs the real JS under node on
  * every Claude Code bench transcript (vs checkagent.live.tokens_from_stream), and
  * 40 SWE-agent trajectories from the dataset (vs checkagent.grammar.walk_messages),
then compares action tokens and the final state key from checkagent.check.
"""
import gzip
import json
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

from checkagent.check import check, check_all
from checkagent.grammar import walk_actions, walk_messages
from checkagent.adapters.claude_code import ClaudeCodeAdapter
from checkagent.lights import every_state
from checkagent.live import tokens_from_stream

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "bench"))
NODE = shutil.which("node")
pytestmark = pytest.mark.skipif(not NODE, reason="needs node")

JS = r"""
const fs = require('fs'); const P = require(process.argv[1]);
global.window = {}; require(process.argv[2]); const walk = window.CA.walk;
const out = {};
for (const f of JSON.parse(fs.readFileSync(0, 'utf8'))) {
  const r = P.parse(fs.readFileSync(f, 'utf8'), f); const t = P.tokens(r.steps);
  out[f] = {format: r.format, tokens: t, key: walk(t)};
}
process.stdout.write(JSON.stringify(out));
"""


def cluster_js():
    # cluster.js expects a browser; give it a stub document so only the pure functions load.
    stub = ROOT / "tests" / "fixtures" / "_cluster_node.js"
    src = (ROOT / "site" / "cluster.js").read_text(encoding="utf-8")
    stub.write_text("global.document = {createElementNS(){return {setAttribute(){}, appendChild(){}}}};\n" + src, encoding="utf-8")
    return stub


def run_js(files):
    r = subprocess.run([NODE, "-e", JS, str(ROOT / "site" / "parse.js"), str(cluster_js())], input=json.dumps([str(f) for f in files]),
                       capture_output=True, text=True, encoding="utf-8", check=True)
    return json.loads(r.stdout)


def test_claude_code_transcripts_match_python():
    import importlib.util
    spec = importlib.util.spec_from_file_location("bench_v1_tasks", ROOT / "bench" / "tasks.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)     # by path: bench/v2 also has a tasks module, and import order varies
    TASKS = mod.TASKS
    files = sorted((ROOT / "bench" / "transcripts").glob("*.jsonl"))
    assert files
    js = run_js(files)
    for f in files:
        task = next(t for t in TASKS if f"_{t}_" in f.name)
        py, _ = tokens_from_stream(f.read_text(encoding="utf-8").splitlines(), set(TASKS[task]["files"]))
        py = py + ["submit"]
        got = js[str(f)]
        assert got["format"] == "Claude Code session"
        assert got["tokens"] == py, f.name
        assert got["key"] == check(py)["state"] == walk_actions(py)[-1]
        # the Python adapter (no initial file list, like the browser) agrees with the JS parser too
        assert [s.token for s in ClaudeCodeAdapter().parse(f)] == got["tokens"], f.name


def test_the_browser_gives_every_state_the_same_light():
    runs = list(every_state().values())
    js = r"""global.window = {}; require(process.argv[1]); const fs = require('fs');
    const atlas = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
    process.stdout.write(JSON.stringify(JSON.parse(fs.readFileSync(0, 'utf8')).map((t) => window.CA.check(atlas, t).light)));"""
    r = subprocess.run([NODE, "-e", js, str(cluster_js()), str(ROOT / "site" / "data" / "atlas.json")], input=json.dumps(runs),
                       capture_output=True, text=True, encoding="utf-8", check=True)
    assert json.loads(r.stdout) == [v["light"] for v in check_all(runs)]


def test_swe_agent_trajectories_match_python(tmp_path):
    files = []
    with gzip.open(ROOT / "tests" / "fixtures" / "swe_runs.jsonl.gz", "rt", encoding="utf-8") as fh:
        rows = [json.loads(l) for l in fh]
    for i, r in enumerate(rows):
        p = tmp_path / f"{i}.traj"
        p.write_text(json.dumps({"trajectory": r["trajectory"]}), encoding="utf-8")
        files.append(p)
    js = run_js(files)
    for p, r in zip(files, rows):
        py = [s.action + ("!" if s.error else "") for s in walk_messages(r["trajectory"])]
        assert js[str(p)]["tokens"] == py, r["id"]
        if py:
            assert js[str(p)]["key"] == walk_actions(py)[-1]


def test_a_session_without_tool_calls_is_not_read_as_pasted_commands(tmp_path):
    f = tmp_path / "s.jsonl"
    rows = [{"type": r, "sessionId": "s", "message": {"role": r, "content": "hello"}} for r in ("user", "assistant")]
    f.write_text("\n".join(map(json.dumps, rows)), encoding="utf-8")
    one = tmp_path / "one.jsonl"
    one.write_text(json.dumps(rows[0]), encoding="utf-8")
    for got in run_js([f, one]).values():
        assert (got["format"], got["tokens"]) == ("Claude Code session", ["submit"])
