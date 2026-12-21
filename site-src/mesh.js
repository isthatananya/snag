import { PlaneGeometry } from "three/src/geometries/PlaneGeometry.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { Matrix4 } from "three/src/math/Matrix4.js";

// Render a shallow, grazing view of a Three.js surface with fine canvas strokes.
// No GPU context is required and the graph keeps its own independent projection.
const canvas = document.getElementById("surface");
const world = document.getElementById("world");
const ctx = canvas.getContext("2d");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const nx = 108,
  ny = 46;
const plane = new PlaneGeometry(2, 2, nx, ny);
const { position, normal } = plane.attributes;
const view = new Matrix4().makeRotationX(-1.22);
const sun = new Vector3(),
  vertex = new Vector3(),
  face = new Vector3();
const points = Array.from({ length: position.count }, () => new Vector3());
let width,
  height,
  time = 0,
  last = 0,
  frame,
  visible = false;
let pointer = 0,
  target = 0,
  lightY = 0,
  targetY = 0;
const { sin, cos } = Math;

function render() {
  const dark = document.documentElement.dataset.theme === "dark";
  const ink = dark ? "220,222,225" : "64,66,70";
  const silver = dark ? "249,250,251" : "255,255,255";
  ctx.clearRect(0, 0, width, height);
  const mobile = width <= 760;
  const t = time * 0.32;
  sun.set(-0.38 + 0.64 * pointer + 0.32 * sin(t), 0.62 + lightY * 0.35, 0.77).normalize();
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i);
    const swell = 0.26 * sin(4.55 * x + 1.5 * y + 0.56 * sin(t)) + 0.1 * cos(7 * x - 2.7 * y + t * 0.63);
    const ridge = 0.4 * cos(3.5 * x - 0.9 * y + 0.4 * cos(t * 0.73)) + 0.14 * sin(5 * y + 1.4 * x + t);
    const z = swell + ridge * 0.71 + 0.26 * x - 0.07 + 0.035 * pointer * cos(6 * x + 3 * y);
    position.setZ(i, z);
  }
  plane.computeVertexNormals();
  for (let i = 0; i < position.count; i++) {
    vertex.fromBufferAttribute(position, i).applyMatrix4(view);
    const light = face.fromBufferAttribute(normal, i).dot(sun);
    const x = vertex.x * 1.11 + 0.095 * sin(vertex.y * 3 - vertex.x + t * 0.7);
    points[i].set(((x + 1) * width) / 2, (0.75 - vertex.y * (mobile ? 0.35 : 0.54)) * height, light);
  }

  // Shade adjacent strips in batches, using the face normal to place the highlights.
  const strips = Array.from({ length: 14 }, () => new Path2D());
  const threads = new Path2D(),
    cross = new Path2D();
  for (let j = 0; j <= ny; j++) {
    for (let i = 0; i <= nx; i++) {
      const k = j * (nx + 1) + i;
      const a = points[k],
        b = points[k + 1],
        c = points[k + nx + 2],
        d = points[k + nx + 1];
      if (!i) threads.moveTo(a.x, a.y);
      else threads.lineTo(a.x, a.y);
      if (j === ny) continue;
      if (i % 2 === 0) {
        cross.moveTo(a.x, a.y);
        cross.lineTo(d.x, d.y);
      }
      if (i === nx) continue;
      const level = Math.max(0, Math.min(13, Math.round(13 * (a.z + b.z + c.z + d.z) * 0.25)));
      const path = strips[level];
      path.moveTo(a.x, a.y);
      path.lineTo(b.x, b.y);
      path.lineTo(c.x, c.y);
      path.lineTo(d.x, d.y);
      path.closePath();
    }
  }
  strips.forEach((path, i) => {
    const coef = i / 13;
    const lit = coef > 0.64;
    ctx.fillStyle =
      "rgba(" +
      (lit ? silver : ink) +
      "," +
      (lit ? (coef - 0.64) * (dark ? 0.24 : 1.45) : (0.64 - coef) * 0.15) +
      ")";
    ctx.fill(path);
  });
  const sheen = ctx.createLinearGradient(0, 0, width, 0);
  const crest = 0.63 + pointer * 0.14 + 0.09 * sin(t);
  sheen.addColorStop(0, "rgba(" + ink + ",.15)");
  sheen.addColorStop(crest - 0.22, "rgba(" + ink + ",.22)");
  sheen.addColorStop(crest, "rgba(" + ink + ",.08)");
  sheen.addColorStop(crest + 0.07, "rgba(" + ink + ",.23)");
  sheen.addColorStop(1, "rgba(" + ink + ",.21)");
  ctx.lineWidth = 0.77;
  ctx.strokeStyle = sheen;
  ctx.stroke(threads);
  ctx.lineWidth = 0.56;
  ctx.strokeStyle = "rgba(" + ink + ",.15)";
  ctx.stroke(cross);
  world.style.setProperty("--pool", crest * 100 + "%");
  world.style.setProperty("--glint", 48 + pointer * 24 + 9 * sin(t) + "%");
  world.style.setProperty("--shade", 5 - pointer * 9 + "%");
}
function resize() {
  width = document.documentElement.clientWidth;
  height = canvas.clientHeight;
  const dpr = Math.min(1.6, devicePixelRatio);
  canvas.style.width = width + "px";
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  render();
}
function update(now) {
  if (now - last >= 65) {
    time += Math.min(100, now - last) * 0.001;
    last = now;
    pointer += (target - pointer) * 0.19;
    lightY += (targetY - lightY) * 0.19;
    render();
  }
  frame = requestAnimationFrame(update);
}
function sync() {
  cancelAnimationFrame(frame);
  if (!visible || document.hidden) return;
  if (!reduce.matches) frame = requestAnimationFrame(update);
  else render();
}
world.addEventListener("pointermove", (e) => {
  if (reduce.matches || e.pointerType === "touch") return;
  target = (2 * e.clientX) / width - 1;
  targetY = (e.clientY - canvas.getBoundingClientRect().top) / height - 0.5;
});
world.addEventListener("pointerleave", () => {
  target = targetY = 0;
});
new ResizeObserver(resize).observe(world);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(world);
new MutationObserver(render).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});
document.addEventListener("visibilitychange", sync);
reduce.addEventListener("change", sync);
resize();
