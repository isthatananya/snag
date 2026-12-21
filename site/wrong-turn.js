(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const range = by('rx-range'), panel = by('rx-event');
  const fmt = n => String(n).padStart(2,'0');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let replay, redraw, active = Number(range.value), playing = false, timer;
  const firstSteps = ['Start', 'List files', 'List files', 'Read install.py', 'Edit rejected', 'Edit install.py', 'Create test_install.py', 'Edit test_install.py', 'Run test_install.py'];
  const verbs = { search:'List files', view:'Read a file', edit:'Edit source', create:'Create a file', edit_test:'Edit a test', run_repro:'Run a script', run_tests:'Run tests', other:'Run a shell command', submit:'Submit' };
  const x = i => 570 * (i - 1) / (replay.steps.length - 2);
  const y = rate => 52 - 53 * rate;
  const title = i => {
    const state = replay.steps[i].state.split('|');
    return firstSteps[i] || (state[2] === 'X1' && state[1] === 'edit' ? 'Edit rejected' : verbs[state[1]] || 'Agent action');
  };
  function render(i, user = false) {
    if (!replay) return;
    const was = active;
    const steps = replay.steps, row = steps[i];
    const warning = i === replay.first_red_step;
    active = i; range.value = i;
    const count = steps.length - 1;
    const label = title(i);
    by('rx-moment').textContent = 'Step ' + fmt(i) + (warning ? ' · First warning' : '');
    by('rx-action').textContent = label;
    by('rx-count').textContent = row.n ? row.k + ' / ' + row.n : 'No matches';
    document.querySelector('.rx-score span').hidden = !row.n;
    by('rx-context').textContent = warning
      ? 'The edit introduced a syntax error. The agent kept going for ' + replay.steps_after_red + ' more steps.'
      : i === replay.wrong_turn_step ? 'From here, ' + Math.round(replay.wrong_turn.winners_rate * 100) + '% of runs that made a successful edit went on to solve the task.'
      : i > replay.first_red_step ? (i === count ? 'The run ended without solving the task.' : 'This is what the agent did after the first warning.')
      : 'Success counts compare other runs on the same task.';
    panel.dataset.phase = warning ? 'warning' : 'normal';
    if (active !== was) {
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        by('rx-count').animate([{opacity:.6, translate:'0 3px'}, {opacity:1, translate:'0 0'}], {duration:180, easing:'ease-out'});
      }
      panel.dataset.hit = 'false';
      if (warning && !reducedMotion) requestAnimationFrame(() => { if (active === i) panel.dataset.hit = 'true'; });
    }
    by('rx-cursor').setAttribute('d', 'M' + x(i) + ' 1V58');
    by('rx-point').setAttribute('cx', x(i));
    by('rx-point').setAttribute('cy', y(row.rate ?? 0));
    by('rx-point').style.visibility = row.rate == null ? 'hidden' : 'visible';
    by('rx-point').classList.toggle('warning', warning);
    by('rx-cursor').classList.toggle('warning', warning);
    by('rx-counter').firstChild.nodeValue = fmt(i);
    range.setAttribute('aria-valuetext', 'Step ' + i + ' of ' + count + ': ' + label);
    if (user || warning && was !== i) by('rx-announcer').textContent = range.getAttribute('aria-valuetext') + (row.n ? '. ' + row.k + ' of ' + row.n + ' other runs solved the task.' : '');
    const pin = by('pin');
    pin.firstElementChild.textContent = fmt(i);
    pin.lastElementChild.textContent = label;
    pin.classList.toggle('warning', warning);
    by('ticks').style.setProperty('--played', ((i - 1) / (count - 1) * 100) + '%');
    redraw?.();
  }
  function pause() {
    clearTimeout(timer); playing = false;
    by('rx-play').setAttribute('aria-label','Play replay');
    by('rx-play-label').textContent = 'Play';
    by('rx-play-icon').textContent = '▶';
  }
  function tick() {
    if (!playing) return;
    if (active >= replay.steps.length - 1) { pause(); return; }
    render(active + 1);
    timer = setTimeout(tick, active === replay.first_red_step ? 2450 : 850);
  }
  by('rx-play').addEventListener('click', () => {
    if (!replay) return;
    if (playing) { pause(); return; }
    if (active === replay.first_red_step || active >= replay.steps.length - 1) render(1, true);
    playing = true;
    by('rx-play').setAttribute('aria-label','Pause replay');
    by('rx-play-label').textContent = 'Pause';
    by('rx-play-icon').textContent = 'Ⅱ';
    timer = setTimeout(tick, 850);
  });
  range.addEventListener('input', () => { pause(); render(Number(range.value), true); });
  by('rx-jump').addEventListener('click', () => { if (replay) { pause(); render(replay.first_red_step, true); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
  window.addEventListener('check-agent-replay-data', ({ detail }) => {
    replay = detail.replay; redraw = detail.redraw;
    range.max = replay.steps.length - 1;
    for (let i = 1; i < replay.steps.length; i++) {
      const tick = document.createElement('span');
      if (i === replay.first_red_step) tick.className = 'warning';
      by('ticks').append(tick);
    }
    let d = '', connect = false;
    for (let i = 1; i < replay.steps.length; i++) {
      const rate = replay.steps[i].rate;
      if (rate == null) { connect = false; continue; }
      // A single measured step between two gaps needs a point of its own.
      if (!connect && replay.steps[i+1]?.rate == null) {
        const marker = document.createElementNS('http://www.w3.org/2000/svg','circle');
        marker.setAttribute('cx', x(i));
        marker.setAttribute('cy', y(rate));
        marker.setAttribute('r', '.25');
        marker.setAttribute('class', 'isolated');
        by('rx-line').after(marker);
      }
      d += (connect ? 'L' : 'M') + x(i).toFixed(2) + ' ' + y(rate).toFixed(2) + ' ';
      connect = true;
    }
    by('rx-line').setAttribute('d',d);
    render(replay.first_red_step);
  }, { once:true });

})();
