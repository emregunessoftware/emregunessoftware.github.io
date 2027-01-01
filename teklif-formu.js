(() => {
  'use strict';
  const form = document.getElementById('quoteForm');
  if (!form) return;
  const steps = [...form.querySelectorAll('.step')];
  const bar = document.getElementById('bar');
  const progress = form.querySelector('.progress');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const nav = document.getElementById('nav');
  const successBox = form.querySelector('.success');
  const summaryEl = document.getElementById('quote-summary');
  const waSend = document.getElementById('wa-send');
  const mailSend = document.getElementById('mail-send');

  let cur = 1;
  // Store stable canonical IDs so changing language never loses selections or leaks Turkish into EN/RU summaries
  const data = { hizmetler: [], musteri_tipi: '', zaman: '', detay: '', ad: '', telefon: '', email: '', sirket: '' };
  const getLang = () => {
    const l = (document.documentElement.lang || 'tr').toLowerCase();
    return l === 'en' || l === 'ru' ? l : 'tr';
  };

  const I18N = {
    tr: {
      continueBtn: 'Devam →',
      prepareBtn: 'Özeti Hazırla ✓',
      header: 'YENİ PROJE TALEBİ — EMRE GÜNEŞ DIGITAL',
      services: 'Hizmetler',
      businessType: 'İşletme Tipi',
      timeline: 'Zamanlama',
      name: 'Ad Soyad',
      phone: 'Telefon / WhatsApp',
      company: 'İşletme / Marka',
      email: 'E-posta',
      notes: 'Proje Notu',
      mailSubject: 'Proje Talebi',
      errStep1: 'Lütfen en az bir hizmet seçin.',
      errStep2: 'Lütfen işletme tipi ve zamanlama seçin.',
      errName: 'Lütfen en az 2 karakterlik ad soyad girin.',
      errPhone: 'Lütfen geçerli bir telefon numarası girin (en az 7 rakam, harf içermemeli).',
      errEmail: 'Lütfen geçerli bir e-posta adresi girin veya boş bırakın.'
    },
    en: {
      continueBtn: 'Continue →',
      prepareBtn: 'Prepare Summary ✓',
      header: 'NEW PROJECT REQUEST — EMRE GÜNEŞ DIGITAL',
      services: 'Services',
      businessType: 'Business Type',
      timeline: 'Timeline',
      name: 'Full Name',
      phone: 'Phone / WhatsApp',
      company: 'Company / Brand',
      email: 'Email',
      notes: 'Project Notes',
      mailSubject: 'Project Request',
      errStep1: 'Please choose at least one service.',
      errStep2: 'Please select business type and timeline.',
      errName: 'Please enter your full name (at least 2 characters).',
      errPhone: 'Please enter a valid phone number (at least 7 digits, no letters).',
      errEmail: 'Please enter a valid email address or leave it blank.'
    },
    ru: {
      continueBtn: 'Далее →',
      prepareBtn: 'Подготовить сводку ✓',
      header: 'НОВАЯ ЗАЯВКА НА ПРОЕКТ — EMRE GÜNEŞ DIGITAL',
      services: 'Услуги',
      businessType: 'Тип бизнеса',
      timeline: 'Сроки запуска',
      name: 'Имя и фамилия',
      phone: 'Телефон / WhatsApp',
      company: 'Компания / Бренд',
      email: 'Эл. почта',
      notes: 'Комментарий к проекту',
      mailSubject: 'Заявка на проект',
      errStep1: 'Пожалуйста, выберите хотя бы одну услугу.',
      errStep2: 'Пожалуйста, выберите тип бизнеса и сроки.',
      errName: 'Пожалуйста, введите имя и фамилию (минимум 2 символа).',
      errPhone: 'Пожалуйста, введите корректный номер телефона (минимум 7 цифр, без букв).',
      errEmail: 'Пожалуйста, введите корректный адрес эл. почты или оставьте поле пустым.'
    }
  };

  const LABELS = {
    hizmetler: {
      reklam: { tr: 'Reklam (Google & Instagram)', en: 'Google & Instagram Ads', ru: 'Реклама (Google и Instagram)' },
      web: { tr: 'Web sitesi', en: 'Website', ru: 'Веб-сайт' },
      haritalar: { tr: 'Google Haritalar & SEO', en: 'Google Maps & SEO', ru: 'Google Карты и SEO' },
      isletme: { tr: 'AI Video & DM/WhatsApp Bot', en: 'AI Video & Chat Bot', ru: 'ИИ-видео и бот для DM/WhatsApp' },
      mobil: { tr: 'Mobil uygulama / Oyun', en: 'Mobile App / Game', ru: 'Мобильное приложение / Игра' },
      yazilim: { tr: 'Özel yazılım & Panel', en: 'Custom Software / Panel', ru: 'Индивидуальное ПО и панель' },
      eticaret: { tr: 'E-ticaret / Turizm', en: 'E-Commerce / Tourism', ru: 'Интернет-магазин / Туризм' },
      entegrasyon: { tr: 'Entegrasyon / API', en: 'API Integration', ru: 'Интеграция / API' }
    },
    musteri_tipi: {
      kobi: { tr: 'İşletme / KOBİ', en: 'Local Business / SME', ru: 'Малый и средний бизнес' },
      kurumsal: { tr: 'Kurumsal / İnşaat / Emlak', en: 'Corporate / Construction / Real Estate', ru: 'Корпоративный / Строительство / Недвижимость' },
      bireysel: { tr: 'Bireysel / Girişim', en: 'Individual / Startup', ru: 'Частный проект / Стартап' }
    },
    zaman: {
      hemen: { tr: 'Hemen / Bu hafta', en: 'Immediately', ru: 'Срочно / На этой неделе' },
      bir_ay: { tr: '1 ay içinde', en: 'Within 1 month', ru: 'В течение 1 месяца' },
      bilgi: { tr: 'Sadece bilgi alıyorum', en: 'Just exploring', ru: 'Пока только изучаю варианты' }
    }
  };

  // Alias map for backwards-compatible URL prefill (?services=web,reklam,isletme)
  const SERVICE_ALIASES = {
    web: 'web',
    mobil: 'mobil',
    yazilim: 'yazilim',
    eticaret: 'eticaret',
    entegrasyon: 'entegrasyon',
    reklam: 'reklam',
    isletme: 'isletme',
    otomasyon: 'isletme',
    haritalar: 'haritalar'
  };

  const labelFor = (group, id, lang) => (LABELS[group] && LABELS[group][id] && LABELS[group][id][lang]) || id;

  function syncOptionsFromState() {
    form.querySelectorAll('[data-multi="hizmetler"] .opt').forEach(opt => {
      const id = opt.dataset.id || opt.dataset.value;
      const isSel = data.hizmetler.includes(id);
      opt.classList.toggle('sel', isSel);
      opt.setAttribute('aria-pressed', String(isSel));
    });
    ['musteri_tipi', 'zaman'].forEach(key => {
      form.querySelectorAll(`[data-single="${key}"] .opt`).forEach(opt => {
        const id = opt.dataset.id || opt.dataset.value;
        const isSel = data[key] === id;
        opt.classList.toggle('sel', isSel);
        opt.setAttribute('aria-pressed', String(isSel));
      });
    });
  }

  function buildSummary() {
    const lang = getLang();
    const t = I18N[lang];
    const svcText = data.hizmetler.map(id => labelFor('hizmetler', id, lang)).join(', ');
    const typeText = labelFor('musteri_tipi', data.musteri_tipi, lang);
    const timeText = labelFor('zaman', data.zaman, lang);
    const lines = [
      t.header,
      '----------------------------------------',
      `${t.services}: ${svcText}`,
      `${t.businessType}: ${typeText}`,
      `${t.timeline}: ${timeText}`,
      `${t.name}: ${data.ad}`,
      `${t.phone}: ${data.telefon}`,
      data.sirket ? `${t.company}: ${data.sirket}` : '',
      data.email ? `${t.email}: ${data.email}` : '',
      data.detay ? `${t.notes}: ${data.detay}` : ''
    ].filter(Boolean).join('\n');

    if (summaryEl) summaryEl.textContent = lines;
    if (waSend) waSend.href = 'https://wa.me/905343503630?text=' + encodeURIComponent(lines);
    if (mailSend) {
      mailSend.href = 'mailto:emrekaaa24@gmail.com?subject=' +
        encodeURIComponent(`${t.mailSubject}: ${data.ad}`) +
        '&body=' + encodeURIComponent(lines);
    }
  }

  function showStep(n, shouldFocus = false) {
    if (!steps.length) return;
    cur = Math.max(1, Math.min(steps.length, n));
    const lang = getLang();
    const t = I18N[lang];
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === cur));
    if (bar) bar.style.width = (cur / steps.length * 100) + '%';
    if (progress) progress.setAttribute('aria-valuenow', String(cur));
    if (prevBtn) prevBtn.style.visibility = cur === 1 ? 'hidden' : 'visible';
    if (nextBtn) {
      nextBtn.textContent = cur === steps.length ? t.prepareBtn : t.continueBtn;
    }
    if (shouldFocus) {
      const h2 = steps[cur - 1]?.querySelector('h2');
      if (h2) h2.focus({ preventScroll: true });
    }
  }

  function isValidPhone(raw) {
    const val = (raw || '').trim();
    if (!val) return false;
    // Reject any letters; allow +, digits, spaces, hyphens, parentheses, dots
    if (/[A-Za-zА-Яа-яЁёÇçĞğİıÖöŞşÜü]/.test(val)) return false;
    if (!/^[+\d\s().-]+$/.test(val)) return false;
    const digits = val.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 16;
  }

  function isValidEmail(raw) {
    const val = (raw || '').trim();
    if (!val) return true; // optional field
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  form.querySelectorAll('[data-single]').forEach(group => {
    const key = group.dataset.single;
    group.querySelectorAll('.opt').forEach(opt => {
      const toggle = () => {
        const id = opt.dataset.id || opt.dataset.value;
        data[key] = id;
        syncOptionsFromState();
      };
      opt.addEventListener('click', toggle);
      opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  });

  form.querySelectorAll('[data-multi]').forEach(group => {
    const key = group.dataset.multi;
    group.querySelectorAll('.opt').forEach(opt => {
      const toggle = () => {
        const id = opt.dataset.id || opt.dataset.value;
        const idx = data[key].indexOf(id);
        if (idx === -1) data[key].push(id);
        else data[key].splice(idx, 1);
        syncOptionsFromState();
      };
      opt.addEventListener('click', toggle);
      opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  });

  function validateStep(n) {
    const step = steps[n - 1];
    if (!step) return true;
    const err = step.querySelector('.err');
    const t = I18N[getLang()];
    let ok = true;
    let errMsg = '';
    let firstInvalid = null;

    if (n === 1) {
      ok = data.hizmetler.length > 0;
      errMsg = t.errStep1;
    } else if (n === 2) {
      ok = Boolean(data.musteri_tipi && data.zaman);
      errMsg = t.errStep2;
    } else if (n === 3) {
      const adEl = document.getElementById('ad');
      const telEl = document.getElementById('telefon');
      const mailEl = document.getElementById('email');
      const sirketEl = document.getElementById('sirket');
      data.ad = (adEl?.value || '').trim();
      data.telefon = (telEl?.value || '').trim();
      data.email = (mailEl?.value || '').trim();
      data.sirket = (sirketEl?.value || '').trim();

      const adOk = data.ad.length >= 2;
      const telOk = isValidPhone(data.telefon);
      const mailOk = isValidEmail(data.email);

      if (adEl) adEl.setAttribute('aria-invalid', String(!adOk));
      if (telEl) telEl.setAttribute('aria-invalid', String(!telOk));
      if (mailEl) mailEl.setAttribute('aria-invalid', String(!mailOk));

      if (!adOk) { ok = false; errMsg = t.errName; firstInvalid = adEl; }
      else if (!telOk) { ok = false; errMsg = t.errPhone; firstInvalid = telEl; }
      else if (!mailOk) { ok = false; errMsg = t.errEmail; firstInvalid = mailEl; }
    }

    if (err) {
      if (!ok && errMsg) err.textContent = errMsg;
      err.style.display = ok ? 'none' : 'block';
    }
    if (!ok && firstInvalid) firstInvalid.focus();
    return ok;
  }

  prevBtn?.addEventListener('click', () => showStep(cur - 1, true));

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateStep(cur)) return;
    if (cur < steps.length) {
      showStep(cur + 1, true);
      return;
    }
    data.detay = (document.getElementById('detay')?.value || '').trim();
    buildSummary();
    steps.forEach(s => s.classList.remove('active'));
    if (nav) nav.style.display = 'none';
    if (successBox) successBox.style.display = 'block';
    if (bar) bar.style.width = '100%';
    successBox?.querySelector('h2')?.focus({ preventScroll: true });
  });

  // URL prefill (?services=web,reklam&step=2) — single source of truth via data.hizmetler
  const params = new URLSearchParams(location.search);
  const rawSvcs = (params.get('services') || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
  if (rawSvcs.length) {
    rawSvcs.forEach(key => {
      const canonical = SERVICE_ALIASES[key];
      if (canonical && !data.hizmetler.includes(canonical)) {
        data.hizmetler.push(canonical);
      }
    });
    syncOptionsFromState();
  }

  // Only allow jumping to step 2 when step=2 AND at least one valid service was selected; never allow step=3
  const picked = data.hizmetler.length > 0 && form.querySelector('[data-multi="hizmetler"] .opt.sel');
  const startStep = params.get('step') === '2' && picked ? 2 : 1;
  showStep(startStep, false);

  document.addEventListener('languagechange', () => {
    if (successBox && successBox.style.display === 'block') {
      buildSummary();
    } else {
      showStep(cur, false);
    }
  });
})();
