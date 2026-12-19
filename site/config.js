// Launch copy is enabled. Source links use REPO_URL.
window.CA_CONFIG = {
  LAUNCHED: true,
  REPO_URL: "https://github.com/isthatananya/snag",
};
(function () {
  const C = window.CA_CONFIG;
  function apply() {
    document.querySelectorAll("a[data-source]").forEach((a) => {
      a.href = C.REPO_URL;
      a.textContent = a.dataset.source;
    });
    document.querySelectorAll("[data-launch]").forEach((el) => {
      if (el.tagName === "TEMPLATE") { if (C.LAUNCHED) el.replaceWith(el.content.cloneNode(true)); else el.remove(); }
      else if (!C.LAUNCHED) el.remove();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})();
