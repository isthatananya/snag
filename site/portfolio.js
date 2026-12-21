(() => {
  const diagram = document.querySelector(".ob-node-controls");
  const tabs = [...diagram.querySelectorAll("[role=tab]")];
  function select(n, focus = false) {
    tabs.forEach((tab, i) => {
      const picked = i === n;
      tab.tabIndex = picked ? 0 : -1;
      tab.setAttribute("aria-selected", String(picked));
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !picked;
    });
    if (focus) tabs[n].focus();
  }
  tabs.forEach((tab, i) => tab.addEventListener("click", () => select(i)));
  diagram.addEventListener("keydown", (e) => {
    const pos = tabs.indexOf(e.target);
    const prev = (pos + tabs.length - 1) % tabs.length,
      next = (pos + 1) % tabs.length;
    const keys = {
      ArrowDown: next,
      ArrowRight: next,
      ArrowUp: prev,
      ArrowLeft: prev,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(keys, e.key)) return;
    e.preventDefault();
    select(keys[e.key], true);
  });
  document.getElementById("pf-open-evidence").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("hero-sample").click();
  });
})();
