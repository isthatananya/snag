// Each block represents one step. Both rows use the same scale and warning origin.
window.addEventListener(
  "findings-ready",
  ({ detail: { median, example } }) => {
    const length = Math.max(median, example);
    for (const [id, count] of [
      ["median", median],
      ["example", example],
    ]) {
      const strip = document.getElementById(id + "-strip");
      const steps = Array.from({ length }, (_, i) => {
        const tick = document.createElement("i");
        tick.classList.toggle("empty", i >= count);
        tick.style.setProperty("--i", i);
        return tick;
      });
      strip.replaceChildren(...steps);
      document.getElementById(id + "-label").textContent = count + (count === 1 ? " step" : " steps");
    }
    document.querySelectorAll(".measures>div").forEach((row) => {
      row.querySelector("i").style.width = row.querySelector("dt").textContent;
    });
  },
  { once: true },
);
