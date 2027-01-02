// Parse an agent log into steps, entirely in the browser (nothing is uploaded).
// Supports: Claude Code session .jsonl (~/.claude/projects/... or `claude -p --output-format stream-json`),
// SWE-agent .traj (trajectory of {action, observation} or history of {role, content}),
// the nebius/SWE-agent-trajectories format ({role: ai|user, text}), and pasted plain text.
// Each step -> {action, error, label}. Action types and error rules mirror checkagent/grammar.py and
// checkagent/live.py; tests/test_site_parser.py runs this file under node and compares with Python.
(function (root) {
  "use strict";
  const ACTIONS = ["search", "view", "create", "edit", "edit_test", "run_repro", "run_tests", "submit", "other"];

  // --- regexes ported from checkagent/grammar.py ---
  const BLOCK = /```[^\n`]*\n([\s\S]*?)```/g;
  const BLOCK_INLINE = /```([\s\S]*?)```/g;
  const OPEN_FILE = /\(Open file: ([^)\n]+)\)/g;
  const SEARCH = /^(find_file|search_dir|search_file|grep|egrep|rg|find|ls|tree|locate|which|pwd)(?=\s|$)/;
  const VIEW = /^(open|goto|scroll_up|scroll_down|cat|head|tail|less|more|nl)(?=\s|$)/;
  const CREATE = /^(create|touch)(?=\s|$)/;
  const EDIT = /^(edit|sed\s+-i|insert|append)\b/;
  const SUBMIT = /^submit(?=\s|$)/;
  const TEST_RUNNER = /(^|\s|\/)(pytest|py\.test|tox|nox|nosetests|trial)\b|-m\s+(pytest|unittest|nose|twisted\.trial)\b|runtests(\.py)?\b|manage\.py\s+test\b|make\s+test\b|setup\.py\s+test\b/;
  const PYTHON = /^(python3?(\.\d+)?|\.\/\S+\.(py|sh)|bash\s+\S+\.sh|sh\s+\S+\.sh)\b/;
  const PY_TARGET = /^python3?(?:\.\d+)?\s+(?:-\w+\s+)*([^\s;|&]+)/;
  const ERROR = /Traceback \(most recent call last\)|^\s*\w*(Error|Exception|Failure)\b[:(]|^E\s{2,}\S|\b\d+ (failed|errors?)\b|^FAILED\b|^FAIL:|^ERROR:|Your proposed edit has introduced new syntax error|command not found|No such file or directory|SyntaxError|AssertionError/m;
  const VIEW_SH = /^(sed\s+-n|type|Get-Content)\b/;

  const hasError = (obs) => ERROR.test(obs || "");
  const basename = (p) => String(p || "").trim().replace(/^['"]|['"]$/g, "").replace(/\\/g, "/").split("/").pop();
  function labelCommand(cmd) {
    let s = String(cmd || "").split("\n")[0].trim();
    s = s.replace(/^(?:cd\s+(?:"[^"]+"|'[^']+'|[^;&]+?)\s*&&\s*)+/i, "");
    return s.replace(/(?:[a-z]:[\\/]|\/c\/|\/tmp\/)[^\s'";|&]+/gi, (p) => basename(p));
  }
  function isTestPath(path) {
    const p = String(path || "").toLowerCase().replace(/\\/g, "/");
    const name = p.split("/").pop();
    return p.includes("/tests/") || p.includes("/test/") || p.includes("/testing/") || p.startsWith("tests/") || p.startsWith("test/")
      || name.startsWith("test_") || name.endsWith("_test.py") || name.endsWith("_tests.py") || name === "conftest.py";
  }
  function extractCommand(text) {
    let m = [...String(text || "").matchAll(BLOCK)];
    if (!m.length) m = [...String(text || "").matchAll(BLOCK_INLINE)];
    return m.length ? m[m.length - 1][1].trim() : "";
  }
  const short = (s, n = 48) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
  function errWord(action) {
    return { edit: "rejected", edit_test: "rejected", create: "failed", run_tests: "tests failed", run_repro: "errored", submit: "after an error" }[action] || "errored";
  }

  // --- SWE-agent: same Walker.classify as grammar.py ---
  function sweSteps(pairs) {
    let open = "", created = new Set();
    const steps = [];
    for (const [cmd, obs] of pairs) {
      const c = String(cmd || "").trim(), first = c.split("\n", 1)[0].trim();
      let action = "other", label = short(first) || "(no command)";
      if (!c) action = "other";
      else if (SUBMIT.test(first)) { action = "submit"; label = "Submit"; }
      else if (EDIT.test(first)) { action = open && (isTestPath(open) || created.has(basename(open))) ? "edit_test" : "edit"; label = `Edit ${basename(open) || "a file"}`; }
      else if (CREATE.test(first)) { action = "create"; const f = first.split(/\s+/)[1]; if (f) created.add(basename(f)); label = `Create ${basename(f)}`; }
      else if (TEST_RUNNER.test(first)) { action = "run_tests"; label = `Run tests: ${short(first, 36)}`; }
      else if (PYTHON.test(first)) {
        const m = first.match(PY_TARGET), target = m ? m[1] : "";
        action = target && !created.has(basename(target)) && (target.includes("tests/") || target.includes("/test/")) ? "run_tests" : "run_repro";
        label = `Run ${short(target || first, 36)}`;
      }
      else if (VIEW.test(first)) { action = "view"; const f = first.split(/\s+/)[1]; label = first.startsWith("open") || first.startsWith("cat") ? `Read ${basename(f) || basename(open)}` : `Scroll ${basename(open)}`; }
      else if (SEARCH.test(first)) {
        action = "search";
        const [cmd0, ...rest] = first.split(/\s+/), arg = short(rest.join(" ").replace(/^["']|["']$/g, ""), 36);
        label = cmd0 === "ls" || cmd0 === "tree" ? `List files${arg && !arg.startsWith("-") ? " in " + arg : ""}` : cmd0 === "find_file" ? `Find file ${arg}`
          : cmd0.startsWith("search_") ? `Search for ${arg}` : `Search: ${short(first, 40)}`;
      }
      const error = hasError(obs);
      const of = [...String(obs || "").matchAll(OPEN_FILE)];
      if (of.length) { const f = of[of.length - 1][1].trim(); open = f === "n/a" ? "" : f; }
      steps.push({ action, error, label, detail: short(c, 160) });
    }
    return steps;
  }

  // --- Claude Code: same mapping as checkagent/adapters/claude_code.py. The graphs' own rules above stay as they are ---
  const ZERO = /(?<![\d.,])0 (?:failed|errors?)\b/gi;
  const FAIL_LINE = /^\s*--- FAIL: |^INTERNALERROR> /m;
  const outputError = (txt) => hasError(String(txt || "").replace(ZERO, "")) || FAIL_LINE.test(txt || "");   // "12 passed, 0 failed" is not an error
  const DECLINED = /^\s*(?:The user doesn't want to (?:proceed with this tool use|take this action)|\[Request interrupted by user)/;
  const ENV = /^(?:env\s+)?(?:[A-Za-z_]\w*=(?:"[^"]*"|'[^']*'|[^\s"'])*\s+)+/;
  const UV = /^uv\s+run(?:\s+(?:(?:--with|--python|-p|--extra|--group|--project|--directory|--package|--env-file)\s+[^\s-]\S*|-\S+))*\s+/;
  const PY_FILE = /^[^\s-]\S*\.py(?=\s|$)/;
  const PY_EXE = /^(?:&\s*)?['"]?(?:[^\s'"]*[\\/])?(python3?(?:\.\d+)?|py)(?:\.exe)?['"]?(?=\s|$)/i;
  const FLAGS = String.raw`(?:\s+(?:(?:--prefix|--filter|--cwd|--dir|--workspace|-C|-F|-w|workspace)\s+[^\s-]\S*|-\S+))*`;
  const NPM = String.raw`(?:npm|pnpm|yarn|bun)(?:\.cmd|\.exe)?` + FLAGS;
  const TESTS = new RegExp("^(?:" + [
    NPM + String.raw`\s+(?:run\s+)?test(?::\S+)?(?=\s|$)`,
    String.raw`(?:(?:(?:npx|bunx)(?:\.cmd)?|node)` + FLAGS + String.raw`\s+|` + NPM + String.raw`\s+(?:(?:exec|run|dlx|x)` + FLAGS + String.raw`\s+)?)?(?:\S*[\\/])?(?:vitest|jest)(?:\.cmd|\.m?js)?(?=\s|$)`,
    String.raw`cargo(?:\s+[+-]\S+)*\s+test(?=\s|$)`,
    String.raw`go\s+test(?=\s|$)`,
    String.raw`(?:\S*[\\/])?mvnw?(?:\.cmd)?(?:\s+[^\s|;&]+)*?\s+test(?=\s|$)`].join("|") + ")");
  const TEST_FILE = /\.(?:test|spec)\.[^/]+$|(?:^|\/)__tests__\/|_test\.go$/;
  const isTestFile = (path) => isTestPath(path) || TEST_FILE.test(String(path || "").toLowerCase().replace(/\\/g, "/"));
  function bare(cmd) {      // "FOO=1 uv run .venv/bin/python x.py" -> "python x.py"
    let c = cmd.trim().replace(ENV, "");
    if (UV.test(c)) { c = c.replace(UV, ""); if (PY_FILE.test(c)) c = "python " + c; }
    return c.replace(PY_EXE, "python");
  }
  const MENTIONS = /^(?:xargs (?:-\S+ )*)?(?:git|e?grep|rg|cat|sed|awk|ls|find|head|tail|wc|nl|diff|which|type|command|echo|printf|cp|mv|rm|mkdir|touch|chmod|(?:python3? -m )?pip3?|uv (?:pip|add|sync)|apt(?:-get)?|conda|brew)(?=\s|$)/;
  const IN_QUOTES = /(?<!c )(?:'[^'\n]*'|"[^"\n]*")/g;
  const BACKGROUND = /^Command running in background with ID: /;
  const runsTests = (line) => line.replace(IN_QUOTES, (q) => q.replace(/[|;&]/g, " ")).split(/&&|[|;]/).map(bare)
    .some((p) => (TEST_RUNNER.test(p) || TESTS.test(p)) && !MENTIONS.test(p));
  function bashAction(cmd) {
    const first = String(cmd).trim().split("\n", 1)[0].trim();
    const last = bare(first.split(/&&|;/).pop());
    if (runsTests(first)) return "run_tests";
    if (PYTHON.test(last)) return "run_repro";
    if (VIEW.test(last) || VIEW_SH.test(last)) return "view";
    if (SEARCH.test(last)) return "search";
    return "other";
  }
  // Edits made by a command: shell_edit in checkagent/adapters/claude_code.py
  const HEREDOC = /(<<-?[ \t]*['"]?(\w+)['"]?[^\n]*)\n([\s\S]*?)(?:\n[ \t]*\2(?=\s|$)|$)/g;
  const QUOTED = /'[^']*'|"(?:\\[^\n]|[^"\\])*"/g;
  const SED_I = /(?:^|[\n;&|(])[ \t]*(?:sed|perl)(?:[ \t]+-\S+)*?[ \t]+-[A-Za-z]*i\S*([^\n;&|]*)/g;
  const TO_FILE = /(?:^|[\n;&|(])[ \t]*(?:(?:cat|echo|printf)\b[^\n;&|>]*?(?<![\d&])(>>?)|tee((?:[ \t]+-a)?))[ \t]*([^\s;&|<>]+)/g;
  const PATCHED = /(?:^|[\n;&|(])[ \t]*(?:apply_patch\b|git[ \t]+apply\b(?![^\n]*--(?:check|stat))|patch[ \t]+-)/;
  const PATCH_PATH = /^\*\*\* (Add|Update|Delete) File: (.+?)\s*$|^\+\+\+ b\/(\S+)/gm;
  const PY_RUN = /(?:^|[\s/])python3?(?:\.\d+)?(?:[ \t]+-)?[ \t]*(?:<<|-c\b)/;
  const PY_OPEN = /\bopen\(\s*[rf]?['"]([^'"\n]+)['"]\s*,\s*(?:mode=)?['"][wa]/g;
  const PY_WRITE = /\.write_(?:text|bytes)\(|\bopen\([^)\n]*,\s*(?:mode=)?['"][wa]/;
  const PY_PATH = /\bPath\(\s*[rf]?['"]([^'"\n]+)['"]/g;
  const CD = /^\s*cd[ \t]+([^\s;&|]+)/;
  const SCRATCH = /^\/(?:tmp|dev|usr|etc|var|private|root|proc)\//;
  function shellEdit(cmd, root) {
    if (!["-i", ">", "tee", "apply", "patch", "write_", "open("].some((w) => cmd.includes(w))) return null;
    const scripts = [...cmd.matchAll(HEREDOC)].map((m) => m[3]);
    const shell = cmd.replace(HEREDOC, "$1"), bareShell = shell.replace(QUOTED, "''");
    if (bareShell.split("\n").some(runsTests)) return null;
    let found = [];
    for (const m of bareShell.matchAll(SED_I)) {
      const names = m[1].split(/\s+/).filter((w) => w && w !== "''" && !w.startsWith("-"));
      found.push(...(names.length ? names : [""]).map((w) => ["edit", w]));
    }
    for (const m of shell.replace(QUOTED, (q) => /^[\w./+@$-]+$/.test(q.slice(1, -1)) ? q.slice(1, -1) : "''").matchAll(TO_FILE))
      if (!m[3].startsWith("$")) found.push([m[1] === ">>" || (m[2] || "").trim() ? "edit" : "create", m[3]]);
    if (PATCHED.test(bareShell)) {
      const files = [...cmd.matchAll(PATCH_PATH)].map((m) => [m[1] === "Add" ? "create" : "edit", m[2] || m[3]]);
      found.push(...(files.length ? files : [["edit", ""]]));
    }
    if (PY_RUN.test(shell)) for (const code of scripts.length ? scripts : [shell]) {
      if (!PY_WRITE.test(code) || code.includes("tempfile")) continue;
      const files = [...code.matchAll(PY_OPEN), ...code.matchAll(PY_PATH)].map((m) => m[1]);
      found.push(...(files.length ? files : [""]).map((f) => ["edit", f]));
    }
    const here = root ? root.replace(/\\/g, "/").replace(/\/+$/, "") + "/" : null, moved = shell.match(CD);
    const outside = (f) => {
      if (moved && f && !f.startsWith("/")) f = moved[1].replace(/\/+$/, "") + "/" + f;
      if (f.startsWith("/") && here !== null) return !f.startsWith(here);
      return SCRATCH.test(f) || f.toLowerCase().split("/")[0].includes("tmp");
    };
    found = found.filter(([, f]) => !outside(f));
    if (!found.length) return null;
    const paths = new Set(found.map(([, f]) => f)), path = paths.size === 1 ? [...paths][0] : "";
    return [path && found.every(([k]) => k === "create") ? "create" : "edit", /[$`*'"]/.test(path) ? "" : path];
  }
  function resultText(content) {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) return content.map((c) => (c && c.text) || "").join("\n");
    return "";
  }
  function claudeSteps(events, initialFiles) {
    const known = new Set(initialFiles || []);
    const created = new Set(), pending = new Map(), order = [], checkRows = [];
    let checks = 0, cwd = null;
    const edited = (name, path) => {
      const rel = path.split("/").pop();
      const isKnown = [...known].some((f) => f && (path === f || path.endsWith("/" + f)));
      let action;
      if (name === "Write" && !isKnown && !created.has(rel)) { created.add(rel); action = "create"; }
      else action = path && (isTestFile(path) || created.has(rel)) ? "edit_test" : "edit";
      known.add(path);
      return { action, label: `${action === "create" ? "Create" : "Edit"} ${rel || "a file"}` };
    };
    for (const ev of events) {
      if (ev.isSidechain || ev.parent_tool_use_id) continue;                      // a subagent's calls
      if (!["user", "assistant"].includes(ev.type || "user")) continue;           // api-request-blob repeats earlier calls
      cwd = cwd || ev.cwd;
      const msg = ev.message || {};
      const content = Array.isArray(msg.content) ? msg.content : [];
      for (const b of content) {
        if (!b || typeof b !== "object") continue;
        if (b.type === "tool_use") {
          const name = b.name || "", inp = b.input || {};
          if (name.startsWith("mcp__checkagent")) { checks++; checkRows.push({ at: order.length - 1, label: `Snag: ${name.split("__").pop().replace(/_/g, " ")}` }); continue; }
          let action = "", label = name;
          if (["Grep", "Glob", "LS"].includes(name)) { action = "search"; label = `Search: ${short(labelCommand(inp.pattern || inp.path || ""), 36)}`; }
          else if (["Read", "NotebookRead"].includes(name)) { action = "view"; label = `Read ${basename(inp.file_path || inp.notebook_path)}`; known.add(String(inp.file_path || "").replace(/\\/g, "/")); }
          else if (["Edit", "MultiEdit", "Write", "NotebookEdit"].includes(name)) {
            const path = String(inp.file_path || inp.notebook_path || "").replace(/\\/g, "/");
            ({ action, label } = edited(name, path));
          }
          else if (name === "Bash") { const cmd = String(inp.command || ""); action = bashAction(cmd); label = `Run ${short(labelCommand(cmd), 44)}`;
            const wrote = action === "run_tests" ? null : shellEdit(cmd, cwd);
            if (wrote) ({ action, label } = edited(wrote[0] === "create" ? "Write" : "Edit", wrote[1]));
          }
          if (action && !pending.has(b.id)) { pending.set(b.id, { action, label, error: false, detail: short(JSON.stringify(inp), 200) }); order.push(b.id); }
        } else if (b.type === "tool_result" && pending.has(b.tool_use_id)) {
          const s = pending.get(b.tool_use_id), txt = resultText(b.content);
          if (["run_tests", "run_repro"].includes(s.action) && BACKGROUND.test(txt)) s.action = "other";
          // a read, a search or an edit that worked is never an error, whatever the text says; neither is a call the user declined
          s.error = b.is_error ? !DECLINED.test(txt) : !["view", "search", "create", "edit", "edit_test"].includes(s.action) && outputError(txt);
          const m = txt.match(/\b(\d+) passed\b/), f = txt.match(/\b(\d+) failed\b/);
          if (s.action === "run_tests" && (m || f)) s.result = [f && `${f[1]} failed`, m && `${m[1]} passed`].filter(Boolean).join(", ");
        }
      }
    }
    const steps = order.map((id) => pending.get(id));
    steps.push({ action: "submit", error: false, label: "Session ended", detail: "" });
    return { steps, checks, checkRows };
  }

  // --- format detection ---
  function parse(text, name) {
    const t = String(text || "").trim();
    if (!t) throw new Error("The file is empty.");
    const lines = t.split(/\r?\n/).filter((l) => l.trim());
    // JSONL: Claude Code
    if (lines[0].trim().startsWith("{") && lines.slice(0, 5).every((l) => { try { JSON.parse(l); return true; } catch { return false; } })) {
      const events = lines.map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
      if (events.some((e) => e.sessionId || (e.message && Array.isArray(e.message.content)))) {
        const { steps, checks, checkRows } = claudeSteps(events);
        return { format: "Claude Code session", steps, checks, checkRows };
      }
    }
    // JSON: SWE-agent
    if (t.startsWith("{") || t.startsWith("[")) {
      let d;
      try { d = JSON.parse(t); } catch { d = null; }
      if (d) {
        const traj = Array.isArray(d) ? d : d.trajectory || d.history || d.messages;
        if (Array.isArray(traj) && traj.length) {
          if (traj[0] && ("action" in traj[0]) && ("observation" in traj[0]))
            return { format: "SWE-agent .traj", steps: sweSteps(traj.map((s) => [s.action, s.observation])), meta: d.info || {} };
          const msgs = traj.map((m) => ({ role: m.role === "assistant" ? "ai" : m.role, text: typeof m.text === "string" ? m.text : resultText(m.content) }))
            .filter((m) => m.role === "ai" || m.role === "user");
          const pairs = [];
          msgs.forEach((m, i) => { if (m.role === "ai") pairs.push([extractCommand(m.text), msgs[i + 1] && msgs[i + 1].role === "user" ? msgs[i + 1].text : ""]); });
          if (pairs.length) return { format: "SWE-agent trajectory", steps: sweSteps(pairs), meta: { instance_id: d.instance_id, resolved: d.target, run_id: d.run_id } };
        }
      }
    }
    // Plain text: one step per line, either action tokens ("view edit! run_tests") or shell commands.
    const toks = t.split(/[\s,]+/);
    if (toks.every((x) => ACTIONS.includes(x.replace(/!$/, ""))))
      return { format: "action list", steps: toks.map((x) => ({ action: x.replace(/!$/, ""), error: x.endsWith("!"), label: x.replace(/!$/, "").replace("_", " ") })) };
    const cmdLines = lines.map((l) => l.replace(/^\s*[$>#]\s*/, "")).filter((l) => l && !/^\s*(\/\/|--)/.test(l));
    if (cmdLines.length) {
      const pairs = cmdLines.map((l) => [l, /\b(error|failed|traceback|exception)\b/i.test(l) ? "Error" : ""]);
      return { format: "pasted commands", steps: sweSteps(pairs).map((s) => ({ ...s, error: s.error })) };
    }
    throw new Error("Could not read this log. Drop a Claude Code .jsonl, a SWE-agent .traj, or paste one command per line.");
  }

  const tokens = (steps) => steps.map((s) => s.action + (s.error ? "!" : ""));
  const api = { parse, tokens, claudeSteps, sweSteps, extractCommand, hasError, ACTIONS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CAParse = api;
})(typeof window !== "undefined" ? window : globalThis);
