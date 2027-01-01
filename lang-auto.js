(() => {
  'use strict';
  if (location.pathname.endsWith('/index.html')) {
    try { history.replaceState(null, '', '/' + location.search + location.hash); } catch (e) {}
  }
  const LANG_KEY = 'eg_lang_pref';
  const THEME_KEY = 'eg_theme_pref';
  const VALID_LANGS = ['tr', 'en', 'ru'];
  const originalTitle = document.title;

  function detectLang() {
    // 1. Explicit URL parameter ?lang=tr|en|ru
    const params = new URLSearchParams(location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.includes(q)) return q;

    // 2. Explicit saved user preference
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (VALID_LANGS.includes(saved)) return saved;
    } catch (e) {}

    // 3. First supported browser language (never map uk/be/kk to ru)
    const rawLangs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
    for (const l of rawLangs) {
      const code = String(l || '').toLowerCase().split('-')[0];
      if (VALID_LANGS.includes(code)) return code;
    }
    return 'tr';
  }

  function getSavedTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch (e) {}
    return null;
  }

  function resolveInitialTheme() {
    const saved = getSavedTheme();
    if (saved) return saved;
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
    } catch (e) {}
    return 'light';
  }

  // Apply theme before first paint
  document.documentElement.setAttribute('data-theme', resolveInitialTheme());

  const THEME_LABELS = {
    tr: { dark: 'Açık temaya geç', light: 'Koyu temaya geç' },
    en: { dark: 'Switch to light theme', light: 'Switch to dark theme' },
    ru: { dark: 'Переключить на светлую тему', light: 'Переключить на тёмную тему' }
  };

  function updateThemeButton(theme) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (!themeBtn) return;
    const isDark = theme === 'dark';
    const lang = VALID_LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : 'tr';
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute('aria-label', isDark ? THEME_LABELS[lang].dark : THEME_LABELS[lang].light);
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    updateThemeButton(theme);
  }

  function syncUrlLang(lang) {
    try {
      const u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) {}
  }

  function syncInternalLinks(lang) {
    document.querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('javascript:')) return;
      if (/^https?:\/\//i.test(raw) && !raw.startsWith(location.origin)) return;
      try {
        const u = new URL(raw, location.href);
        if (u.origin !== location.origin) return;
        if (u.pathname === '/' || u.pathname.endsWith('.html')) {
          u.searchParams.set('lang', lang);
          a.setAttribute('href', u.pathname + u.search + u.hash);
        }
      } catch (e) {}
    });
  }

  function ensureUniformLangSwitcher() {
    const navCta = document.querySelector('.nav-cta');
    if (!navCta) return null;
    let group = navCta.querySelector('.lang-segmented');
    if (group) return group;

    // Remove legacy language controls inside .nav-cta so every page has one identical TR / EN / RU control
    navCta.querySelectorAll('.lang-switch-group, #lang-toggle-btn, #lang-btn-1, #lang-btn-2').forEach(el => el.remove());

    group = document.createElement('div');
    group.className = 'lang-segmented';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Language');

    const fullNames = { tr: 'Türkçe', en: 'English', ru: 'Русский' };
    VALID_LANGS.forEach(code => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lang-seg-btn';
      btn.dataset.lang = code;
      btn.textContent = code.toUpperCase();
      btn.setAttribute('aria-label', fullNames[code]);
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => applyLang(code, true, true));
      group.appendChild(btn);
    });

    const themeBtn = navCta.querySelector('#theme-toggle-btn');
    if (themeBtn) {
      navCta.insertBefore(group, themeBtn);
    } else {
      navCta.prepend(group);
    }
    return group;
  }

  function updateSwitcherState(lang) {
    document.querySelectorAll('.lang-segmented .lang-seg-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      if (active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });
  }

  function applyLang(lang, persist = false, updateUrl = false) {
    if (!VALID_LANGS.includes(lang)) lang = 'en';
    document.documentElement.lang = lang;
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    }
    if (updateUrl) {
      syncUrlLang(lang);
    }

    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
      if (lang === 'ru' && el.dataset.ru !== undefined) {
        el.textContent = el.dataset.ru;
      } else if (lang === 'en') {
        el.textContent = el.dataset.en;
      } else {
        el.textContent = el.dataset.tr;
      }
    });

    document.querySelectorAll('[data-tr-html][data-en-html]').forEach(el => {
      if (lang === 'ru' && el.dataset.ruHtml !== undefined) {
        el.innerHTML = el.dataset.ruHtml;
      } else if (lang === 'en') {
        el.innerHTML = el.dataset.enHtml;
      } else {
        el.innerHTML = el.dataset.trHtml;
      }
    });

    document.querySelectorAll('[data-placeholder-tr][data-placeholder-en]').forEach(el => {
      if (lang === 'ru' && el.dataset.placeholderRu !== undefined) {
        el.setAttribute('placeholder', el.dataset.placeholderRu);
      } else if (lang === 'en') {
        el.setAttribute('placeholder', el.dataset.placeholderEn);
      } else {
        el.setAttribute('placeholder', el.dataset.placeholderTr);
      }
    });

    // Update WhatsApp prefilled links for TR / EN / RU
    const waMsg = lang === 'ru'
      ? 'Здравствуйте, Эмре! Пишу с вашего сайта emregunesdigital.com.tr.'
      : (lang === 'en'
        ? 'Hello Emre, I am reaching out from your website emregunesdigital.com.tr.'
        : 'Merhaba Emre Bey, web sitenizden ulaşıyorum.');
    document.querySelectorAll('a[href^="https://wa.me/905343503630?text="]').forEach(a => {
      if (a.id === 'wa-send') return; // teklif-formu.js manages #wa-send
      a.href = 'https://wa.me/905343503630?text=' + encodeURIComponent(waMsg);
    });

    // Preserve unique per-page <title>
    const titleEl = document.querySelector('title');
    if (titleEl && (titleEl.dataset.tr || titleEl.dataset.en || titleEl.dataset.ru)) {
      const localizedTitle = lang === 'ru'
        ? (titleEl.dataset.ru || titleEl.dataset.en || originalTitle)
        : (lang === 'en' ? (titleEl.dataset.en || originalTitle) : (titleEl.dataset.tr || originalTitle));
      document.title = localizedTitle;
    } else if (location.pathname === '/' || location.pathname === '/index.html') {
      const homeTitleMap = {
        tr: 'Emre Güneş Digital | Yazılım Geliştirici & Dijital Reklam Uzmanı',
        en: 'Emre Güneş Digital | Software Developer & Digital Advertising Specialist',
        ru: 'Emre Güneş Digital | Разработка сайтов, IT-решения и реклама в Google и Instagram'
      };
      document.title = homeTitleMap[lang];
    } else {
      document.title = originalTitle;
    }

    ensureUniformLangSwitcher();
    updateSwitcherState(lang);
    syncInternalLinks(lang);
    updateThemeButton(document.documentElement.getAttribute('data-theme') || 'light');
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
  }

  window.egApplyLang = applyLang;

  // Follow OS theme changes when user has not explicitly picked one
  try {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', e => {
        if (!getSavedTheme()) applyTheme(e.matches ? 'dark' : 'light', false);
      });
    }
  } catch (e) {}

  function init() {
    applyTheme(resolveInitialTheme(), false);
    ensureUniformLangSwitcher();

    const params = new URLSearchParams(location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    const initialLang = detectLang();
    applyLang(initialLang, VALID_LANGS.includes(qLang), false);

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn && !themeBtn.dataset.egBound) {
      themeBtn.dataset.egBound = '1';
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(cur, true);
      });
    }

    // Zoomable profile photo lightbox with focus return
    const lightbox = document.getElementById('photo-lightbox');
    if (lightbox && !lightbox.dataset.egBound) {
      lightbox.dataset.egBound = '1';
      const closeBtn = lightbox.querySelector('.photo-lightbox-close');
      let lastTrigger = null;
      const openBox = (trigger) => {
        lastTrigger = trigger || document.activeElement;
        lightbox.classList.add('is-open');
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      };
      const closeBox = () => {
        if (!lightbox.classList.contains('is-open')) return;
        lightbox.classList.remove('is-open');
        if (lastTrigger && typeof lastTrigger.focus === 'function') {
          lastTrigger.focus({ preventScroll: true });
        }
      };
      document.querySelectorAll('.avatar-zoom-trigger').forEach(el => {
        el.addEventListener('click', e => { e.preventDefault(); openBox(el); });
      });
      if (closeBtn) closeBtn.addEventListener('click', closeBox);
      lightbox.addEventListener('click', e => { if (e.target === lightbox) closeBox(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
  // Keep language synced on browser back/forward (bfcache)
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) applyLang(detectLang(), false, false);
  });
  window.addEventListener('popstate', () => applyLang(detectLang(), false, false));
})();
