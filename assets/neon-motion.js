(() => {
  const root = document.documentElement;

  const accents = document.querySelectorAll(
    'a[href]:not(.brand, .skip, .skip-link), button.btn'
  );
  accents.forEach((accent, index) => {
    accent.dataset.edgePhase = String(index % 7);
  });

  root.dataset.edgeMotion = 'running';
})();
