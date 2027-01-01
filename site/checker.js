(async function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showErr = (m) => { $("err").textContent = m; $("err").hidden = !m; };

  // ================= data =================
  let S, ATL, R;
  try { [S, ATL, R] = await Promise.all([CA.load("data/summary.json"), CA.load("data/atlas.json"), CA.load("data/replay.json")]); }
  catch (e) { showErr(e.message); return; }
  CA.checkSelfTest(ATL);
  window.dispatchEvent(new CustomEvent("check-agent-replay-data", { detail: { replay: R, redraw: () => window.redrawAtlas?.() } }));
  const pct0 = (v) => `${Math.round(v * 100)}%`;
  // the exact Cypher behind a number, parameters filled in
  const cyLit = (v) => JSON.stringify(v);
  const fillQ = (q, p) => q.split("\n").map((ln) => ln.trimStart().startsWith("//") ? ln : ln.replace(/\$([A-Za-z_]\w*)/g, (m, k) => (k in p ? cyLit(p[k]) : m))).join("\n");
  const Q = S.cypher;
  const stateQuery = (task, key, run) => `// store: data/tasks/${task}.rl\n` + fillQ(run ? Q.state_loo : Q.state_loo.replace(/\nWHERE r\.id <> \$run/, ""), { key, run });
  const atlasQuery = (actions) => `// store: data/atlas.rl\n` + fillQ(Q.check_me, { actions });
  function toggleQ(btn, pre, text) {
    const open = pre.hidden;
    if (open && !pre.textContent) pre.textContent = text();
    pre.hidden = !open; btn.setAttribute("aria-expanded", String(open)); btn.textContent = open ? "hide the query" : "show the query";
  }

  const red = R.steps[R.first_red_step];
  $("proof-runs").textContent = CA.num(S.counters.runs);
  $("proof-tasks").textContent = CA.num(S.counters.tasks);
  const H = S.headlines, es = S.early_stop.within_task;
  $("ev-1").textContent = `${Number(H.pct_steps_after_point_of_no_return.value).toFixed(1)}%`;
  $("ev-2").textContent = `${Number(es[1].wins_lost_pct).toFixed(1)}%`;
  $("ev-3").textContent = String(Number(H.median_steps_wasted_after_no_return.value));

  window.dispatchEvent(new CustomEvent("findings-ready", { detail: { median: Number(H.median_steps_wasted_after_no_return.value), example: R.steps_after_red } }));
  const redQ = () => stateQuery(R.task, red.state, R.run);
  $("stmt-q").textContent = redQ() + `\n// returns runs: ${red.n}, won: ${red.k}`;
  // ================= the tool =================
  function wilson(k, n) {
    if (!n) return [null, null];
    const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), r = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n));
    return [(c - r) / d, (c + r) / d];
  }
  const LIGHT = { green: "var(--green)", amber: "var(--amber)", red: "var(--red)", unknown: "var(--dim)" };
  function drawStrip(box, pts, o = {}) {
    const W = Math.max(300, box.clientWidth), narrow = W < 640;
    const Hh = narrow ? 200 : 236, mL = 10, mR = narrow ? 14 : 22, mT = 30, mB = 30;
    const vals = pts.flatMap((p) => [p.adv, p.lo, p.hi]).filter((v) => v != null);
    const lo = Math.min(-0.25, ...vals) - 0.04, hi = Math.max(0.25, ...vals) + 0.04;
    const n = pts.length, step = (W - mL - mR) / Math.max(1, n - 1);
    const X = (i) => mL + i * step, Y = (v) => mT + (hi - v) / (hi - lo) * (Hh - mT - mB);
    const off = o.firstStep ?? 0;
    let s = `<svg viewBox="0 0 ${W} ${Hh}" height="${Hh}" role="img" aria-label="${esc(o.label || "Odds per step")}">`;
    if (o.red >= 0) {
      const x0 = X(o.red) - step / 2;
      s += `<rect class="t-dead" x="${x0}" y="0" width="${W - x0}" height="${Hh}"/><line class="t-redline" x1="${X(o.red)}" x2="${X(o.red)}" y1="0" y2="${Hh}"/>`;
      const rightRoom = W - X(o.red) > 240;
      s += `<text class="t-deadtxt" x="${rightRoom ? X(o.red) + 8 : X(o.red) - 8}" y="17" text-anchor="${rightRoom ? "start" : "end"}">${o.redText}, step ${o.red + off}</text>`;
    }
    s += `<line class="t-base" x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}"/><text class="t-txt" x="${mL}" y="${Y(0) - 6}">task base rate${o.base != null ? " " + CA.pct(o.base) : ""}</text>`;
    let band = [];
    const flush = () => { if (band.length > 1) s += `<path class="t-band" d="M${band.map((i) => `${X(i)},${Y(pts[i].hi)}`).join("L")}L${band.slice().reverse().map((i) => `${X(i)},${Y(pts[i].lo)}`).join("L")}Z"/>`; band = []; };
    pts.forEach((p, i) => { if (p.lo != null && p.hi != null) band.push(i); else flush(); });
    flush();
    const known = pts.map((p, i) => p.adv == null ? null : [X(i), Y(p.adv)]).filter(Boolean);
    if (known.length) s += `<path class="t-ink${o.animate && !reduced ? " printing" : ""}" pathLength="1" d="M${known.map((q) => q.join(",")).join("L")}"/>`;
    s += `<g class="dots${o.animate && !reduced ? " printing" : ""}">`;
    pts.forEach((p, i) => {
      const y = p.adv == null ? Y(0) : Y(p.adv), c = LIGHT[p.light] || LIGHT.unknown;
      s += `<circle class="dot${p.low ? " low" : ""}" cx="${X(i)}" cy="${y}" r="${narrow ? 3.4 : 4.2}" style="fill:${c};${p.low ? "stroke:" + c : ""}"><title>step ${i + off}: ${p.light}${p.adv == null ? "" : ", " + CA.pts(p.adv)}</title></circle>`;
    });
    s += `</g>`;
    const every = n <= 30 && !narrow ? 1 : n <= 60 ? 5 : 10;
    for (let i = 0; i < n; i++) if ((i + off) % every === 0 || i === n - 1) s += `<text class="t-txt" x="${X(i)}" y="${Hh - 9}" text-anchor="${i === 0 ? "start" : i === n - 1 ? "end" : "middle"}">${i + off}</text>`;
    box.innerHTML = s + `</svg>`;
  }
  const head = (pairs) => pairs.filter(([, v]) => v != null && v !== "").map(([k, v, c]) => `<div><dt>${k}</dt><dd${c ? ` class="${c}"` : ""}>${v}</dd></div>`).join("");

  const drop = $("drop");
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("over"); $("drop-go").textContent = "Release to check"; }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("over"); $("drop-go").textContent = "Choose a file"; }));
  drop.addEventListener("drop", (e) => { const f = e.dataTransfer.files[0]; if (f) readFile(f); });
  $("file").addEventListener("change", (e) => { const f = e.target.files[0]; if (f) readFile(f); e.target.value = ""; });
  function readFile(f) {
    if (f.size > 60e6) return showErr("That file is over 60 MB. Try a single session file.");
    const r = new FileReader();
    r.onload = () => analyse(r.result, f.name);
    r.onerror = () => showErr("Could not read that file. Try choosing it again.");
    r.readAsText(f);
  }
  $("paste-go").addEventListener("click", () => analyse($("pasted").value, "pasted log"));
  $("samples").addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    try { const t = await (await fetch(b.dataset.s)).text(); analyse(t, b.dataset.n); }
    catch { showErr("Could not load that sample. Check your connection and try again."); }
  });
  $("hero-sample").addEventListener("click", (e) => {
    e.preventDefault();
    $("samples").querySelector("button").click();
  });

  const VERB = { search: "searched", view: "read a file", create: "created a file", edit: "edited source", edit_test: "edited a test or scratch file",
    run_repro: "ran a script", run_tests: "ran the tests", submit: "finished", other: "did something else" };
  function moveText(m) {
    const err = String(m.b).endsWith("X1");
    let t = VERB[m.action] || m.action;
    if (m.action === "run_tests" || m.action === "run_repro") t += err ? ", and it failed" : ", and it passed";
    else if (err) t += m.action === "edit" ? ", and the edit was rejected" : ", and it errored";
    return t[0].toUpperCase() + t.slice(1);
  }
  const won = (m) => m.k != null ? `${Math.round(100 * m.k / m.n)}% won, n=${CA.num(m.n)}` : `n=${CA.num(m.n)}`;
  const errWordFor = (a) => ({ edit: "rejected", edit_test: "rejected", run_tests: "tests failed", run_repro: "errored", create: "failed", submit: "after an error" }[a] || "errored");

  // A log from one of our 620 tasks is lit by that task's own graph, with this run left out when we can identify it.
  async function taskGraph(id) {
    if (!id) return null;
    try { const res = await fetch(`data/task/${id}.json`); return res.ok ? await res.json() : null; } catch { return null; }
  }
  function taskCheck(G, keys, runId) {
    const idx = Object.fromEntries(G.nodes.map((n, i) => [n.key, i]));
    const runs = G.runs.filter((x) => x.id !== runId);
    const left = runs.length < G.runs.length;
    const base = runs.filter((x) => x.resolved).length / runs.length;
    let last = "green";
    return keys.map((key) => {
      const ni = idx[key];
      let n = 0, k = 0; const nxt = {};
      if (ni != null) for (const x of runs) {
        if (x.path.indexOf(ni) < 0) continue;
        n++; if (x.resolved) k++;
        for (let j = 0; j < x.path.length - 1; j++) if (x.path[j] === ni) {
          const b = G.nodes[x.path[j + 1]].key, m = (nxt[b] = nxt[b] || { action: b.split("|")[1], b, n: 0, k: 0, ids: new Set() });
          if (!m.ids.has(x.id)) { m.ids.add(x.id); m.n++; if (x.resolved) m.k++; }
        }
      }
      const rate = n ? k / n : null;
      if (n >= 5) last = n >= 10 && rate < 0.05 ? "red" : rate < base ? "amber" : "green";
      const best = Object.values(nxt).filter((m) => m.n >= 3).map((m) => ({ ...m, adv: m.k / m.n - base })).sort((a, b) => b.adv - a.adv);
      return { state: key, light: last, task: true, n, k, rate, base, adv: rate == null ? null : rate - base, best, leftOut: left };
    });
  }

  let lastPts = null, lastOpts = null, qCtx = null;
  $("timeline").addEventListener("click", (e) => {
    const b = e.target.closest(".qbtn"); if (!b || !qCtx) return;
    const i = +b.dataset.q, x = qCtx.rows[i];
    toggleQ(b, b.nextElementSibling, () => qCtx.task ? stateQuery(qCtx.task, x.state, qCtx.run) : atlasQuery(qCtx.toks.slice(0, i + 1)));
  });
  async function analyse(text, name) {
    showErr("");
    let r;
    try { r = CAParse.parse(text, name); } catch (e) { return showErr(e.message); }
    if (!r.steps.length) return showErr("No agent steps found in that log. Try a Claude Code .jsonl, a SWE-agent .traj, or one command per line.");
    const toks = CAParse.tokens(r.steps);
    const G = await taskGraph(r.meta && r.meta.instance_id);
    const tc = G ? taskCheck(G, toks.map((_, i) => CA.walk(toks.slice(0, i + 1))), r.meta.run_id) : null;
    const rows = [];
    let dead = false;
    toks.forEach((_, i) => {
      const v = tc ? { ...tc[i], fromState: false } : CA.check(ATL, toks.slice(0, i + 1));
      if (v.light === "red") dead = true;   // once past a dead state, the light stays red
      const light = dead ? "red" : v.light;
      rows.push({ ...v, light, ownLight: light, adv: tc ? v.adv : v.fromState ? v.p.adv : null, step: r.steps[i] });
    });
    const source = tc ? `this task's own graph, ${G.runs.length} runs${tc[0].leftOut ? ", this run left out" : ""}` : "cross-task atlas, 22,827 runs on 496 tasks";
    const firstRed = rows.findIndex((x) => x.light === "red");
    const firstAmber = rows.findIndex((x) => x.light === "amber" || x.light === "red");
    const turn = firstRed >= 0 ? firstRed : firstAmber;
    const final = rows[rows.length - 1];
    const recovered = firstRed < 0 && firstAmber >= 0 && final.light === "green";
    const below = rows.filter((x) => x.light === "amber" || x.light === "red").length;
    const lbl = (i) => `step ${i + 1} (${esc(r.steps[i].label)}${r.steps[i].error ? ", " + errWordFor(r.steps[i].action) : ""})`;

    // Red means less here than in a task's own graph: both red states in the atlas are finishing without a source edit.
    const redText = tc ? "point of no return" : "finished without editing source";
    let line, light;
    if (firstRed >= 0) { light = "red"; line = `${redText} at ${lbl(firstRed)}. The agent continued for ${rows.length - 1 - firstRed} more steps.`; }
    else if (firstAmber >= 0 && !recovered) { light = final.light; line = `amber at ${lbl(firstAmber)}. This run finished ${light === "amber" ? "in an amber state" : "with no clear signal"}.`; }
    else if (recovered) { light = "green"; line = `amber at ${lbl(firstAmber)}, then back on track.`; }
    else { light = final.light; line = "No step fell clearly below the odds for comparable runs."; }
    const outcome = r.meta && r.meta.resolved != null ? (r.meta.resolved ? ["did resolve", "out-green"] : ["did not resolve", "out-red"]) : [null];
    $("verdict").innerHTML = `<span class="lamp" style="background:${LIGHT[light]}" role="img" aria-label="${light} light"></span><p>${line}</p><span class="outcome-badge ${outcome[1] || ""}">Outcome · ${outcome[0] || "not in log"}</span>`;
    $("res-head").innerHTML = head([
      ["log", esc(name)], ["format", esc(r.format)], ["steps", rows.length], ["below the odds", below],
      ["self-checks", r.checks || null], ["comparison", esc(source)],
    ]);
    lastPts = rows.map((x) => {
      let l = null, h = null;
      if (x.task && x.n) { const [a, b] = wilson(x.k, x.n); l = a - x.base; h = b - x.base; }
      else if (!x.task && x.fromState && x.p) { l = x.p.lo; h = x.p.hi; }
      return { adv: x.adv, lo: l, hi: h, light: x.light, low: x.task ? x.n < 5 : !x.fromState };
    });
    lastOpts = { red: firstRed, redText, firstStep: 1, base: tc ? tc[0].base : null, label: `Odds per step for ${name}` };
    $("result").hidden = false;
    drawStrip($("res-trace"), lastPts, { ...lastOpts, animate: true });

    const keep = new Set();
    rows.forEach((x, i) => { if (i < 3 || i >= rows.length - 3 || x.light === "amber" || x.light === "red" || Math.abs(i - turn) <= 2 || r.steps[i].error) keep.add(i); });
    let html = `<li class="row hd" aria-hidden="true"><span class="i">Step</span><span></span><span>Action</span><span class="won">Win rate</span><span class="vs">vs base</span></li>`, skipped = 0;
    const inlineChecks = (at) => (r.checkRows || []).filter((c) => c.at === at).map((c) => `<li class="row check"><span class="i"></span><span></span><div class="what">${esc(c.label)}</div><span></span><span></span></li>`).join("");
    html += inlineChecks(-1);
    rows.forEach((x, i) => {
      if (rows.length > 40 && !keep.has(i)) { skipped++; return; }
      if (skipped) { html += `<li class="fold">${skipped} more steps, none below the odds</li>`; skipped = 0; }
      const s = x.step, isTurn = i === turn;
      const errTxt = s.error ? ` <span class="e">${errWordFor(s.action)}</span>` : "";
      const sub = [s.result, x.light === "red" && i > firstRed ? (tc ? "past the point of no return" : "after finishing") : null].filter(Boolean).join(". ");
      const wonTxt = x.task ? (x.n ? `${CA.pct(x.rate)} of ${x.n}` : "not seen") : x.fromState ? `${CA.pct(x.p.rate)} of ${CA.num(x.p.n)}` : x.p ? "too few runs" : "not seen";
      const det = x.task ? `<span class="det">${x.state}   ${x.k} of ${x.n} other runs here won${x.rate == null ? "" : ` (${CA.pct(x.rate)})`}, task base rate ${CA.pct(x.base)}${x.n < 5 ? "; under 5 runs, light carried over" : ""}</span>` : `<span class="det">${x.state}${x.fromState ? `   ${CA.num(x.p.n)} runs, ${x.p.tasks} tasks, 95% CI ${CA.pts(x.p.lo)} to ${CA.pts(x.p.hi)}` : x.p ? `   only ${CA.num(x.p.n)} runs on ${x.p.tasks} tasks` : "   not in the atlas"}</span>`;
      html += `<li class="row ${x.light}${isTurn ? " turn" + (x.light === "red" ? "" : " amberturn") : ""}${x.light === "red" && i > firstRed ? " past" : ""}">
        <span class="i">${i + 1}</span><span class="mk ${x.light}" title="${x.light}"></span>
        <div class="what">${esc(s.label)}${errTxt}${sub ? `<div class="s">${esc(sub)}</div>` : ""}<span class="mobile-won">${wonTxt}</span>${det}<button type="button" class="qbtn" data-q="${i}" aria-expanded="false">show the query</button><pre class="cq" hidden></pre></div>
        <span class="won">${wonTxt}</span><span class="vs" title="vs the task's base rate">${x.adv == null ? "" : CA.pts(x.adv)}</span></li>`;
      if (isTurn) {
        const moves = x.best.slice(0, 3), nxt = r.steps[i + 1];
        const headTxt = x.task ? (x.ownLight === "red" ? `${x.k} of the ${x.n} other runs that reached this state ever won.` : `${x.k} of the ${x.n} other runs that reached this state won (${CA.pct(x.rate)}), against ${CA.pct(x.base)} for the task.`)
          : x.ownLight === "red" ? "Under 5% of the runs that reached this state ever won." : `Runs in this state did ${CA.pts(x.adv)} against their own task's base rate.`;
        const prev = i > 0 && x.ownLight === "red" && rows[i - 1].best && rows[i - 1].best.length && rows[i - 1].best[0].adv > 0 ? rows[i - 1].best[0] : null;
        html += `<li class="note"><b>${headTxt}</b>
          ${moves.length ? `<div class="moves">${moves.map((m) => `<div><span>${moveText(m)}</span><span class="tele ${m.adv >= 0 ? "pos" : "neg"}">${won(m)}</span></div>`).join("")}</div><div class="dim">What runs that got here did next, best first.</div>` : ""}
          ${prev ? `<div class="then">One step earlier, at step ${i}, the strongest outcome followed this action. ${moveText(prev)} <span class="tele pos">${won(prev)}</span></div>` : ""}
          ${nxt ? `<div class="then">Next in this run · ${esc(nxt.label)}${nxt.error ? ", " + errWordFor(nxt.action) : ""}.</div>` : ""}</li>`;
      }
      html += inlineChecks(i);
    });
    if (skipped) html += `<li class="fold">${skipped} more steps, none below the odds</li>`;
    $("timeline").innerHTML = html;
    qCtx = { toks, task: G ? r.meta.instance_id : null, run: tc && tc[0].leftOut ? r.meta.run_id : null, rows };
    $("tl-title").textContent = `Run timeline · ${rows.length} ${rows.length === 1 ? "step" : "steps"}`;
    $("result").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  $("details").addEventListener("change", (e) => $("timeline").classList.toggle("details", e.target.checked));
  let rz;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { if (lastPts) drawStrip($("res-trace"), lastPts, lastOpts); }, 120); });
})();
