(() => {
  // Use the existing range input as the single source of truth for the replay.
  const chart = document.querySelector("#rc-trace");
  const range = document.querySelector("#rx-range");
  const hint = document.createElement("span");
  hint.className = "chart-hint";
  hint.hidden = true;
  hint.setAttribute("aria-hidden", "true");
  chart.after(hint);
  window.addEventListener(
    "check-agent-replay-data",
    ({ detail: { replay } }) => {
      const last = replay.steps.length - 1;
      function nearest(e) {
        const rect = chart.getBoundingClientRect();
        const step = 1 + Math.round(((last - 1) * (e.clientX - rect.left)) / rect.width);
        return Math.min(last, Math.max(1, step));
      }
      chart.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const step = nearest(e);
        const { rate } = replay.steps[step];
        const x = ((step - 1) / (last - 1)) * 100;
        hint.style.left = "clamp(58px," + x + "%,100% - 58px)";
        hint.style.top = ((56 - (rate ?? 0) * 53) / 64) * 100 + "%";
        hint.style.marginTop = "-12px";
        hint.textContent = "Step " + step + " · " + (rate == null ? "N/A" : CA.pct(rate));
        hint.hidden = false;
      });
      chart.addEventListener("pointerleave", () => (hint.hidden = true));
      chart.addEventListener("click", (e) => {
        hint.hidden = true;
        range.value = nearest(e);
        range.dispatchEvent(new Event("input", { bubbles: true }));
      });
    },
    { once: true },
  );

  // Keep the native details fallback until config.js has expanded the launch template.
  document.addEventListener(
    "DOMContentLoaded",
    () => {
      const group = document.querySelector(".commands");
      const tabs = document.createElement("div");
      tabs.className = "command-picker";
      tabs.setAttribute("role", "tablist");
      tabs.setAttribute("aria-label", "Integrations");
      const entries = [...group.querySelectorAll("details")].map((details, i) => {
        const tab = document.createElement("button");
        tab.textContent = details.querySelector("summary").textContent;
        tab.type = "button";
        tab.id = "cmd-tab-" + i;
        tab.setAttribute("role", "tab");
        const panel = document.createElement("div");
        panel.id = "cmd-panel-" + i;
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", tab.id);
        tab.setAttribute("aria-controls", panel.id);
        const pre = details.querySelector("pre");
        const line = document.createElement("div");
        line.className = "command-line" + (pre.textContent.startsWith("env.") ? " python" : "");
        const copy = document.createElement("button");
        const symbol =
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2"/></svg>';
        copy.innerHTML = symbol;
        copy.type = "button";
        copy.setAttribute("aria-label", "Copy " + tab.textContent + " command");
        copy.setAttribute("aria-live", "polite");
        let reset;
        copy.addEventListener("click", async () => {
          clearTimeout(reset);
          try {
            await navigator.clipboard.writeText(pre.textContent);
            copy.textContent = "Copied";
          } catch {
            const selection = getSelection();
            selection.selectAllChildren(pre);
            copy.textContent = "Selected";
          }
          copy.setAttribute("aria-label", copy.textContent);
          reset = setTimeout(() => {
            copy.innerHTML = symbol;
            copy.setAttribute("aria-label", "Copy " + tab.textContent + " command");
          }, 1600);
        });
        line.append(pre, copy);
        panel.append(line, ...details.querySelectorAll(":scope > p,:scope > a"));
        tabs.append(tab);
        details.replaceWith(panel);
        tab.addEventListener("click", () => select(i));
        return { tab, panel };
      });
      group.prepend(tabs);
      function select(n) {
        entries.forEach(({ tab, panel }, i) => {
          tab.tabIndex = i === n ? 0 : -1;
          tab.setAttribute("aria-selected", String(n === i));
          panel.hidden = n !== i;
        });
      }
      tabs.addEventListener("keydown", (e) => {
        const pos = entries.findIndex(({ tab }) => tab === e.target);
        const len = entries.length;
        const next = { ArrowRight: (pos + 1) % len, ArrowLeft: (pos + len - 1) % len, Home: 0, End: len - 1 }[
          e.key
        ];
        if (next == null) return;
        e.preventDefault();
        select(next);
        entries[next].tab.focus();
      });
      select(0);
    },
    { once: true },
  );
})();
