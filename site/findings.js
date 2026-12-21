(() => {
  function render() {
    const count = Number(document.getElementById("ev-3").textContent);
    const rings = Array.from({ length: count + 1 }, (_, i) => {
      const f = i / count;
      const x = 92 + 417 * f;
      const y = 175 - 64 * f + 18 * Math.sin(f * Math.PI * 2);
      const angle = 16 + 14 * Math.sin(f * Math.PI * 1.3);
      const rx = 54 - 21 * Math.sin(f * Math.PI);
      const ry = 103 - 16 * Math.sin(f * Math.PI);
      // The leading orange plane marks the warning and isn't counted as a step.
      return `<g transform="translate(${x} ${y}) rotate(${angle})">
        <g class="layer" style="--delay:${i * 48}ms">
          <ellipse rx="${rx}" ry="${ry}" fill="url(#${i ? "glass" : "alert"})" stroke="${i ? "url(#rim)" : "#ff6631"}" stroke-width="${i ? 1.35 : 2.6}"/>
          <ellipse rx="${rx - 3}" ry="${ry - 3}" fill="none" stroke="${i ? "white" : "#ff7749"}" stroke-opacity="${i ? 0.11 : 0.6}"/>
          <circle r="${i ? 2.4 : 5}" fill="${i ? "#dedfe0" : "#ff6734"}"/>
        </g></g>`;
    });
    document.getElementById("step-stack").innerHTML = `
    <defs>
      <linearGradient id="glass" x1="0" y1="0" x2=".86" y2="1">
        <stop stop-color="#f5f7fa" stop-opacity=".32"/><stop offset=".4" stop-color="#252625" stop-opacity=".2"/>
        <stop offset=".8" stop-color="#c9ccce" stop-opacity=".045"/><stop offset="1" stop-color="#e1e3e5" stop-opacity=".26"/>
      </linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2="1" y2=".7">
        <stop stop-color="#eee"/><stop offset=".43" stop-color="#ccc" stop-opacity=".32"/>
        <stop offset=".78" stop-color="#eceef1"/><stop offset="1" stop-color="#888"/>
      </linearGradient>
      <linearGradient id="alert" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="#ff5a19" stop-opacity=".7"/><stop offset=".6" stop-color="#ff4d10" stop-opacity=".16"/>
        <stop offset="1" stop-color="#ff5a19" stop-opacity=".5"/>
      </linearGradient>
    </defs>
    ${rings.reverse().join("")}`;
    document.querySelectorAll(".measures>div").forEach((row) => {
      row.querySelector("i").style.width = row.querySelector("dt").textContent;
    });
  }
  window.addEventListener("findings-ready", render, { once: true });
})();
