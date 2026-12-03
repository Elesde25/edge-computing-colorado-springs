(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-edge-motion-toggle]');
  if (!toggle) return;
  const state = toggle.querySelector('span');
  const key = 'edge-computing:rainbow-motion';

  const accents = document.querySelectorAll(
    'a[href]:not(.brand, .skip, .skip-link), button.btn'
  );
  accents.forEach((accent, index) => {
    accent.dataset.edgePhase = String(index % 7);
  });

  let paused = false;
  try { paused = localStorage.getItem(key) === 'paused'; } catch { /* storage optional */ }

  function render() {
    root.dataset.edgeMotion = paused ? 'paused' : 'running';
    toggle.setAttribute('aria-pressed', String(!paused));
    state.textContent = paused ? 'off' : 'on';
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    render();
    try { localStorage.setItem(key, paused ? 'paused' : 'running'); } catch { /* storage optional */ }
  });

  render();
  toggle.hidden = false;
})();
