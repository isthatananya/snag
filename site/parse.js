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
  const GO_FAIL = /^\s*--- FAIL: /m;
  const outputError = (txt) => hasError(String(txt || "").replace(ZERO, "")) || GO_FAIL.test(txt || "");   // "12 passed, 0 failed" is not an error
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
  function bashAction(cmd) {
    const first = String(cmd).trim().split("\n", 1)[0].trim();
    const parts = first.split(/&&|;/).map(bare), last = parts[parts.length - 1];
    if (TEST_RUNNER.test(first) || parts.some((p) => TESTS.test(p))) return "run_tests";
    if (PYTHON.test(last)) return "run_repro";
    if (VIEW.test(last) || VIEW_SH.test(last)) return "view";
    if (SEARCH.test(last)) return "search";
    return "other";
  }

  // --- which files a shell command edits: the same code as checkagent/adapters/shell.py, where it is explained ---
  const MAYBE = /(?<![0-9&=<-])>(?!&|\s*\/dev\/null)|\bsed\b|\bperl\b|\btee\b|\bpatch\b|\bapply\b|write|open\(/;
  const TOKEN = new RegExp([
    String.raw`(?<space>(?:[ \t\r]|\\\n)+)`,
    String.raw`(?<comment>(?<![^\s;|&()])#[^\n]*)`,
    String.raw`(?<here><<-?[ \t]*(?:'[^'\n]+'|"[^"\n]+"|\\?[\w.-]+))`,
    String.raw`(?<redir>&>>?|(?<![^\s;|&()])\d+(?:>>|>\||>&|<&|>|<)|<<<|>>|>\||>&|<&|<>|>(?!\()|<(?!\())`,
    String.raw`(?<op>&&|\|\||;;|\|&|[;|&\n()])`,
    String.raw`(?<sq>\$?'(?:[^'\\]|\\[^']|(?<=\\)')*')`,
    String.raw`(?<dq>"(?:[^"\\\x60$]|\\.|\$(?!\()|\x60[^\x60]*\x60|\$\((?:[^()]|\([^()]*\))*\))*")`,
    String.raw`(?<sub>\$\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)|\x60[^\x60]*\x60|[<>]\((?:[^()]|\([^()]*\))*\))`,
    String.raw`(?<esc>\\.)`,
    String.raw`(?<text>[^\s;|&()<>'"\x60\\$]+|\$\{[^}]*\}|.)`].join("|"), "sy");
  const KINDS = ["space", "comment", "here", "redir", "op", "sq", "dq", "sub", "esc", "text"];
  const KEYWORDS = new Set(["do", "then", "else", "elif", "if", "while", "until", "!", "{", "}", "time", "sudo", "nohup", "command", "exec", "builtin"]);
  const TYPED = new Set(["cat", "echo", "printf"]);
  const ASSIGN = /^[A-Za-z_]\w*=/, VAR = /\$(?:\{(\w+)\}|(\w+))/g;
  const SYSTEM = /^\/(?:dev|proc|sys)\//, TEMP = /^(?:\/(?:private\/)?(?:var\/)?tmp\/|\/dev\/shm\/)/;
  const DATA = /\.(?:json|jsonl|csv|tsv|log|out|txt|png|jpe?g|gif|svg|pdf|bin|raw|npy|npz|pkl|parquet|db|sqlite|wav|mp[34]|zip|gz)$/i;
  const PY = /^(?:\S*\/)?(?:python[\d.]*|py)$/;
  const ARG = String.raw`((?:[^(),\[\]]|\((?:[^()]|\([^()]*\))*\)|\[[^\]]*\])+)`;
  const PY_OPEN = new RegExp(String.raw`(?<![\w.])open\(\s*` + ARG + String.raw`,\s*(?:mode\s*=\s*)?['"]([rwax]?[bt]?\+?[bt]?)['"]`, "g");
  const OBJ = String.raw`(\b[A-Za-z_]\w*|\b(?:pathlib\.)?Path\([^()]*\)|\([^()\n]*(?:\([^()]*\)[^()\n]*)*\))`;
  const PY_PATH = new RegExp(OBJ + String.raw`\.(?:write_text|write_bytes|open\(\s*['"][wax]['"])`, "g");
  const PY_READ = new RegExp(String.raw`(?<![\w.])open\(\s*` + ARG + String.raw`(?:,\s*(?:mode\s*=\s*)?['"]r[bt+]?['"]|,\s*encoding\b[^()]*)?\s*\)|`
    + OBJ + String.raw`\.(?:read_text|read_bytes|open)\(\s*(?:\)|encoding)|\breadFile(?:Sync)?\(\s*` + ARG, "g");
  const JS_WRITE = new RegExp(String.raw`\b(?:write|append)File(?:Sync)?\(\s*` + ARG, "g");
  const PY_TEXT = /[rbuf]{0,2}('{3}|"{3})[\s\S]*?\1/gi;
  const STR = /[rbuf]{0,2}(?:'([^'\n]*)'|"([^"\n]*)")/gi;
  const strings = (x) => [...x.matchAll(STR)].map((m) => m[1] || m[2] || "");
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const last = (x) => x[x.length - 1];

  function splitCommands(cmd) {
    const command = (before) => ({ words: [], redirects: [], heredoc: "", before, text: "" });
    const out = [], n = cmd.length;
    let cur = command(""), word = null, want = null, waiting = [], pos = 0;
    const endWord = () => {
      if (word !== null) { if (want) { cur.redirects.push([want, word]); want = null; } else cur.words.push(word); }
      word = null;
    };
    while (pos < n) {
      TOKEN.lastIndex = pos;
      const g = TOKEN.exec(cmd).groups, kind = KINDS.find((k) => g[k] !== undefined), t = g[kind];
      pos = TOKEN.lastIndex;
      if (["sq", "dq", "sub", "esc", "text"].includes(kind)) {
        word = (word || "") + (kind === "sq" ? t.slice(t.indexOf("'") + 1, -1) : kind === "dq" ? t.slice(1, -1).replace(/\\(["\\$`])/g, "$1")
          : kind === "esc" ? (/[\p{L}\p{N}]/u.test(t[1]) ? t : t[1]) : t);
        cur.text += t;
        continue;
      }
      endWord();
      if (kind === "redir") { want = t; cur.text += t; }
      else if (kind === "here") waiting.push([cur, t.replace(/^<<-?[ \t]*\\?/, "").replace(/^['"]+|['"]+$/g, "")]);
      else if (kind === "op") {
        if (cur.words.length || cur.redirects.length) { out.push(cur); cur = command(t); }
        else if (!"()\n".includes(t) || !cur.before) cur.before = t;
        if (t === "\n" && waiting.length) {
          for (const [owner, tag] of waiting) {
            const re = new RegExp("^\\t*" + esc(tag) + "[ \\t\\r]*$", "gm");
            re.lastIndex = pos;
            const e = re.exec(cmd);
            owner.heredoc += cmd.slice(pos, e ? e.index : n);
            pos = e ? Math.min(e.index + e[0].length + 1, n) : n;
          }
          waiting = [];
        }
      } else cur.text += " ";
    }
    endWord();
    if (cur.words.length || cur.redirects.length) out.push(cur);
    return out;
  }
  function isTemp(path, cwd) {
    const root = (cwd || "").replace(/\\/g, "/").replace(/\/+$/, "");
    return !(root && path.startsWith(root + "/")) && (TEMP.test(path) || path.includes("/scratchpad/"));
  }
  function joinPath(path, folder) {
    path = path.replace(/\\/g, "/");
    if (!folder || /^(?:[/~$`]|[A-Za-z]:)/.test(path)) return path;
    path = `${folder.replace(/\/+$/, "")}/${path}`.replace(/\/(?:\.\/)+/g, "/");
    while (/\/(?!\.\.\/)[^/]+\/\.\.\//.test(path)) path = path.replace(/\/(?!\.\.\/)[^/]+\/\.\.\//, "/");
    return path;
  }
  function inPlace(name, args) {
    const files = [];
    let inplace = false, script = false;
    for (let i = 0; i < args.length;) {
      const a = args[i++];
      if (a.startsWith("--")) {
        inplace = inplace || a.startsWith("--in-place");
        script = script || a.startsWith("--expression") || a.startsWith("--file");
      } else if (a.startsWith("-") && a.length > 1) {
        const flags = a.match(/^-([0-9A-Za-z]*)/)[1];
        if (name === "sed") {
          const k = flags.match(/^[nErsuz]*/)[0], rest = flags[k.length];
          if (rest === "i") { inplace = true; if (args[i] === "") i++; }
          else if (rest === "e" || rest === "f") { script = true; if (a === "-" + k + rest) i++; }
        } else {
          inplace = inplace || (flags.split("e")[0].includes("i") && !flags.startsWith("I"));
          if (/[eE]$/.test(flags)) { script = true; i++; }
        }
      } else if (!script) script = true;
      else files.push(a);
    }
    return inplace ? files : null;
  }
  function namesOf(expr, script, args, depth) {
    expr = expr.trim();
    let m = expr.match(/^(?:pathlib\.)?Path\(([\s\S]*)\)(?:\.(?:expanduser|resolve|absolute)\(\))*$/);
    if (m && !m[1].includes("(")) expr = m[1].trim();
    m = expr.match(/^(?:sys\.)?argv\[(\d)\]$/);
    if (m) return +m[1] ? args.slice(+m[1] - 1, +m[1]) : [];
    if (/^[A-Za-z_]\w*$/.test(expr)) {
      if (depth > 3) return [];
      let loops = [...script.matchAll(new RegExp(String.raw`\bfor\s+${expr}\s+in\s+[\[(]([^\])]*)[\])]\s*:`, "g"))].map((x) => x[1]);
      if (loops.length) return strings(last(loops));
      loops = [...script.matchAll(new RegExp(String.raw`\bfor\s+${expr}\s+in\s+([A-Za-z_]\w*)\s*:`, "g"))].map((x) => x[1]);
      const own = new RegExp(String.raw`^(?:pathlib\.)?Path\(\s*${expr}\s*\)`);
      const sets = [...script.matchAll(new RegExp(String.raw`(?:^|[;\n,]|\bas\b)[ \t]*${expr}\s*=(?!=)\s*([^\n;]+)`, "g"))].map((x) => x[1])
        .filter((x) => x.trim() !== expr && !own.test(x));
      if (sets.length || loops.length) return namesOf(last(sets.length ? sets : loops), script, args, depth + 1);
      if (new RegExp(String.raw`(?:^|[\n;])[ \t]*${expr}\s*,[^=\n]*=\s*(?:map\([\w.]+,\s*)?sys\.argv\[1:`).test(script)) return args.slice(0, 1);
      const out = [];
      for (const f of script.matchAll(new RegExp(String.raw`\bdef\s+(\w+)\(\s*${expr}\b`, "g")))
        for (const a of script.matchAll(new RegExp(String.raw`(?<!def )\b${f[1]}\(\s*((?:[^(),\[\]]|\([^()]*\))+)`, "g")))
          for (const x of namesOf(a[1], script, args, depth + 1)) if (!out.includes(x)) out.push(x);
      return out;
    }
    const parts = strings(expr);
    if (/^[\[(][^\n]*,/.test(expr)) return parts;
    const bareExpr = expr.replace(STR, ""), strip = (p) => p.replace(/^\/+|\/+$/g, "");
    const lead = expr.match(/^(?:(?:pathlib\.)?Path\(|\(|os\.path\.join\()*\s*([A-Za-z_]\w*)\s*[/,+]/);
    if (lead && parts.length) {
      const base = namesOf(lead[1], script, args, depth + 1);
      if (!bareExpr.includes("/") && !expr.includes("join(")) return base.length ? [base[0] + parts.join("")] : [];
      return base.length ? [base[0].replace(/\/+$/, "") + "/" + parts.map(strip).join("/")] : [parts.join("/")];
    }
    if (!parts.length || parts.join("").includes("{")) return [];
    return bareExpr.includes("/") || expr.includes("join(") ? [[parts[0], ...parts.slice(1).map(strip)].join("/")] : parts.slice(0, 1);
  }
  function scriptWrites(script, args, folder, cwd) {
    script = script.replace(PY_TEXT, "''");
    const exprs = [...script.matchAll(PY_OPEN)].filter((m) => /[wax+]/.test(m[2])).map((m) => m[1]);
    for (const re of [PY_PATH, JS_WRITE]) exprs.push(...[...script.matchAll(re)].map((m) => m[1]));
    const read = new Set([...script.matchAll(PY_READ)].map((m) => (m[1] || m[2] || m[3]).trim()));
    const readNames = new Set([...read].flatMap((e) => namesOf(e, script, args, 0)));
    const out = [];
    for (const e of new Set(exprs.map((x) => x.trim()))) {
      const names = namesOf(e, script, args, 0);
      for (const name of names.length ? names : [""]) {
        const path = name ? joinPath(name, folder) : "", changed = read.has(e) || readNames.has(name);
        if (changed || (name && !DATA.test(path) && !isTemp(path, cwd))) out.push([path, !changed]);
      }
    }
    return out;
  }
  function shellWrites(cmd, cwd) {
    const none = { writes: [], rest: [], chained: false, tool: "" };
    if (!cmd || !MAYBE.test(cmd)) return none;
    let folder = (cwd || "").replace(/\\/g, "/") || null, chained = false, tool = "";
    const env = new Map(), made = new Set(), writes = [], rest = [], commands = splitCommands(cmd);
    const expand = (w) => w.replace(VAR, (all, a, b) => (env.has(a || b) ? env.get(a || b) : all));
    commands.forEach((c, k) => {
      let words = [...c.words];
      while (words.length && KEYWORDS.has(words[0])) words.shift();
      if (words[0] === "for" && words[2] === "in") { env.set(words[1], words.length > 3 ? expand(words[3]) : ""); return; }
      if (words[0] === "export" || words[0] === "local") words.shift();
      if (words.length && words.every((w) => ASSIGN.test(w))) {
        for (const w of words) { const i = w.indexOf("="), v = w.slice(i + 1); env.set(w.slice(0, i), v.includes("mktemp") ? "/tmp/new" : expand(v)); }
        return;
      }
      while (words.length && ASSIGN.test(words[0])) words.shift();
      words = words.map(expand);
      const name = words.length ? last(words[0].split("/")) : "";
      let args = words.slice(1), found = [];
      if (name === "cd") { if (args.length && !args[0].startsWith("-")) folder = joinPath(args[0], folder); return; }
      if (name === "xargs" || name === "find") {
        const at = args.findIndex((w) => w === "sed" || w === "perl");
        if (at >= 0 && inPlace(args[at], args.slice(at + 1))) found = [["", false]];
      } else if (name === "sed" || name === "perl") {
        const files = inPlace(name, args);
        if (files) found = files.length ? files.map((f) => [joinPath(f, folder), false]) : [["", false]];
      } else if (PY.test(name) || name === "node") {
        let inline = !args.length || args[0] === "-" || args.every((a) => a.startsWith("-")) ? c.heredoc : "";
        const flag = args.findIndex((a) => /^-[A-Za-z]*[ce]$/.test(a));
        if (flag >= 0 && flag + 1 < args.length && args.slice(0, flag).every((a) => a.startsWith("-"))) { inline = args[flag + 1]; args = args.slice(flag + 1); }
        if (inline) found = scriptWrites(inline, args.slice(1), folder, cwd);
      } else if ((name === "patch" && !args.includes("--dry-run")) || (name === "git" && args[0] === "apply" && !args.includes("--check") && !args.includes("--stat"))) {
        const files = [...c.heredoc.matchAll(/^\+\+\+ (?:b\/)?(\S+)/gm)].map((m) => m[1]).filter((f) => f !== "/dev/null");
        found = files.length ? files.map((f) => [joinPath(f, folder), false]) : [["", false]];
      } else if (name === "mv" || name === "cp") {
        const plain = args.filter((a) => !a.startsWith("-"));
        if (plain.length === 2 && made.has(joinPath(plain[0], folder))) found = [[joinPath(plain[1], folder), false]];
      }
      const outs = c.redirects.filter(([op]) => [">", ">>", ">|", "1>", "1>>"].includes(op)).map(([op, f]) => [op, joinPath(expand(f), folder)]);
      const before = k && (c.before === "|" || c.before === "|&") ? commands[k - 1] : null;
      let typed = TYPED.has(name);
      if (!name && c.words[0] === "}") {
        let at = k - 1;
        while (at >= 0 && commands[at].words[0] !== "{") at--;
        typed = at >= 0 && commands.slice(at, k).every((x) => TYPED.has(x.words.find((w) => w !== "{") || ""));
      }
      if (name === "tee") {
        typed = Boolean(c.heredoc) || Boolean(before && TYPED.has(before.words[0] || ""));
        for (const a of args) if (!a.startsWith("-")) outs.push([args.includes("-a") || args.includes("--append") ? ">>" : ">", joinPath(a, folder)]);
      }
      for (const [op, f] of outs) {
        if (SYSTEM.test(f) && !TEMP.test(f)) continue;
        if (typed && !made.has(f)) found.push([f, [">", ">|", "1>"].includes(op)]);
        else made.add(f);
      }
      if (found.length) {
        chained = k + 1 < commands.length && commands[k + 1].before === "&&";
        writes.push(...found);
        tool = PY.test(name) ? "python" : name;
      } else if (writes.length && words.length && !["done", "fi", "esac"].includes(name)) rest.push(c.text.trim());
    });
    return { writes, rest, chained, tool };
  }
  const TOOL_FAILED = /^(?:\S*\/)?(?:sed|perl|patch|tee)\b[^\n]*:.*|^error: (?:patch failed|corrupt patch|.*patch does not apply).*|^Hunk #\d+ FAILED.*/m;
  const SCRIPT_FAILED = /(?:Traceback \(most recent call last\):\n)?(?:[ \t][^\n]*\n)*?[ \t]*File "<(?:stdin|string)>"[^\n]*\n(?:[ \t][^\n]*\n)*[^\n]*\n?|\[(?:stdin|eval)\]:\d+\n[\s\S]*?\n\w*Error[^\n]*\n(?:[ \t]+at [^\n]*\n?)*/;
  const NO_ACCESS = /^.*(?:No such file or directory|Permission denied|Is a directory|Read-only file system|cannot create).*/gm;
  function writeFailed(text, tool, paths, rest) {
    let m = null;
    if (tool === "python" || tool === "node") {
      if (rest.some((r) => /^(?:\S*\/)?(?:python[\d.]*|node)\s+(?:-\S*\s*)*(?:$|["'])/.test(r))) return [false, text];
      m = text.match(SCRIPT_FAILED);
    } else if (["sed", "perl", "patch", "git", "tee"].includes(tool)) m = text.match(TOOL_FAILED);
    else m = [...text.matchAll(NO_ACCESS)].find((x) => paths.some((p) => p && x[0].includes(last(p.split("/"))))) || null;
    return m ? [true, text.slice(0, m.index) + text.slice(m.index + m[0].length)] : [false, text];
  }
  const LOOKS = /^(?:cd|echo|printf|set|export|true|sleep|chmod|mkdir|rm|wc|sort|uniq|cut|tr|awk|jq|sed|diff|cmp|test|\[|git\s+(?:-C\s+\S+\s+)?(?:diff|status|log|show|add|stash|branch|rev-parse))(?=\s|$)/;
  // one shell call as steps: see ShellCall in checkagent/adapters/claude_code.py
  function shellCall(cmd, cwd, known, created, detail) {
    const w = shellWrites(cmd, cwd), run = `Run ${short(labelCommand(cmd), 44)}`;
    if (!w.writes.length) {
      const steps = [{ action: bashAction(cmd), label: run, error: false, detail }];
      return { steps, finish(text, failed, declined) { steps[0].error = !declined && (failed || (!["view", "search"].includes(steps[0].action) && outputError(text))); } };
    }
    const acts = {};
    for (const [path, isNew] of w.writes) {
      const rel = last(path.split("/")), seen = [...known].some((f) => f && (path === f || path.endsWith("/" + f)));
      let act;
      if (isNew && !seen && !created.has(rel)) { act = "create"; created.add(rel); }
      else act = isTestFile(path) || created.has(rel) || isTemp(path, cwd) ? "edit_test" : "edit";
      if (!(act in acts)) acts[act] = rel || "a file";
      if (path) known.add(path);
    }
    const act = ["edit", "edit_test", "create"].find((a) => a in acts);
    const steps = [{ action: act, label: `${act === "create" ? "Create" : "Edit"} ${acts[act]}`, error: false, detail }];
    const then = w.rest.map((r) => (LOOKS.test(bare(r)) ? "view" : bashAction(r)));
    const looks = then.includes("view") || then.includes("search"), after = ["run_tests", "run_repro", "other"].find((a) => then.includes(a));
    if (after === "run_tests" || after === "run_repro") steps.push({ action: after, label: run, error: false, detail });
    return { steps, finish(text, failed, declined) {
      if (declined) { steps.length = 1; return; }
      const [broke, rest] = writeFailed(text, w.tool, w.writes.map((x) => x[0]), w.rest);
      steps[0].error = broke || (failed && !w.rest.length);
      if (broke && w.chained) { steps.length = 1; return; }
      if (after === "other" && ((failed && !broke) || (!looks && outputError(rest)))) steps.push({ action: "other", label: run, error: false, detail });
      if (steps.length > 1) steps[1].error = (failed && !broke) || outputError(rest);
    } };
  }
  function resultText(content) {
    if (typeof content === "string") return content;
    if (Array.isArray(content)) return content.map((c) => (c && c.text) || "").join("\n");
    return "";
  }
  function claudeSteps(events, initialFiles) {
    const known = new Set(initialFiles || []);
    const created = new Set(), pending = new Map(), order = [], checkRows = [];
    let checks = 0, cwd = "";
    for (const ev of events) {
      if (ev.isSidechain || ev.parent_tool_use_id) continue;                      // a subagent's calls
      if (!["user", "assistant"].includes(ev.type || "user")) continue;           // api-request-blob repeats earlier calls
      cwd = cwd || ev.cwd || "";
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
            const rel = path.split("/").pop();
            const isKnown = [...known].some((f) => f && (path === f || path.endsWith("/" + f)));
            if (name === "Write" && !isKnown && !created.has(rel)) { created.add(rel); action = "create"; label = `Create ${rel}`; }
            else if (isTestFile(path) || created.has(rel)) { action = "edit_test"; label = `Edit ${rel}`; }
            else { action = "edit"; label = `Edit ${rel}`; }
            known.add(path);
          }
          const detail = short(JSON.stringify(inp), 200);
          if (pending.has(b.id)) continue;
          if (name === "Bash") pending.set(b.id, shellCall(String(inp.command || ""), cwd, known, created, detail));
          else if (action) pending.set(b.id, { steps: [{ action, label, error: false, detail }], finish(text, failed, declined) { this.steps[0].error = failed && !declined; } });
          else continue;
          order.push(b.id);
        } else if (b.type === "tool_result" && pending.has(b.tool_use_id)) {
          const call = pending.get(b.tool_use_id), txt = resultText(b.content), failed = Boolean(b.is_error);
          // a read, a search or an edit that worked is never an error, whatever the text says; neither is a call the user declined
          call.finish(txt, failed, failed && DECLINED.test(txt));
          const m = txt.match(/\b(\d+) passed\b/), f = txt.match(/\b(\d+) failed\b/), tests = call.steps.find((s) => s.action === "run_tests");
          if (tests && (m || f)) tests.result = [f && `${f[1]} failed`, m && `${m[1]} passed`].filter(Boolean).join(", ");
        }
      }
    }
    const steps = [], ends = [-1];           // ends[i + 1]: the last step of call i, to place the checks between steps
    for (const id of order) { steps.push(...pending.get(id).steps); ends.push(steps.length - 1); }
    for (const c of checkRows) c.at = ends[c.at + 1];
    steps.push({ action: "submit", error: false, label: "Session ended", detail: "" });
    return { steps, checks, checkRows };
  }

  // --- format detection ---
  function parse(text, name) {
    const t = String(text || "").trim();
    if (!t) throw new Error("The file is empty.");
    const lines = t.split(/\r?\n/).filter((l) => l.trim());
    // JSONL: Claude Code
    if (lines.length > 1 && lines[0].trim().startsWith("{") && lines.slice(0, 5).every((l) => { try { JSON.parse(l); return true; } catch { return false; } })) {
      const events = lines.map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
      if (events.some((e) => e.message && Array.isArray(e.message.content))) {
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
