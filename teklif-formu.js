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
  const data = { hizmetler: [], musteri_tipi: '', zaman: '', detay: '', ad: '', telefon: '', email: '', sirket: '' };
  const isEn = () => document.documentElement.lang === 'en';

  const serviceMap = {
    web: 'Web sitesi',
    mobil: 'Mobil uygulama / Oyun',
    yazilim: 'Özel yazılım & Panel',
    eticaret: 'E-ticaret / Turizm',
    entegrasyon: 'Entegrasyon / API',
    reklam: 'Reklam (Google & Instagram)',
    isletme: 'AI Video & DM/WhatsApp Bot',
    haritalar: 'Google Haritalar & SEO'
  };

  function showStep(n) {
    if (!steps.length) return;
    cur = Math.max(1, Math.min(steps.length, n));
    steps.forEach(s => s.classList.toggle('active', Number(s.dataset.step) === cur));
    if (bar) bar.style.width = (cur / steps.length * 100) + '%';
    if (progress) progress.setAttribute('aria-valuenow', String(cur));
    if (prevBtn) prevBtn.style.visibility = cur === 1 ? 'hidden' : 'visible';
    if (nextBtn) {
      nextBtn.textContent = cur === steps.length
        ? (isEn() ? 'Prepare Summary ✓' : 'Özeti Hazırla ✓')
        : (isEn() ? 'Continue →' : 'Devam →');
    }
    const h2 = steps[cur - 1]?.querySelector('h2');
    if (h2) h2.focus({ preventScroll: true });
  }

  form.querySelectorAll('[data-single]').forEach(group => {
    const key = group.dataset.single;
    group.querySelectorAll('.opt').forEach(opt => {
      const toggle = () => {
        group.querySelectorAll('.opt').forEach(o => { o.classList.remove('sel'); o.setAttribute('aria-pressed', 'false'); });
        opt.classList.add('sel');
        opt.setAttribute('aria-pressed', 'true');
        data[key] = opt.dataset.value;
      };
      opt.addEventListener('click', toggle);
      opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  });

  form.querySelectorAll('[data-multi]').forEach(group => {
    const key = group.dataset.multi;
    group.querySelectorAll('.opt').forEach(opt => {
      const toggle = () => {
        const sel = opt.classList.toggle('sel');
        opt.setAttribute('aria-pressed', String(sel));
        data[key] = [...group.querySelectorAll('.opt.sel')].map(o => o.dataset.value);
      };
      opt.addEventListener('click', toggle);
      opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
  });

  function validateStep(n) {
    const step = steps[n - 1];
    if (!step) return true;
    const err = step.querySelector('.err');
    let ok = true;
    if (n === 1) ok = data.hizmetler.length > 0;
    if (n === 2) ok = Boolean(data.musteri_tipi && data.zaman);
    if (n === 3) {
      data.ad = (document.getElementById('ad')?.value || '').trim();
      data.telefon = (document.getElementById('telefon')?.value || '').trim();
      data.email = (document.getElementById('email')?.value || '').trim();
      data.sirket = (document.getElementById('sirket')?.value || '').trim();
      ok = data.ad.length >= 2 && data.telefon.length >= 7;
    }
    if (err) err.style.display = ok ? 'none' : 'block';
    return ok;
  }

  prevBtn?.addEventListener('click', () => showStep(cur - 1));

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateStep(cur)) return;
    if (cur < steps.length) {
      showStep(cur + 1);
      return;
    }
    data.detay = (document.getElementById('detay')?.value || '').trim();
    const lines = [
      isEn() ? 'NEW PROJECT REQUEST — EMRE GÜNEŞ DIGITAL' : 'YENİ PROJE TALEBİ — EMRE GÜNEŞ DIGITAL',
      '----------------------------------------',
      (isEn() ? 'Services: ' : 'Hizmetler: ') + data.hizmetler.join(', '),
      (isEn() ? 'Business Type: ' : 'İşletme Tipi: ') + data.musteri_tipi,
      (isEn() ? 'Timeline: ' : 'Zamanlama: ') + data.zaman,
      (isEn() ? 'Name: ' : 'Ad Soyad: ') + data.ad,
      (isEn() ? 'Phone: ' : 'Telefon: ') + data.telefon,
      data.sirket ? ((isEn() ? 'Company / Brand: ' : 'Şirket / Marka: ') + data.sirket) : '',
      data.email ? ((isEn() ? 'Email: ' : 'E-posta: ') + data.email) : '',
      data.detay ? ((isEn() ? 'Notes: ' : 'Proje Notu: ') + data.detay) : ''
    ].filter(Boolean).join('\n');

    if (summaryEl) summaryEl.textContent = lines;
    if (waSend) waSend.href = 'https://wa.me/905343503630?text=' + encodeURIComponent(lines);
    if (mailSend) mailSend.href = 'mailto:emrekaaa24@gmail.com?subject=' + encodeURIComponent('Proje Talebi: ' + data.ad) + '&body=' + encodeURIComponent(lines);
    steps.forEach(s => s.classList.remove('active'));
    if (nav) nav.style.display = 'none';
    if (successBox) successBox.style.display = 'block';
    if (bar) bar.style.width = '100%';
    successBox?.querySelector('h2')?.focus({ preventScroll: true });
  });

  // URL prefill (?services=web,reklam)
  const params = new URLSearchParams(location.search);
  const svcs = (params.get('services') || '').split(',').map(s => s.trim()).filter(Boolean);
  if (svcs.length) {
    const group = form.querySelector('[data-multi="hizmetler"]');
    if (group) {
      svcs.forEach(key => {
        const targetVal = serviceMap[key];
        if (!targetVal) return;
        const opt = [...group.querySelectorAll('.opt')].find(o => o.dataset.value === targetVal);
        if (opt && !opt.classList.contains('sel')) opt.click();
      });
    }
  }
  showStep(1);
  document.addEventListener('languagechange', () => showStep(cur));
})();
