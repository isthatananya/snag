"""The Pi extension, run under node with a stand-in for Pi: does the agent get the warning, once, and does a
machine with no Python environment end up with one?"""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
NODE = shutil.which("node")
pytestmark = pytest.mark.skipif(not NODE or os.name == "nt", reason="needs node, and a POSIX shell for the stand-in uv")

DRIVER = """
const [ext, turns] = process.argv.slice(1);
const mod = await import(ext);
const on = {}, notes = [], out = [];
mod.default({ on: (name, f) => { on[name] = f; } });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// The setup runs in the background as a chain of child processes: it is over when none has run for a while.
async function settled() {
  const end = Date.now() + 90_000;
  for (let idle = 0; idle < 10; await sleep(20)) {
    if (Date.now() > end) throw new Error("the setup did not finish");
    idle = process.getActiveResourcesInfo().includes("ProcessWrap") ? 0 : idle + 1;
  }
}
for (const t of JSON.parse(turns)) {
  const ctx = { cwd: "/p", sessionManager: { getSessionFile: () => t.file }, ui: { notify: (m) => notes.push(m) } };
  if (t.start) { await on.session_start({}, ctx); await settled(); continue; }
  const r = await on.turn_end({ toolResults: Array(t.calls).fill({}), entries: [{ type: "custom", customType: "other" }] }, ctx);
  out.push(r ? r.entries : null);
}
console.log(JSON.stringify({ out, notes }));
"""


def session(path, *calls):
    """(tool, args, output, is_error) calls -> a Pi session file."""
    rows, parent = [{"type": "session", "version": 3, "id": "s", "cwd": "/p"}], None
    for i, (name, args, text, err) in enumerate(calls):
        rows.append({"type": "message", "id": f"a{i}", "parentId": parent, "message": {"role": "assistant", "content": [
            {"type": "toolCall", "id": f"c{i}", "name": name, "arguments": args}]}})
        rows.append({"type": "message", "id": f"r{i}", "parentId": f"a{i}", "message": {
            "role": "toolResult", "toolCallId": f"c{i}", "toolName": name, "content": [{"type": "text", "text": text}], "isError": err}})
        parent = f"r{i}"
    path.write_text("\n".join(map(json.dumps, rows)) + "\n", encoding="utf-8")
    return str(path)


BAD = ("edit", {"path": "/p/a.py", "edits": []}, "Could not find the exact text in a.py", True)
READ = ("read", {"path": "/p/a.py"}, "x = 1", False)


def drive(tmp_path, turns, **env):
    home = tmp_path / "home"
    home.mkdir(exist_ok=True)
    (tmp_path / "tmp").mkdir(exist_ok=True)
    base = {k: v for k, v in os.environ.items() if not k.startswith(("SNAG_", "CHECKAGENT_"))}
    r = subprocess.run([NODE, "--experimental-strip-types", "--no-warnings", "--input-type=module", "-e", DRIVER,
                        (ROOT / "examples" / "pi" / "snag.ts").as_uri(), json.dumps(turns)], capture_output=True, text=True, timeout=120,
                       env={**base, "HOME": str(home), "TMPDIR": str(tmp_path / "tmp"), **env})
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout)


START = {"start": True}


def test_the_agent_gets_the_warning_once(tmp_path):
    one, two = session(tmp_path / "s.jsonl", BAD), tmp_path / "s2.jsonl"
    session(two, BAD, BAD)
    r = drive(tmp_path, [START, {"file": one, "calls": 1}, {"file": str(two), "calls": 1}, {"file": str(two), "calls": 1}],
              SNAG_PYTHON=sys.executable)
    quiet, warned, again = r["out"]
    assert quiet is None and again is None
    assert warned[0] == {"type": "custom", "customType": "other"}          # other extensions' entries are kept
    assert warned[1]["type"] == "custom_message" and "2 failed edits in a row on a.py" in warned[1]["content"]
    assert r["notes"] == [warned[1]["content"]]
    log = [json.loads(x) for x in (tmp_path / "home" / ".snag" / "warnings.jsonl").read_text().splitlines()]
    assert len(log) == 1 and log[0]["agent"] == "pi"                       # `checkagent log` shows it


def test_a_warning_earlier_in_the_same_turn_is_not_lost(tmp_path):
    f = session(tmp_path / "s.jsonl", BAD, BAD, READ)
    r = drive(tmp_path, [START, {"file": f, "calls": 3}], SNAG_PYTHON=sys.executable)
    assert "2 failed edits in a row" in r["out"][0][1]["content"]


def fake_uv(tmp_path, body):
    d = tmp_path / "bin"
    d.mkdir()
    (d / "uv").write_text("#!/bin/sh\n" + body)
    (d / "python3").write_text("#!/bin/sh\necho 'no venv here' >&2; exit 1\n")
    for f in d.iterdir():
        f.chmod(0o755)
    return f"{d}{os.pathsep}/usr/bin{os.pathsep}/bin"


def test_a_machine_without_the_environment_gets_one(tmp_path):
    """`uv venv` makes ~/.snag/venv; the stand-in only works once the packages are "installed" too."""
    py = '"$HOME/.snag/venv/bin/python"'
    path = fake_uv(tmp_path, f"""echo "$@" >> "$HOME/uv.log"
if [ "$1" = venv ]; then mkdir -p "$HOME/.snag/venv/bin"; printf '#!/bin/sh\\nexit 1\\n' > {py}
else printf '#!/bin/sh\\nexec "{sys.executable}" "$@"\\n' > {py}; fi
chmod +x {py}
""")
    f = session(tmp_path / "s.jsonl", BAD, BAD)
    r = drive(tmp_path, [START, {"file": f, "calls": 1}], PATH=path)
    calls = (tmp_path / "home" / "uv.log").read_text().splitlines()
    assert [c.split()[0] for c in calls] == ["venv", "pip"] and "requirements.txt" in calls[1]
    assert "2 failed edits in a row" in r["out"][0][1]["content"]
    assert not (tmp_path / "home" / ".snag" / "venv.lock").exists()


def test_a_failed_install_says_so(tmp_path):
    f = session(tmp_path / "s.jsonl", BAD, BAD)
    r = drive(tmp_path, [START, {"file": f, "calls": 1}], PATH=fake_uv(tmp_path, "exit 1\n"))
    assert r["out"] == [None]
    assert len(r["notes"]) == 1 and "Snag is off" in r["notes"][0] and "no venv here" in r["notes"][0]
