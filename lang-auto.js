(() => {
  'use strict';
  if (location.pathname.endsWith('/index.html')) {
    try { history.replaceState(null, '', '/' + location.search + location.hash); } catch (e) {}
  }
  const LANG_KEY = 'eg_lang_pref';
  const THEME_KEY = 'eg_theme_pref';
  const VALID_LANGS = ['tr', 'en', 'ru'];

  function detectLang() {
    const params = new URLSearchParams(location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (VALID_LANGS.includes(q)) return q;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (VALID_LANGS.includes(saved)) return saved;
    } catch (e) {}
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(l => String(l).toLowerCase());
    if (langs.some(l => l.startsWith('ru') || l.startsWith('uk') || l.startsWith('be') || l.startsWith('kk'))) return 'ru';
    if (langs.some(l => l.startsWith('tr'))) return 'tr';
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul') return 'tr';
    } catch (e) {}
    return 'en';
  }

  function applyLang(lang, persist = false) {
    if (!VALID_LANGS.includes(lang)) lang = 'en';
    document.documentElement.lang = lang;
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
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

    // Update WhatsApp prefilled message for Russian / English / Turkish visitors
    const waMsg = lang === 'ru'
      ? 'Здравствуйте, Эмре! Пишу с вашего сайта emregunesdigital.com.tr.'
      : (lang === 'en'
        ? 'Hello Emre, I am reaching out from your website emregunesdigital.com.tr.'
        : 'Merhaba Emre Bey, web sitenizden ulaşıyorum.');
    document.querySelectorAll('a[href^="https://wa.me/905343503630?text="]').forEach(a => {
      a.href = 'https://wa.me/905343503630?text=' + encodeURIComponent(waMsg);
    });

    const langLabels = { tr: 'Türkçe', en: 'English', ru: 'Русский' };
    const othersMap = { tr: ['en', 'ru'], en: ['tr', 'ru'], ru: ['tr', 'en'] };
    const btn1 = document.getElementById('lang-btn-1');
    const btn2 = document.getElementById('lang-btn-2');
    if (btn1 && btn2) {
      const [l1, l2] = othersMap[lang] || ['en', 'ru'];
      btn1.textContent = langLabels[l1];
      btn1.dataset.targetLang = l1;
      btn1.setAttribute('aria-label', langLabels[l1]);
      btn2.textContent = langLabels[l2];
      btn2.dataset.targetLang = l2;
      btn2.setAttribute('aria-label', langLabels[l2]);
    }

    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      const nextMap = { tr: 'en', en: 'ru', ru: 'tr' };
      const labelMap = { tr: 'EN · RU', en: 'RU · Русский', ru: 'TR · Türkçe' };
      langBtn.textContent = labelMap[lang];
      langBtn.removeAttribute('aria-label');
      langBtn.dataset.nextLang = nextMap[lang];
    }
    const titleMap = {
      tr: 'Emre Güneş Digital | Yazılım Geliştirici & Dijital Reklam Uzmanı',
      en: 'Emre Güneş Digital | Software Developer & Digital Advertising Specialist',
      ru: 'Emre Güneş Digital | Разработка сайтов, IT-решения, AI и реклама в Аланье и по всему миру'
    };
    document.title = titleMap[lang];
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

    const params = new URLSearchParams(location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    const initialLang = detectLang();
    applyLang(initialLang, VALID_LANGS.includes(qLang));

    const btn1 = document.getElementById('lang-btn-1');
    const btn2 = document.getElementById('lang-btn-2');
    [btn1, btn2].forEach(b => {
      if (b) {
        b.addEventListener('click', () => {
          applyLang(b.dataset.targetLang || 'en', true);
        });
      }
    });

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
