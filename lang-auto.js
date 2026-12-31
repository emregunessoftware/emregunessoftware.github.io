(() => {
  'use strict';
  const STORAGE_KEY = 'eg_lang_pref';

  function detectLang() {
    const params = new URLSearchParams(location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'tr') return q;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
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
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
    document.querySelectorAll('[data-tr][data-en]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.en : el.dataset.tr;
    });
    document.querySelectorAll('[data-tr-html][data-en-html]').forEach(el => {
      el.innerHTML = lang === 'en' ? el.dataset.enHtml : el.dataset.trHtml;
    });
    document.querySelectorAll('.language-switch a[data-language]').forEach(a => {
      a.setAttribute('aria-current', String(a.dataset.language === lang));
    });
    document.title = lang === 'en'
      ? 'Emre Güneş Digital | Software, Web Design, AI & Digital Advertising'
      : 'Emre Güneş Digital | Yazılım, Web Tasarım, Yapay Zeka ve Dijital Reklam';
    document.dispatchEvent(new Event('languagechange'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const initial = detectLang();
    applyLang(initial, false);
    document.querySelectorAll('.language-switch a[data-language]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        applyLang(link.dataset.language, true);
      });
    });
  });
})();
