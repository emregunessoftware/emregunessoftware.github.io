(() => {
  'use strict';
  if (location.pathname.endsWith('/index.html')) {
    try { history.replaceState(null, '', '/' + location.search + location.hash); } catch (e) {}
  }
  const LANG_KEY = 'eg_lang_pref';
  const THEME_KEY = 'eg_theme_pref';

  function detectLang() {
    const params = new URLSearchParams(location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'tr') return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'tr') return saved;
    } catch (e) {}
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(l => String(l).toLowerCase());
    if (langs.some(l => l.startsWith('tr'))) return 'tr';
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul') return 'tr';
    } catch (e) {}
    return 'en';
  }

  function applyLang(lang, persist = false) {
    document.documentElement.lang = lang;
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.tr;
    });
    document.querySelectorAll('[data-tr-html][data-en-html]').forEach(el => {
      el.innerHTML = lang === 'en' ? el.dataset.enHtml : el.dataset.trHtml;
    });
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.textContent = lang === 'en' ? 'TR · Türkçe' : 'EN · English';
      langBtn.removeAttribute('aria-label');
      langBtn.dataset.nextLang = lang === 'en' ? 'tr' : 'en';
    }
    document.title = lang === 'en'
      ? 'Emre Güneş Digital | Software Developer & Digital Advertising Specialist'
      : 'Emre Güneş Digital | Yazılım Geliştirici & Dijital Reklam Uzmanı';
    document.dispatchEvent(new Event('languagechange'));
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      const isDark = theme === 'dark';
      themeBtn.textContent = isDark ? '☀️' : '🌙';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Açık tema / Light mode' : 'Koyu tema / Dark mode');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    let savedTheme = 'light';
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'dark' || t === 'light') savedTheme = t;
    } catch (e) {}
    applyTheme(savedTheme, false);
    applyLang(detectLang(), false);

    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        applyLang(langBtn.dataset.nextLang || 'en', true);
      });
    }
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(cur, true);
      });
    }

    // Zoomable profile photo lightbox
    const lightbox = document.getElementById('photo-lightbox');
    if (lightbox) {
      const closeBtn = lightbox.querySelector('.photo-lightbox-close');
      const openBox = () => lightbox.classList.add('is-open');
      const closeBox = () => lightbox.classList.remove('is-open');
      document.querySelectorAll('.avatar-zoom-trigger').forEach(el => {
        el.addEventListener('click', e => { e.preventDefault(); openBox(); });
      });
      if (closeBtn) closeBtn.addEventListener('click', closeBox);
      lightbox.addEventListener('click', e => { if (e.target === lightbox) closeBox(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });
    }
  });
})();
