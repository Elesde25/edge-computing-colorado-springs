(() => {
  const menus = document.querySelectorAll('.nav-menu');
  if (!menus.length) return;

  function closeOthers(except) {
    menus.forEach(menu => {
      if (menu !== except) menu.open = false;
    });
  }

  menus.forEach(menu => {
    const summary = menu.querySelector('summary');
    menu.addEventListener('toggle', () => {
      if (menu.open) closeOthers(menu);
    });
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        menu.open = false;
        summary?.focus();
      }
    });
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => { menu.open = false; });
    });
  });

  document.addEventListener('click', event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });

  document.addEventListener('focusin', event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });
})();
