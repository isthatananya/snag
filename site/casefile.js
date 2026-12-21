(() => {
  const compare = document.getElementById("chapter-compare"),
    details = document.getElementById("branch-details"),
    range = document.getElementById("rx-range");

  let data,
    draw,
    visible = false;
  function show(value) {
    visible = value;
    compare.setAttribute("aria-expanded", String(value));
    compare.textContent = value ? "Close comparison" : "Compare paths";
    details.hidden = !value;

    draw?.();
  }
  compare.addEventListener("click", () => {
    if (!data) return;
    if (visible) {
      show(false);
      return;
    }
    range.value = data.wrong_turn_step;
    range.dispatchEvent(new Event("input", { bubbles: true }));
    show(true);
  });
  document
    .querySelectorAll("[data-beat],#rx-play,#rx-jump")
    .forEach((b) => b.addEventListener("click", () => show(false), true));
  range.addEventListener("input", () => show(false), true);
  window.addEventListener(
    "check-agent-replay-data",
    ({ detail }) => {
      data = detail.replay;
      draw = detail.redraw;
      const wt = data.wrong_turn;
      for (const [id, rate, n] of [
        ["branch-win", wt.winners_rate, wt.winners_n],
        ["branch-loss", wt.losers_rate, wt.losers_n],
      ]) {
        document.getElementById(id).textContent = Math.round(rate * 100) + "% solved · " + n + " runs";
      }
    },
    { once: true },
  );
})();
