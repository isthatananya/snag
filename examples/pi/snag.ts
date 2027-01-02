// Snag for Pi: warns the agent, in the middle of a run, when a proven rule fires.
//
//   pi install git:github.com/isthatananya/snag
//
// After each turn this runs the same check as the Claude Code and Codex hooks (checkagent/hook.py). It is silent
// unless the run repeats an error or keeps failing the same edit. Then it adds at most 4 lines to the agent's
// context before the next model request, and shows them to you. `python -m checkagent log` lists past warnings.
//
// The check is Python. The first session makes ~/.snag/venv in the background, and checks start when it is ready.
// For development, SNAG_PYTHON names another Python and SNAG_HOME another checkout.
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { execFile } from "node:child_process";
import { mkdirSync, rmdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const exec = promisify(execFile);
const ROOT = process.env.SNAG_HOME ?? resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SNAG = join(homedir(), ".snag");
const VENV = join(SNAG, "venv");
const LOCK = join(SNAG, "venv.lock");
const PYTHON = process.env.SNAG_PYTHON ?? join(VENV, ...(process.platform === "win32" ? ["Scripts", "python.exe"] : ["bin", "python"]));
const INSTALL_MS = 10 * 60_000;

const ENV = { ...process.env, SNAG_LIGHTS: join(SNAG, "lights-pi.json") }; // its own: two checkouts sharing one keep rebuilding it

/** Can PYTHON run the check? This also builds the table of lights, so the first check is as fast as the rest. */
async function works(): Promise<boolean> {
  try {
    await exec(PYTHON, ["-c", "from checkagent.lights import load; load()"], { timeout: 60_000, env: { ...ENV, PYTHONPATH: ROOT } });
    return true;
  } catch {
    return false;
  }
}

/** False when another Pi session is installing right now. */
function lock(): boolean {
  mkdirSync(SNAG, { recursive: true });
  try {
    mkdirSync(LOCK);
    return true;
  } catch {
    try {
      if (Date.now() - statSync(LOCK).mtimeMs < INSTALL_MS) return false;
      rmdirSync(LOCK); // left behind by a session that was killed
      mkdirSync(LOCK);
      return true;
    } catch {
      return false;
    }
  }
}

/** Make the venv: with uv if it is there (it needs no ensurepip), else with Python itself. */
async function install(): Promise<void> {
  const packages = ["install", "-q", "-r", join(ROOT, "requirements.txt")];
  const timeout = INSTALL_MS / 2;
  try {
    await exec("uv", ["venv", "-q", "--clear", "--python", ">=3.11", VENV], { timeout });
    await exec("uv", ["pip", ...packages, "--python", PYTHON], { timeout });
  } catch {
    await exec(process.platform === "win32" ? "python" : "python3", ["-m", "venv", "--clear", VENV], { timeout });
    await exec(PYTHON, ["-m", "pip", ...packages], { timeout });
  }
}

/** "ready", "busy" (another session is installing), or what went wrong. */
async function prepare(): Promise<string> {
  if (await works()) return "ready";
  if (process.env.SNAG_PYTHON) return `${PYTHON} can't run the check (is relate-db installed?)`;
  if (!lock()) return "busy";
  try {
    await install();
    return (await works()) ? "ready" : "the new venv can't run the check";
  } catch (e: any) {
    return String(e?.stderr || e?.message || e).trim().split("\n").pop() ?? "unknown error";
  } finally {
    try { rmdirSync(LOCK); } catch {}
  }
}

export default function (pi: ExtensionAPI) {
  let state = "starting";

  const start = (ctx: any) => {
    state = "starting";
    void prepare().then((s) => {
      state = s;
      if (s !== "ready" && s !== "busy") ctx.ui.notify(`Snag is off: could not set up Python in ${VENV}: ${s}`, "warning");
    }).catch(() => {});
  };

  pi.on("session_start", async (_event, ctx) => start(ctx));

  // turn_end runs once the tool results are in the session file, and before the next model request
  pi.on("turn_end", async (event, ctx) => {
    const file = ctx.sessionManager.getSessionFile();
    const calls = event.toolResults?.length ?? 0;
    if (!file || !calls) return;
    if (state === "busy") start(ctx);
    if (state !== "ready") return;
    try {
      const run = exec(PYTHON, ["-S", join(ROOT, "checkagent", "hook_start.py"), "pi"], {
        timeout: 25_000,
        env: ENV,
      });
      run.child.stdin?.on("error", () => {});
      run.child.stdin?.end(JSON.stringify({ session_id: `pi-${file}`, transcript_path: file, cwd: ctx.cwd, new_steps: calls }));
      const { stdout } = await run;
      if (!stdout.trim()) return;
      const content = JSON.parse(stdout).hookSpecificOutput.additionalContext;
      ctx.ui.notify(content, "warning");
      return { entries: [...(event.entries ?? []), { type: "custom_message", customType: "snag", content, display: true }] };
    } catch {
      // a check must never break the agent's session
    }
  });
}
