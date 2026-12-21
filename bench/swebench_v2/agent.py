"""The agent for the SWE-bench lift run: one tool-calling loop, three arms.

All arms: the same model, base system prompt, repo tools (bash, edit, create, submit), temperature, seed and turn
budget, working in the task's official SWE-bench image (repo at /testbed, the task's conda env active).

  base   nothing else.
  snag   the loop runs Snag's MCP server over stdio. At two moments it calls `check_me` itself and shows the answer:
         after a repo tool error (appended to that tool's output) and at the first submit (the submit is held back
         with Snag's answer; calling submit again finishes). The model can also call `check_me` / `explain` itself.
  nudge  the same two moments, the same held-back first submit, but a fixed generic reminder instead of Snag's answer.
         Controls for "being interrupted and told to check" without Snag's content.

A "tool error" is the same rule in every arm: bash exits non-zero or prints a Python traceback, or edit/create fails.
`wrong_turn(task_id)` is not offered: it answers only for tasks in Snag's atlas, and no SWE-bench Verified task or
repo is in it.

Turn budget: MAX_TURNS turns of the agent's own work in every arm. A "harness turn" does not count: a submit the
harness held back, and the agent's first turn after a check message (a Snag answer or a nudge, after an error or at a
held submit). Both counts are logged; MAX_TOTAL_TURNS caps all model turns. Turns calling Snag's tools count. After
each repo action the loop appends {"action", "observation"} to a SWE-agent style .traj file; `check_me` reads that
file. Snag's own calls are not written to the .traj.

The patch graded is the diff of everything the agent changed, minus files the task's test patch touches, whether or
not the agent called submit.
"""
from __future__ import annotations

import asyncio
import base64
import json
import os
import re
import shlex
import time
from pathlib import Path

# Fireworks serverless models. Prices are USD per 1M tokens (input, cached input, output) from fireworks.ai/pricing,
# read 2026-12-21. Sampling is each model's own recommendation; it is the same for both arms of a model.
MODELS = {
    "nemotron": {"id": "accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b", "price": (0.05, 0.01, 0.20),
                 "temperature": 0.6, "top_p": 0.95, "context": 262144},
    "glm": {"id": "accounts/fireworks/models/glm-5p3-flash", "price": (0.15, 0.03, 0.50),
            "temperature": 1.0, "top_p": 0.95, "context": 1048576},
}
MAX_TURNS = 60               # the agent's own turns
MAX_TOTAL_TURNS = 120        # all model turns, harness turns included (safety cap)
MAX_TOKENS = 8192            # per model turn, reasoning included
CMD_TIMEOUT = 180            # seconds per bash call
WALL_LIMIT = 30 * 60         # seconds per run; the loop stops at the first turn past it
OBS_HEAD, OBS_TAIL = 6000, 4000
SNAG_ROOT = Path(os.environ.get("SNAG_ROOT", "/root/snag"))

SYSTEM = """You are a software engineer fixing a GitHub issue in the {repo} repository, checked out at /testbed.

Tools:
- bash: run a shell command in /testbed with the project's Python environment active. Each call is a fresh shell; only file changes persist. Commands time out after {cmd_timeout} s.
- edit: replace one exact, unique occurrence of old_str with new_str in a file.
- create: write a new file (or overwrite one) with the given content.
- submit: finish. Your changes to the repository are your answer.

Make one tool call per turn. You have at most {max_turns} turns in total; when they run out, whatever you have changed is your answer.
Work like this: find the relevant code, reproduce the issue with a small script, fix the source code, check the fix, then submit.
Do not modify existing tests."""

SNAG_PROMPT = ("\n\nSnag checks your run after a tool error and when you submit. You can also call its tools "
               "(check_me, explain) yourself. {instructions}")
NUDGE_PROMPT = "\n\nAfter a tool error and when you submit, you will get a reminder to double-check your work."
NUDGE_ERROR = "Double-check your last step before continuing."
NUDGE_SUBMIT = "Double-check your fix against the issue before you finish."
HOLD = "Not finished yet.\n[{who}] {text}\nIf you still want to finish, call submit again."


def tool_error(name: str, obs: str) -> bool:
    if name == "bash":
        return "\n[exit code " in obs or "Traceback (most recent call last)" in obs
    return obs.startswith("Error")

USER = """<issue>
{issue}
</issue>

Fix this issue in /testbed."""

TOOLS = [
    {"type": "function", "function": {"name": "bash", "description": "Run a shell command in /testbed.",
     "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]}}},
    {"type": "function", "function": {"name": "edit", "description": "Replace one exact, unique occurrence of old_str with new_str in a file.",
     "parameters": {"type": "object", "properties": {"path": {"type": "string"}, "old_str": {"type": "string"},
                                                       "new_str": {"type": "string"}}, "required": ["path", "old_str", "new_str"]}}},
    {"type": "function", "function": {"name": "create", "description": "Write a file with the given content.",
     "parameters": {"type": "object", "properties": {"path": {"type": "string"}, "content": {"type": "string"}},
                    "required": ["path", "content"]}}},
    {"type": "function", "function": {"name": "submit", "description": "Finish; your changes are your answer.",
     "parameters": {"type": "object", "properties": {}}}},
]

# Snag's grammar classifies a command by its first word; "cd /testbed && python x.py" reads as `other`. In the
# history Snag reads (the .traj), leading "cd <path> &&" / "cd <path>;" are stripped. The agent's commands run unchanged.
_CD = re.compile(r"""^\s*cd\s+(?:"[^"]*"|'[^']*'|[^\s;&|]+)\s*(?:&&|;)\s*""")


def for_snag(action: str) -> str:
    prev = None
    while prev != action:
        prev, action = action, _CD.sub("", action, count=1)
    return action


ENV = "source /opt/miniconda3/bin/activate && conda activate testbed && cd /testbed && "


class Box:
    """The task's container (a Modal Sandbox). exec() returns (exit code, output)."""

    def __init__(self, sb):
        self.sb = sb

    def _put(self, path: str, data: bytes) -> None:
        """Write bytes to a file in the sandbox through stdin (no command-line size limit)."""
        p = self.sb.exec("bash", "-c", f"mkdir -p \"$(dirname {shlex.quote(path)})\" && cat > {shlex.quote(path)}")
        p.stdin.write(data)
        p.stdin.write_eof()
        p.stdin.drain()
        p.wait()

    def exec(self, cmd: str, timeout: int = CMD_TIMEOUT) -> tuple[int, str]:
        # the command goes in a script file, not an argument: model commands can exceed ARG_MAX (64 KiB)
        self._put("/tmp/_cmd.sh", cmd.encode())
        p = self.sb.exec("bash", "-c", f"{ENV}timeout {timeout} bash /tmp/_cmd.sh < /dev/null 2>&1", timeout=timeout + 30)
        out = p.stdout.read()
        p.wait()
        code = p.returncode
        if code == 124:
            out += f"\n[timed out after {timeout} s]"
        return code, out

    def write(self, path: str, content: str) -> tuple[int, str]:
        self._put(path, content.encode())
        return self.exec(f"test -f {shlex.quote(path)}", timeout=30)

    def read(self, path: str) -> str | None:
        code, out = self.exec(f"base64 -w0 {shlex.quote(path)}")
        return base64.b64decode(out).decode("utf-8", "replace") if code == 0 else None


def clip(s: str) -> str:
    if len(s) <= OBS_HEAD + OBS_TAIL:
        return s
    return s[:OBS_HEAD] + f"\n[... {len(s) - OBS_HEAD - OBS_TAIL} characters cut ...]\n" + s[-OBS_TAIL:]


def abs_path(p: str) -> str:
    return p if p.startswith("/") else f"/testbed/{p}"


def do_tool(box: Box, name: str, args: dict) -> tuple[str, str]:
    """Run a repo tool. Returns (observation, action string for the .traj)."""
    if name == "bash":
        cmd = args.get("command", "")
        code, out = box.exec(cmd)
        return clip(out) + ("" if code == 0 else f"\n[exit code {code}]"), cmd
    if name == "edit":
        path = abs_path(args.get("path", ""))
        old, new = args.get("old_str", ""), args.get("new_str", "")
        text = box.read(path)
        if text is None:
            return f"Error: {path} does not exist", f"edit {path}"
        n = text.count(old) if old else 0
        if n != 1:
            return f"Error: old_str occurs {n} times in {path}; it must occur exactly once", f"edit {path}"
        box.write(path, text.replace(old, new, 1))
        start = text[:text.index(old)].count("\n") + 1
        lines = text.replace(old, new, 1).splitlines()
        lo, hi = max(0, start - 4), min(len(lines), start + new.count("\n") + 4)
        snippet = "\n".join(f"{i + 1:6}\t{lines[i]}" for i in range(lo, hi))
        return f"[File: {path}] edited at line {start}:\n{snippet}", f"edit {path}"
    if name == "create":
        path = abs_path(args.get("path", ""))
        code, out = box.write(path, args.get("content", ""))
        return (f"[File: {path}] written" if code == 0 else f"Error: {out}"), f"create {path}"
    return f"Error: unknown tool {name}", name


class Snag:
    """Snag's MCP server over stdio (python -m checkagent mcp), as installed for any MCP client."""

    def __init__(self):
        self.session = None
        self._stack = None
        self.tools: list[dict] = []
        self.instructions = ""

    async def start(self) -> None:
        from contextlib import AsyncExitStack

        from mcp import ClientSession, StdioServerParameters
        from mcp.client.stdio import stdio_client
        self._stack = AsyncExitStack()
        params = StdioServerParameters(command="python", args=["-m", "checkagent", "mcp"], cwd=str(SNAG_ROOT),
                                       env={**os.environ, "PYTHONPATH": str(SNAG_ROOT)})
        r, w = await self._stack.enter_async_context(stdio_client(params))
        self.session = await self._stack.enter_async_context(ClientSession(r, w))
        init = await self.session.initialize()
        self.instructions = init.instructions or ""
        listed = {t.name: t for t in (await self.session.list_tools()).tools}
        # check_me: the loop passes session_path itself, so the model sees no parameters
        self.tools = [
            {"type": "function", "function": {"name": "check_me", "description": listed["check_me"].description,
                                              "parameters": {"type": "object", "properties": {}}}},
            {"type": "function", "function": {"name": "explain", "description": listed["explain"].description,
                                              "parameters": {"type": "object", "properties": {"state": {"type": "string"}},
                                                             "required": ["state"]}}},
        ]

    async def call(self, name: str, args: dict, traj: Path) -> str:
        if name == "check_me":
            args = {"session_path": str(traj)}
        else:
            args = {"state": str(args.get("state", ""))}
        try:
            res = await self.session.call_tool(name, args)
            return "\n".join(c.text for c in res.content if getattr(c, "type", "") == "text") or "(no answer)"
        except Exception as e:  # noqa: BLE001 - a tool error goes back to the model as text
            return f"Error from Snag: {e}"

    async def close(self) -> None:
        if self._stack:
            await self._stack.aclose()


def patch_of(box: Box, row: dict, base: str) -> str:
    touched = sorted({l[6:].strip() for l in row["test_patch"].splitlines() if l.startswith("+++ b/")})
    excl = " ".join(shlex.quote(f":(exclude){t}") for t in touched)
    _, out = box.exec(f"git add -A && git -c core.fileMode=false diff --cached {base} -- . {excl}", timeout=60)
    i = out.find("diff --git")             # skip any warning git printed first
    return out[i:] if i >= 0 else ""


def cost_usd(model: str, usage: dict) -> float:
    pin, pcached, pout = MODELS[model]["price"]
    fresh = usage["prompt_tokens"] - usage["cached_tokens"]
    return (fresh * pin + usage["cached_tokens"] * pcached + usage["completion_tokens"] * pout) / 1e6


def trim(messages: list[dict], keep_last: int = 12) -> int:
    """Shorten old tool outputs when the context gets near the model's limit. Same rule for both arms."""
    n = 0
    for m in messages[2:-keep_last]:
        if m["role"] == "tool" and len(m["content"]) > 200:
            m["content"] = m["content"][:200] + "\n[older output cut to fit the context]"
            n += 1
    return n


async def run(row: dict, arm: str, seed: int, model: str, box: Box, client, workdir: Path) -> dict:
    """One run. `client` is an openai.AsyncOpenAI pointed at Fireworks."""
    cfg = MODELS[model]
    t0 = time.time()
    workdir.mkdir(parents=True, exist_ok=True)
    traj = workdir / "run.traj"
    traj.write_text(json.dumps({"trajectory": []}), encoding="utf-8")
    steps: list[dict] = []
    # snapshot the starting tree so the patch is only the agent's changes
    box.exec("git config --global user.email lift@snag && git config --global user.name lift && "
             "git add -A && git commit -q --allow-empty -m 'start of run'", timeout=120)
    _, base = box.exec("git rev-parse HEAD", timeout=30)
    base = base.strip().splitlines()[-1]

    assert arm in ("base", "snag", "nudge"), arm
    snag = Snag() if arm == "snag" else None
    tools = list(TOOLS)
    system = SYSTEM.format(repo=row["repo"], cmd_timeout=CMD_TIMEOUT, max_turns=MAX_TURNS)
    if snag:
        await snag.start()
        tools += snag.tools
        system += SNAG_PROMPT.format(instructions=snag.instructions)
    elif arm == "nudge":
        system += NUDGE_PROMPT
    checks: list[dict] = []
    held = False

    async def check(kind: str) -> str:
        if snag:
            text = await snag.call("check_me", {}, traj)
            who = "Snag check_me"
        else:
            text = NUDGE_ERROR if kind == "error" else NUDGE_SUBMIT
            who = "Check"
        checks.append({"turn": turns, "kind": kind, "text": text,
                       "light": text.split()[1] if snag and text.startswith("light:") else None})
        return who, text
    messages = [{"role": "system", "content": system},
                {"role": "user", "content": USER.format(issue=row["problem_statement"].strip())}]
    usage = {"prompt_tokens": 0, "completion_tokens": 0, "cached_tokens": 0, "reasoning_tokens": 0,
             "fireworks_reported_usd": 0.0}
    turns, snag_calls, stop, api_errors, trimmed, last_prompt = 0, 0, "turn_budget", 0, 0, 0
    own_turns, harness_turns, reply_pending = 0, 0, False
    log: list[dict] = []
    try:
        while own_turns < MAX_TURNS:
            if turns >= MAX_TOTAL_TURNS:
                stop = "total_turn_cap"
                break
            if time.time() - t0 > WALL_LIMIT:
                stop = "wall_limit"
                break
            if last_prompt > 0.7 * cfg["context"]:
                trimmed += trim(messages)
            turns += 1
            is_reply, reply_pending = reply_pending, False
            n_checks = len(checks)
            t1 = time.time()
            resp = await client.chat.completions.create(
                model=cfg["id"], messages=messages, tools=tools, temperature=cfg["temperature"],
                top_p=cfg["top_p"], max_tokens=MAX_TOKENS, seed=seed)
            u = resp.usage
            last_prompt = u.prompt_tokens
            usage["prompt_tokens"] += u.prompt_tokens
            usage["completion_tokens"] += u.completion_tokens
            det = getattr(u, "prompt_tokens_details", None)
            usage["cached_tokens"] += (getattr(det, "cached_tokens", 0) or 0) if det else 0
            odet = getattr(u, "completion_tokens_details", None)
            usage["reasoning_tokens"] += (getattr(odet, "reasoning_tokens", 0) or 0) if odet else 0
            usage["fireworks_reported_usd"] += float((u.model_extra or {}).get("cost") or 0)
            msg = resp.choices[0].message
            calls = msg.tool_calls or []
            entry = {"turn": turns, "reasoning": getattr(msg, "reasoning_content", None), "content": msg.content,
                     "latency_s": round(time.time() - t1, 2), "finish": resp.choices[0].finish_reason,
                     "prompt_tokens": u.prompt_tokens, "completion_tokens": u.completion_tokens, "tools": []}
            messages.append({"role": "assistant", "content": msg.content or "",
                             **({"tool_calls": [c.model_dump() for c in calls]} if calls else {})})
            if not calls:
                messages.append({"role": "user", "content": "Call one of the tools (submit when you are done)."})
                entry["counted"] = not is_reply
                own_turns += entry["counted"]
                harness_turns += not entry["counted"]
                log.append(entry)
                continue
            done = False
            for k, c in enumerate(calls):
                name = c.function.name
                try:
                    args = json.loads(c.function.arguments or "{}")
                except json.JSONDecodeError:
                    args, obs = {}, "Error: tool arguments were not valid JSON"
                    messages.append({"role": "tool", "tool_call_id": c.id, "content": obs})
                    entry["tools"].append({"name": name, "args": c.function.arguments, "obs": obs})
                    continue
                if k > 0:
                    obs = "Not run: one tool call per turn."
                elif name == "submit":
                    if arm != "base" and not held:      # first submit is held back once, in snag and nudge
                        held = True
                        who, text = await check("submit")
                        obs = HOLD.format(who=who, text=text)
                    else:
                        obs, done = "Submitted.", True
                elif name in ("check_me", "explain") and snag:
                    snag_calls += 1
                    obs = await snag.call(name, args, traj)
                elif name in ("bash", "edit", "create"):
                    obs, action = await asyncio.to_thread(do_tool, box, name, args)
                    steps.append({"action": for_snag(action), "observation": obs, "command": action})
                    traj.write_text(json.dumps({"trajectory": steps}), encoding="utf-8")
                    if arm != "base" and tool_error(name, obs):
                        who, text = await check("error")
                        obs += f"\n\n[{who}] {text}"
                else:
                    obs = f"Error: unknown tool {name}"
                messages.append({"role": "tool", "tool_call_id": c.id, "content": obs})
                entry["tools"].append({"name": name, "args": args, "obs": obs})
            checked_now = len(checks) > n_checks
            held_now = checked_now and checks[-1]["kind"] == "submit"
            entry["counted"] = not (is_reply or held_now)
            own_turns += entry["counted"]
            harness_turns += not entry["counted"]
            reply_pending = checked_now        # the agent's next turn answers this check
            log.append(entry)
            if done:
                stop = "submit"
                break
    except Exception as e:  # noqa: BLE001 - recorded, the run still yields whatever patch exists
        stop, api_errors = f"error: {type(e).__name__}: {e}"[:300], 1
    finally:
        if snag:
            await snag.close()
    patch = await asyncio.to_thread(patch_of, box, row, base)
    return {"turns": turns, "own_turns": own_turns, "harness_turns": harness_turns, "snag_calls": snag_calls, "checks": checks, "checks_error": sum(c["kind"] == "error" for c in checks),
            "checks_submit": sum(c["kind"] == "submit" for c in checks), "stop": stop, "error": bool(api_errors), **usage,
            "fireworks_usd": round(cost_usd(model, usage), 5), "trimmed_outputs": trimmed,
            "repo_steps": len(steps), "wall_s": round(time.time() - t0, 1), "model_patch": patch,
            "system_prompt": system, "tool_names": [t["function"]["name"] for t in tools], "log": log, "traj": steps}
