// The stippled graticule is a coordinate surface. Only the larger nodes
// and their edges represent states and moves from the exported atlas.
(() => {
  const by = (id) => document.getElementById(id);
  const canvas = by("sphere"),
    ctx = canvas.getContext("2d"),
    pin = by("pin");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const { sin, cos, PI } = Math;
  let atlas,
    indices,
    replay,
    width,
    height,
    radius,
    visible = true;
  let yaw = -0.48,
    pitch = 1.06,
    roll = -0.72,
    pointer,
    phase = 0,
    frame;
  const browse = by("inspect-states");
  let points = [],
    hover = -1,
    selectedNode = -1,
    inspector,
    focusSource,
    travelled = 0;
  const dots = [];
  for (let i = 1; i < 101; i++) {
    const lat = PI * (i / 101 - 0.5);
    const count = Math.round(204 * cos(lat));
    for (let j = 0; j < count; j++) {
      const a = (2 * PI * j) / count;
      dots.push([cos(lat) * cos(a), sin(lat), cos(lat) * sin(a)]);
    }
  }
  function draw() {
    if (!atlas || !width) return;
    const dark = document.documentElement.dataset.theme === "dark";
    const ink = dark ? "#f2f3ec" : "#141712",
      paper = dark ? "#151614" : "#f9f9f6";
    const accent = dark ? "#ff7446" : "#fa4710";
    const cx = width / 2,
      cy = height / 2;
    const y = yaw + 0.27 * sin(phase),
      p = pitch + 0.05 * sin(phase * 1.8);
    const c = cos(y),
      s = sin(y),
      u = cos(p),
      v = sin(p),
      a = cos(roll),
      b = sin(roll);
    const project = ([x, y, z]) => {
      const x1 = x * c + z * s,
        z1 = z * c - x * s;
      const y1 = y * u - z1 * v,
        z2 = z1 * u + y * v;
      return [cx + radius * (x1 * a - y1 * b), cy + radius * (x1 * b + y1 * a), z2];
    };
    function circle([x, y], r, color, alpha = 1, line = 0) {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * PI);
      if (line) {
        ctx.strokeStyle = color;
        ctx.lineWidth = line;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
    function edge([x, y], [xx, yy], color, alpha, weight) {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = weight;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(xx, yy);
      ctx.stroke();
    }
    ctx.clearRect(0, 0, width, height);
    const scale = Math.min(1.15, radius / 213);
    // Draw the hemisphere in bands of equal ink density.
    const bands = Array.from({ length: 9 }, () => []);
    for (const dot of dots) {
      const pt = project(dot);
      if (pt[2] < 0) continue;
      const shade = 1 - pt[2] + (0.45 * (pt[1] - cy)) / radius + (0.18 * (pt[0] - cx)) / radius;
      bands[Math.max(0, Math.min(8, Math.round(shade * 5 + 1)))].push(pt);
    }
    ctx.fillStyle = ink;
    bands.forEach((band, i) => {
      const r = scale * (0.62 + i * 0.067);
      ctx.globalAlpha = 0.19 + i * 0.075;
      ctx.beginPath();
      for (const [x, y] of band) {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, PI * 2);
      }
      ctx.fill();
    });
    points = atlas.nodes.map((n) => project(n.xyz));
    for (const [from, to] of atlas.links) {
      const A = points[from],
        B = points[to];
      edge(A, B, ink, 0.17 + (A[2] + B[2]) * 0.061, 0.8 * scale);
    }
    points.forEach((pt, i) => {
      const n = atlas.nodes[i];
      const r = (1.5 + Math.log10(n.runs + 1) * 0.73) * scale;
      if (n.dead) {
        ctx.globalAlpha = 0.88;
        ctx.fillStyle = dark ? "#ff7968" : "#ae2923";
        ctx.fillRect(pt[0] - r, pt[1] - r, r * 2, r * 2);
      } else if (n.adv == null) {
        circle(pt, r, ink, 0.6, 1);
      } else {
        const strength = Math.max(0.14, Math.min(1, 0.62 + n.adv * 2.4));
        circle(pt, r, ink, strength);
      }
    });
    const inspectIndex = selectedNode >= 0 ? selectedNode : hover;
    if (inspectIndex >= 0) {
      circle(points[inspectIndex], 11 * scale, accent, 0.17);
      circle(points[inspectIndex], 9 * scale, accent, 1, 1.6);
    }
    if (!replay) return;
    const point = (key) => points[indices.get(key)];
    const active = Number(by("rx-range").value);
    const path = replay.path.slice(Math.max(0, active - 5), active + 1).map(point);
    const selected = path.at(-1);
    if (!selected) {
      pin.hidden = true;
      return;
    }
    const wt = replay.wrong_turn;
    if (!by("branch-details").hidden) {
      for (const [key, color] of [
        [wt.winners_next_state, "#299663"],
        [wt.losers_next_state, accent],
      ]) {
        const dest = point(key);
        if (dest) {
          edge(selected, dest, color, 1, 3);
          circle(dest, 5, color);
        }
      }
    }
    path.forEach((pt, i) => {
      if (!pt) return;
      const next = path[i + 1];
      if (next) edge(pt, next, accent, 1, Math.max(2, 3.1 * scale));
      circle(pt, 5.5 * scale, paper);
      circle(pt, 4 * scale, accent);
    });
    // A single tracer follows the measured transitions, skipping repeated states.
    if (!motion.matches && !manual && !focusSource && hover < 0 && path.length > 1) {
      const edges = [];
      let total = 0;
      path.slice(1).forEach((pt, i) => {
        const from = path[i];
        if (!pt || !from || pt === from) return;
        const length = Math.hypot(pt[0] - from[0], pt[1] - from[1]);
        if (length > 0) edges.push({ from, pt, length, start: total });
        total += length;
      });
      const distance = total * (travelled % 1.42);
      const leg = edges.find((e) => distance < e.start + e.length);
      if (leg) {
        const f = (distance - leg.start) / leg.length;
        const dot = leg.pt.map((v, i) => leg.from[i] + f * (v - leg.from[i]));
        circle(dot, 6 * scale, accent, 0.35);
        circle(dot, 3.8 * scale, accent);
        circle(dot, 2.2 * scale, paper);
      }
      const ripple = (travelled % 1.42) - 0.96;
      if (ripple > 0) circle(selected, (14 + 34 * ripple) * scale, accent, 0.7 - 1.5 * ripple, 1.5);
    }
    pin.hidden = false;
    const pw = pin.offsetWidth,
      ph = pin.offsetHeight;
    const right = selected[0] >= cx;
    const top = selected[1] < cy + radius * 0.1;
    const x = right ? width - pw - 4 : 4;
    const yy = top ? 14 : height - ph - 14;
    pin.style.transform = "translate(" + x + "px," + yy + "px)";
    const anchor = [x + (right ? 14 : pw - 14), yy + (top ? ph : 0)];
    const elbow = [anchor[0], anchor[1] + (top ? 1 : -1) * Math.min(18, Math.abs(selected[1] - anchor[1]) * 0.45)];
    edge(selected, elbow, accent, 1, 1.15);
    edge(elbow, anchor, accent, 1, 1.15);
    circle(selected, 19 * scale, accent, 0.15);
    circle(selected, 15 * scale, accent, 1, 1.35);
    circle(selected, 9 * scale, paper);
    circle(selected, 6.8 * scale, accent);
    ctx.globalAlpha = 1;
  }
  function resize() {
    if (focusSource) dismiss();
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    radius = Math.min(width * 0.451, height * 0.472);
    const dpr = Math.min(2.5, Math.max(1.5, devicePixelRatio));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  // The idle orbit stops as soon as the viewer takes control.
  let manual = false,
    last = 0;
  function animate(now) {
    if (now - last >= 50) {
      phase += Math.min(80, now - last) * 0.00023;
      travelled += Math.min(80, now - last) / 2150;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (atlas && visible && !document.hidden && !motion.matches && !manual && !focusSource && hover < 0)
      frame = requestAnimationFrame(animate);
  }
  // Hit-test the projected data, never the stippled surface behind it.
  function nearest(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    let distance = e.pointerType === "touch" ? 19 : 11,
      found = -1;
    points.forEach(([px, py], i) => {
      const d = Math.hypot(px - x, py - y);
      if (d < distance) {
        distance = d;
        found = i;
      }
    });
    return found;
  }
  function highlight(index) {
    if (hover === index) return;
    hover = index;
    canvas.classList.toggle("target", index >= 0);
    sync();
    draw();
  }
  const loadInspector = () => (inspector ||= import("./effects/inspector.js"));
  // Keep slow imports from blocking the replay. A click can retry failed preloads.
  const preload = () =>
    loadInspector().catch(() => {
      inspector = null;
    });
  function dismiss(fromPopover = false) {
    if (!focusSource) return;
    if (!fromPopover) inspector?.then((module) => module.show(null)).catch(() => {});
    focusSource = null;
    selectedNode = -1;
    pin.setAttribute("aria-expanded", "false");
    browse.setAttribute("aria-expanded", "false");
    sync();
    draw();
  }
  function inspect(source, index = -1) {
    if (!atlas || !replay) return;
    if (source === focusSource && selectedNode === index) return dismiss();
    focusSource = source;
    selectedNode = index;
    pin.setAttribute("aria-expanded", String(index === -1));
    browse.setAttribute("aria-expanded", String(source === browse));
    highlight(-1);
    sync();
    draw();
    const anchor =
      source === canvas && index >= 0
        ? {
            getBoundingClientRect() {
              const { left, top } = canvas.getBoundingClientRect();
              const [x, y] = points[index];
              return new DOMRect(left + x - 5, top + y - 5, 10, 10);
            },
          }
        : index === -1
          ? pin
          : browse;
    const step = Number(by("rx-range").value);
    const data =
      index === -1
        ? {
            step,
            row: replay.steps[step],
            base: replay.base_rate_excl_this_run,
            title: by("rx-action").textContent,
            context: by("rx-context").textContent,
          }
        : {
            nodes: atlas.nodes,
            index,
            onSelect: (i) => {
              selectedNode = i;
              draw();
            },
          };
    loadInspector()
      .then((module) => {
        if (focusSource === source && selectedNode === index)
          module.show({ ...data, source, anchor, onDismiss: () => dismiss(true) });
      })
      .catch(() => {
        inspector = null;
        dismiss(true);
        location.hash = index < 0 ? "replay-panel" : "build";
      });
  }
  pin.addEventListener("click", () => inspect(pin));
  browse.addEventListener("click", () => inspect(browse, 0));
  for (const el of [pin, browse, canvas]) {
    el.addEventListener("pointerenter", preload, { once: true });
    el.addEventListener("focus", preload, { once: true });
  }
  canvas.addEventListener("pointerleave", () => highlight(-1));
  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = { x: e.clientX, y: e.clientY, drag: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointer) {
      if (e.pointerType === "mouse" && !focusSource) highlight(nearest(e));
      return;
    }
    const dx = e.clientX - pointer.x,
      dy = e.clientY - pointer.y;
    if (!pointer.drag && Math.hypot(dx, dy) < 5) return;
    pointer.drag = true;
    manual = true;
    highlight(-1);
    sync();
    yaw += dx / radius;
    pitch += dy / radius;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    draw();
  });
  canvas.addEventListener("pointerup", (e) => {
    if (pointer && !pointer.drag) {
      const i = nearest(e);
      if (i >= 0) {
        const current = indices.get(replay?.path[Number(by("rx-range").value)]);
        inspect(canvas, i === current ? -1 : i);
      }
    }
    pointer = null;
  });
  canvas.addEventListener("lostpointercapture", () => (pointer = null));
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      inspect(canvas);
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    manual = true;
    sync();
    yaw += e.key === "ArrowLeft" ? -0.15 : e.key === "ArrowRight" ? 0.15 : 0;
    pitch += e.key === "ArrowUp" ? -0.15 : e.key === "ArrowDown" ? 0.15 : 0;
    draw();
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  window.redrawAtlas = () => {
    if (focusSource) dismiss();
    else draw();
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!focusSource) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) dismiss();
    },
    { passive: true },
  );
  window.addEventListener("check-agent-replay-data", (e) => {
    replay = e.detail.replay;
    draw();
  });
  CA.load("data/sphere.json")
    .then((data) => {
      atlas = data;
      indices = new Map(data.nodes.map((n, i) => [n.key, i]));
      by("world-states").textContent = CA.num(data.nodes.length);
      by("world-dead").textContent = data.nodes.filter((n) => n.dead).length;
      by("world-moves").textContent = CA.num(data.links.length);
      resize();
      sync();
    })
    .catch(() => {
      canvas.closest("figure").textContent = "State graph unavailable.";
    });
})();
