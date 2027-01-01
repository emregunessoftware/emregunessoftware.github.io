(() => {
  'use strict';
  const button = document.querySelector('.burger');
  const menu = document.querySelector('.menu');
  if (!button || !menu) return;
  const narrow = matchMedia('(max-width: 900px)');

  const LABELS = {
    tr: { open: 'Menüyü aç', close: 'Menüyü kapat' },
    en: { open: 'Open menu', close: 'Close menu' },
    ru: { open: 'Открыть меню', close: 'Закрыть меню' }
  };

  function labelFor(open) {
    const lang = (document.documentElement.lang || 'tr').toLowerCase();
    const set = LABELS[lang] || LABELS.tr;
    return open ? set.close : set.open;
  }

  function getMenuLinks() {
    return [...menu.querySelectorAll('a[href]')].filter(a => a.offsetParent !== null);
  }

  function setOpen(open, restoreFocus = false, focusFirst = false) {
    const wasOpen = menu.classList.contains('is-open');
    menu.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', labelFor(open));
    if (open && focusFirst) {
      const links = getMenuLinks();
      if (links.length) links[0].focus({ preventScroll: true });
    }
    if (!open && wasOpen && restoreFocus) {
      button.focus({ preventScroll: true });
    }
  }

  button.addEventListener('click', e => {
    e.stopPropagation();
    const opening = !menu.classList.contains('is-open');
    // Keyboard activation (detail === 0) moves focus right into first menu link
    setOpen(opening, false, opening && e.detail === 0);
  });

  // Because <ul id="site-menu"> precedes .burger in DOM, redirect Tab from .burger into open menu
  button.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey && menu.classList.contains('is-open')) {
      const links = getMenuLinks();
      if (links.length) {
        e.preventDefault();
        links[0].focus({ preventScroll: true });
      }
    }
  });

  menu.addEventListener('keydown', e => {
    if (!menu.classList.contains('is-open') || e.key !== 'Tab') return;
    const links = getMenuLinks();
    if (!links.length) return;
    if (e.shiftKey && document.activeElement === links[0]) {
      e.preventDefault();
      button.focus({ preventScroll: true });
    } else if (!e.shiftKey && document.activeElement === links[links.length - 1]) {
      e.preventDefault();
      button.focus({ preventScroll: true });
    }
  });

  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', e => {
    if (menu.classList.contains('is-open') && !menu.contains(e.target) && !button.contains(e.target)) {
      setOpen(false);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false, true);
    }
  });
  narrow.addEventListener('change', () => setOpen(false));
  window.addEventListener('orientationchange', () => setOpen(false));
  document.addEventListener('languagechange', () => {
    button.setAttribute('aria-label', labelFor(menu.classList.contains('is-open')));
  });
})();
