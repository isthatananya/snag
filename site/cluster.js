// Shared rendering for the landing page and the explorer. No framework.
// Every number drawn here comes from site/data/*.json, exported from the .rl stores.
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const ACTIONS = ["search", "view", "create", "edit", "edit_test", "run_repro", "run_tests", "submit", "other"];

  // The check-engine light: an engine block outline. Logo, favicon and status light.
  const CEL_PATH = "M7 4h8v2h-3v2h4l2 2h2V8h2v9h-2v-2h-2l-3 3H9l-2-2H5v2H3V9h2v2h2V9l1-1h2V6H7z";
  function cel(light, title) {
    return `<svg class="cel" data-light="${light || "unknown"}" viewBox="0 0 24 24" role="img" aria-label="${title || "check engine light: " + (light || "unknown")}"><path fill="currentColor" d="${CEL_PATH}"/></svg>`;
  }

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  const pts = (x, digits = 1) => x == null ? "n/a" : (x >= 0 ? "+" : "−") + Math.abs(x * 100).toFixed(digits) + " pts";
  const pct = (x, digits = 0) => x == null ? "n/a" : (x * 100).toFixed(digits) + "%";
  const num = (x) => x == null ? "n/a" : x.toLocaleString("en-US");

  // Colour by advantage against the task's base rate: amber below, green above, red at a dead state.
  function mix(a, b, t) {
    const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16)), pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
    return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  function advColor(adv, rate, n) {
    if (rate != null && n >= 10 && rate < 0.05) return "#c02f29";
    if (adv == null) return "#a89c8e";
    const t = Math.min(1, Math.abs(adv) / 0.35);
    return adv >= 0 ? mix("a89c8e", "2b7448", t) : mix("a89c8e", "d98a0b", t);
  }

  function milestoneName(m) {
    if (m === "start") return "start";
    const f = { R: +m[1], E: +m[3], T: +m[5], P: +m[7] };
    const bits = [];
    if (f.R) bits.push("reproduced");
    if (f.E) bits.push("edited");
    if (f.T) bits.push("tested");
    if (f.P) bits.push("passing");
    return bits.length ? bits.join(", ") : "exploring";
  }

  // Subway map: stations are states, lines are milestone lanes, x = median step runs reach it.
  function subway(container, data, opts = {}) {
    const minRuns = opts.minRuns ?? 3;
    const stepW = opts.stepW ?? 34, rowH = opts.rowH ?? 15, laneGap = 20, left = 132, top = 26;
    const maxStep = opts.maxStep ?? 36;
    const nodes = data.nodes, edges = data.edges, base = data.task.base_rate;
    const must = new Set([...(opts.paths || []).flat()]);
    const simple = !!opts.simple;
    const fwd = (e) => e.a !== e.b && nodes[e.b].x > nodes[e.a].x;
    const edgeOk = (e) => e.n >= minRuns && (!simple || fwd(e));
    const linked = new Set();
    if (simple) {
      // keep only what is reachable from the drawn runs (or the start) along kept edges: no islands
      const adj = {};
      edges.forEach((e) => { if (edgeOk(e)) { (adj[e.a] = adj[e.a] || []).push(e.b); (adj[e.b] = adj[e.b] || []).push(e.a); } });
      const stack = [...must, 0];
      while (stack.length) { const i = stack.pop(); if (linked.has(i)) continue; linked.add(i); (adj[i] || []).forEach((j) => stack.push(j)); }
    }
    const show = nodes.map((n, i) => must.has(i) || (simple ? linked.has(i) : n.n >= minRuns));

    const lanes = {};
    nodes.forEach((n, i) => {
      if (!show[i]) return;
      const m = n.key === "start" ? "start" : n.key.slice(0, 8);
      const row = n.key === "start" ? "start" : n.key.split("|")[1] + n.key.slice(-1);
      (lanes[m] = lanes[m] || new Set()).add(row);
    });
    const laneOrder = Object.keys(lanes).sort((a, b) => {
      if (a === "start") return -1;
      if (b === "start") return 1;
      const k = (m) => [+m[3], +m[1], +m[5], +m[7]];
      const ka = k(a), kb = k(b);
      for (let i = 0; i < 4; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
      return 0;
    });
    const rowY = {}, laneY = {};
    let y = top;
    for (const m of laneOrder) {
      const rows = [...lanes[m]].sort((a, b) => ACTIONS.indexOf(a.slice(0, -1)) - ACTIONS.indexOf(b.slice(0, -1)) || a.slice(-1) - b.slice(-1));
      laneY[m] = [y, y + Math.max(1, rows.length) * rowH];
      rows.forEach((r, i) => (rowY[m + "/" + r] = y + i * rowH + rowH / 2));
      y += Math.max(1, rows.length) * rowH + laneGap;
    }
    const H = y + 10;
    const xs = nodes.map((n) => Math.min(n.x, maxStep));
    const W = left + Math.max(...xs.filter((_, i) => show[i])) * stepW + 70;
    const pos = nodes.map((n, i) => {
      if (!show[i]) return null;
      const m = n.key === "start" ? "start" : n.key.slice(0, 8);
      const row = n.key === "start" ? "start" : n.key.split("|")[1] + n.key.slice(-1);
      return [left + xs[i] * stepW, rowY[m + "/" + row]];
    });

    container.innerHTML = "";
    const svg = el("svg", { class: "subway", width: W, height: H, viewBox: `0 0 ${W} ${H}`, role: "img",
      "aria-label": `State graph of ${data.task.id}: ${nodes.length} states from ${data.task.n_runs} runs` }, container);
    for (const m of laneOrder) {
      const [y0, y1] = laneY[m];
      el("line", { class: "lane-rule", x1: 8, x2: W - 8, y1: y0 - laneGap / 2, y2: y0 - laneGap / 2 }, svg);
      const t = el("text", { class: "lane-label", x: 10, y: y0 + 11 }, svg);
      t.textContent = milestoneName(m);
    }
    for (let s = 0; s <= Math.min(maxStep, Math.ceil((W - left) / stepW)); s += 5) {
      const t = el("text", { class: "step-label", x: left + s * stepW, y: 12, "text-anchor": "middle" }, svg);
      t.textContent = s === 0 ? "step 0" : s;
    }
    const gTracks = el("g", {}, svg);
    const maxN = Math.max(...edges.map((e) => e.n));
    for (const e of edges) {
      if (!edgeOk(e) || !pos[e.a] || !pos[e.b] || (simple && (!linked.has(e.a) || !linked.has(e.b)))) continue;
      const [ax, ay] = pos[e.a], [bx, by] = pos[e.b];
      let d;
      if (simple) {
        const mx = ax + Math.max(10, (bx - ax) / 2);
        el("path", { class: "track", d: `M${ax},${ay} H${mx} V${by} H${bx}`, stroke: "#c3b6a5", "stroke-linejoin": "round",
          "stroke-width": (1 + 5 * Math.sqrt(e.n / maxN)).toFixed(2) }, gTracks);
        continue;
      }
      if (e.a === e.b) d = `M${ax - 4},${ay - 4} C${ax - 14},${ay - 22} ${ax + 14},${ay - 22} ${ax + 4},${ay - 4}`;
      else if (bx > ax + 4) { const dx = (bx - ax) / 2; d = `M${ax},${ay} C${ax + dx},${ay} ${bx - dx},${by} ${bx},${by}`; }
      else { const bend = 26 + Math.abs(ax - bx) * 0.15; d = `M${ax},${ay} C${ax + bend},${ay + bend} ${bx - bend},${by + bend} ${bx},${by}`; }
      el("path", { class: "track", d, stroke: advColor(e.adv, e.rate, e.n), "stroke-width": (1 + 7 * Math.sqrt(e.n / maxN)).toFixed(2) }, gTracks);
    }
    const gPaths = el("g", {}, svg);
    const gStations = el("g", {}, svg);
    const maxRuns = data.task.n_runs;
    const circles = nodes.map((n, i) => {
      if (!pos[i]) return null;
      const c = el("circle", { class: "station", cx: pos[i][0], cy: pos[i][1], r: (3 + 8 * Math.sqrt(n.n / maxRuns)).toFixed(2),
        fill: advColor(n.adv, n.rate, n.n), tabindex: 0, role: "button",
        "aria-label": `${n.label}. ${n.n} runs, ${pct(n.rate)} resolved` }, gStations);
      const title = el("title", {}, c);
      title.textContent = `${n.key}\n${n.label}\n${n.n} runs, ${pct(n.rate)} resolved (task ${pct(base)})`;
      const pick = () => { svg.querySelectorAll(".station.sel").forEach((x) => x.classList.remove("sel")); c.classList.add("sel"); opts.onPick && opts.onPick(i, n); };
      c.addEventListener("click", pick);
      c.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
      return c;
    });
    const w = data.wrong_turn;
    if (w) {
      const i = nodes.findIndex((n) => n.key === w.wrong_turn_state);
      if (pos[i]) {
        el("circle", { class: "junction", cx: pos[i][0], cy: pos[i][1], r: 15 }, svg);
        const t = el("text", { class: "wt-label", x: pos[i][0] + 18, y: pos[i][1] - 12 }, svg);
        t.textContent = "wrong turn";
      }
    }
    function line(path, cls, upto) {
      const p = path.slice(0, upto == null ? path.length : upto + 1).map((i) => pos[i]).filter(Boolean);
      if (p.length < 1) return null;
      if (!simple) return el("polyline", { class: cls, points: p.map((q) => q.join(",")).join(" ") }, gPaths);
      let d = `M${p[0][0]},${p[0][1]}`;
      for (let k = 1; k < p.length; k++) {
        const [ax, ay] = p[k - 1], [bx, by] = p[k];
        if (ax === bx && ay === by) continue;
        const mx = bx > ax ? ax + Math.max(10, (bx - ax) / 2) : ax + 10;
        d += bx > ax ? ` H${mx} V${by} H${bx}` : ` H${mx} V${by} H${bx}`;
      }
      return el("path", { class: cls, d }, gPaths);
    }
    return {
      svg, pos, nodes,
      drawPaths(run, ghost, upto) {
        gPaths.innerHTML = "";
        if (ghost) line(ghost, "ghost-path", upto);
        if (run) {
          line(run, "run-path", upto);
          const i = run[Math.min(upto ?? run.length - 1, run.length - 1)];
          if (pos[i]) el("circle", { cx: pos[i][0], cy: pos[i][1], r: 7, fill: "none", stroke: "#1f1b18", "stroke-width": 2 }, gPaths);
        }
      },
      select(i) { circles[i] && circles[i].dispatchEvent(new Event("click")); },
      scrollTo(i, scroller) { if (pos[i] && scroller) scroller.scrollTo({ left: Math.max(0, pos[i][0] - scroller.clientWidth / 2), behavior: "smooth" }); },
    };
  }

  // Minimal Cypher highlighting for display.
  const KW = /\b(MATCH|OPTIONAL|WHERE|WITH|RETURN|ORDER BY|ORDER|BY|DESC|ASC|LIMIT|UNWIND|AS|AND|OR|NOT|IN|CASE|WHEN|THEN|ELSE|END|EXISTS|MERGE|SET|collect|count|sum|round|size|reduce|toString|left|right|substring|coalesce)\b/g;
  function cypherHTML(q) {
    const esc = q.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return esc.split("\n").map((l) => l.trim().startsWith("//") ? `<span class="dim">${l}</span>` : l.replace(KW, '<span class="kw">$1</span>')).join("\n");
  }

  async function load(name) {
    const r = await fetch(name);
    if (!r.ok) throw new Error(`Could not load ${name} (${r.status}). Serve the site folder over http: python -m http.server -d site`);
    return r.json();
  }

  // The live check, in the browser. Same grammar and same rules as queries/09_check_me.cypher,
  // over atlas.json (exported from data/atlas.rl). checkSelfTest() replays verdicts made by the real query.
  function walk(tokens) {
    let s = { R: 0, E: 0, T: 0, P: 0, a: "start", x: 0 };
    for (const t of tokens) {
      const x = t.endsWith("!") ? 1 : 0, a = x ? t.slice(0, -1) : t;
      s = { R: a === "run_repro" && x && !s.E ? 1 : s.R, E: a === "edit" ? 1 : s.E, T: a === "run_tests" ? 1 : s.T,
        P: a === "edit" ? 0 : (["run_tests", "run_repro"].includes(a) && s.E ? 1 - x : s.P), a, x };
    }
    return tokens.length ? `R${s.R}E${s.E}T${s.T}P${s.P}|${s.a}|X${s.x}` : "start";
  }
  function check(atlas, tokens) {
    const key = walk(tokens), p = atlas.states[key];
    let num = 0, den = 0;
    if (key !== "start") for (const k in atlas.states) {
      const m = atlas.states[k];
      if (k === "start" || m.low || k.slice(0, 4) !== key.slice(0, 4) || k.slice(6, 8) !== key.slice(6, 8) || k.slice(-2) !== key.slice(-2)) continue;
      num += m.n * m.adv; den += m.n;
    }
    const madv = den ? num / den : null;
    const moves = [...(atlas.leads[key] || [])].sort((a, b) => b.adv - a.adv);
    const light = p && p.dead && !p.low ? "red" : p && !p.low ? (p.adv < 0 ? "amber" : "green") : madv == null ? "unknown" : madv < 0 ? "amber" : "green";
    return { state: key, p, light, fromState: !!(p && !p.low), milestoneAdv: madv, best: moves.slice(0, 3), worst: moves.length ? moves[moves.length - 1] : null };
  }
  function checkSelfTest(atlas) {
    let bad = 0;
    for (const t of atlas.selftest) {
      const v = check(atlas, t.actions);
      const best = v.best.map((m) => m.action + ">" + m.b);
      if (v.state !== t.state || v.light !== t.light || best.sort().join() !== [...t.best].sort().join()) { bad++; console.warn("check mismatch", t, v); }
    }
    console.log(`[check-agent] in-browser check agrees with the Cypher query on ${atlas.selftest.length - bad}/${atlas.selftest.length} test histories`);
    return bad;
  }

  window.CA = { cel, subway, walk, check, checkSelfTest, advColor, milestoneName, pts, pct, num, cypherHTML, load, el, ACTIONS };
})();
