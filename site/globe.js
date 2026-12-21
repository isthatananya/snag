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
    const points = atlas.nodes.map((n) => project(n.xyz));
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
      last = now;
      draw();
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (atlas && visible && !document.hidden && !motion.matches && !manual) frame = requestAnimationFrame(animate);
  }
  canvas.addEventListener("pointerdown", (e) => {
    manual = true;
    sync();
    pointer = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointer) return;
    yaw += (e.clientX - pointer[0]) / radius;
    pitch += (e.clientY - pointer[1]) / radius;
    pointer = [e.clientX, e.clientY];
    draw();
  });
  canvas.addEventListener("lostpointercapture", () => (pointer = null));
  canvas.addEventListener("keydown", (e) => {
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
  window.redrawAtlas = draw;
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
