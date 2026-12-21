(() => {
  const root = document.documentElement;
  const theme = document.getElementById("theme-toggle");
  function sync() {
    const dark = root.dataset.theme === "dark";
    theme.setAttribute("aria-pressed", String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? "#151614" : "#f9f9f6";
    window.redrawAtlas?.();
  }
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("check-agent-theme", root.dataset.theme);
    } catch {}
    sync();
  });
  sync();

  const menu = document.getElementById("menu");
  const toggle = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    document.getElementById("links").classList.toggle("open", open);
  };
  menu.addEventListener("click", () => toggle(menu.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) toggle(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      toggle(false);
      menu.focus();
    }
  });
})();

// A single entrance per surface. Content stays in the document if motion is off.
(() => {
  if (!window.IntersectionObserver) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          target.classList.add("seen");
          observer.unobserve(target);
        }
    },
    { rootMargin: "0px 0px -4% 0px" },
  );
  const diagram = document.querySelector(".diagram");
  if (diagram)
    new IntersectionObserver(([entry]) => diagram.classList.toggle("in-frame", entry.isIntersecting)).observe(
      diagram,
    );
  const surfaces =
    ".rc-console, .ob-input-card, .diagram, .pf-stage-panels, .finding, .measures, .commands, .atlas .bezel, #pane-tasks";
  document.querySelectorAll(surfaces).forEach((el) => observer.observe(el));
})();
