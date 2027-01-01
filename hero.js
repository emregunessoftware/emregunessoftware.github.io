(() => {
  const visual = document.querySelector('.ecosystem');
  if (!visual) return;
  const devices = [...visual.querySelectorAll('[data-channel]')];
  const buttons = [...visual.querySelectorAll('[data-service]')];
  const order = ['web', 'app', 'instagram', 'whatsapp', 'maps'];
  const descriptions = {
    tr: {
      web: 'İşletmenizin dijital merkezi. Hızlı, şık ve size özel bir web sitesi.',
      app: 'Markanız müşterinizin cebinde. Size özel mobil deneyimler.',
      instagram: 'Instagram’da görünür olun, reklamlarla doğru kitleye ulaşın.',
      whatsapp: 'İlgiyi görüşmeye dönüştürün. Müşteriniz size kolayca ulaşsın.',
      maps: 'Haritada yerinizi alın. Yakınınızdaki müşteriler sizi bulsun.'
    },
    en: {
      web: 'Your business digital hub. Fast, clean, custom-built websites.',
      app: 'Your brand in your customer’s pocket. Custom mobile apps & games.',
      instagram: 'Stand out on Instagram and reach the right audience with targeted ads.',
      whatsapp: 'Turn interest into direct conversations via WhatsApp automation.',
      maps: 'Rank on Google Maps so nearby customers find and call you first.'
    },
    ru: {
      web: 'Цифровой центр вашего бизнеса. Быстрый, современный сайт под ключ.',
      app: 'Ваш бренд в телефоне клиента. Мобильные приложения и игры.',
      instagram: 'Выделяйтесь в Instagram и привлекайте целевых клиентов рекламой.',
      whatsapp: 'Превращайте интерес в заявки напрямую через WhatsApp и автоматизацию.',
      maps: 'Выходите в топ Google Карт, чтобы клиенты рядом находили вас первыми.'
    }
  };
  const sources = {
    tr: {
      instagram: ['https://www.instagram.com/instagram/', '@instagram · Resmî profilin gerçek ekranı ↗'],
      web: ['https://alanyaklimatemizligi.com', 'Alanya Klima Temizliği · Gerçek proje ekranı ↗'],
      app: ['https://play.google.com/store/apps/details?id=com.temel.tinyarcade', 'Tiny Arcade (3MB · 13 Oyun) · Google Play’de Yayında ↗'],
      whatsapp: ['https://wa.me/905343503630', 'WhatsApp · Doğrudan müşteri iletişim akışı ↗'],
      maps: ['https://share.google/tDwCWmuGkTOJjURBa', 'Güneş Klima · Google Haritalar işletme profili ↗']
    },
    en: {
      instagram: ['https://www.instagram.com/instagram/', '@instagram · Real official profile preview ↗'],
      web: ['https://alanyaklimatemizligi.com', 'Alanya Klima · Live commercial web project ↗'],
      app: ['https://play.google.com/store/apps/details?id=com.temel.tinyarcade', 'Tiny Arcade (3MB · 13 Games) · Live on Google Play ↗'],
      whatsapp: ['https://wa.me/905343503630', 'WhatsApp · Direct customer messaging flow ↗'],
      maps: ['https://share.google/tDwCWmuGkTOJjURBa', 'Güneş Klima · Live Google Maps business profile ↗']
    },
    ru: {
      instagram: ['https://www.instagram.com/instagram/', '@instagram · Реальный пример профиля ↗'],
      web: ['https://alanyaklimatemizligi.com', 'Alanya Klima · Действующий коммерческий сайт ↗'],
      app: ['https://play.google.com/store/apps/details?id=com.temel.tinyarcade', 'Tiny Arcade (3 МБ · 13 игр) · В Google Play ↗'],
      whatsapp: ['https://wa.me/905343503630', 'WhatsApp · Прямой поток заявок от клиентов ↗'],
      maps: ['https://share.google/tDwCWmuGkTOJjURBa', 'Güneş Klima · Профиль бизнеса в Google Картах ↗']
    }
  };

  const caption = visual.querySelector('#service-description');
  const count = visual.querySelector('.ecosystem-number');
  const note = visual.querySelector('.demo-note');
  const autoplayButton = visual.querySelector('.showcase-autoplay');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = !motion.matches;
  let visible = false;
  let hovering = false;
  let timer = null;
  let resumeAt = 0;
  const INTERVAL = 2500;
  const INTERACTION_PAUSE = INTERVAL * 2;

  const getLang = () => ['tr', 'en', 'ru'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en';

  function schedule() {
    clearTimeout(timer);
    timer = null;
    if (!enabled || !visible || hovering || document.hidden) return;
    const delay = Math.max(INTERVAL, resumeAt - Date.now());
    timer = setTimeout(() => {
      select(order[(order.indexOf(current) + 1) % order.length], false);
      schedule();
    }, delay);
  }
  function updatePlayback() {
    const l = getLang();
    autoplayButton.textContent = enabled ? 'Ⅱ' : '▷';
    autoplayButton.setAttribute('aria-pressed', String(enabled));
    const lbl = l === 'ru'
      ? (enabled ? 'Пауза автопоказа' : 'Запустить автопоказ')
      : (l === 'en' ? (enabled ? 'Pause autoplay' : 'Start autoplay') : (enabled ? 'Otomatik geçişi duraklat' : 'Otomatik geçişi başlat'));
    autoplayButton.setAttribute('aria-label', lbl);
    schedule();
  }
  let current = 'instagram';
  function select(key, manual = true) {
    const index = order.indexOf(key);
    if (index < 0) return;
    current = key;
    devices.forEach(device => {
      const own = order.indexOf(device.dataset.channel);
      const active = own === index;
      device.classList.toggle('is-active', active);
      const left = key === 'instagram' ? 'whatsapp' : order[(index + order.length - 1) % order.length];
      const right = key === 'instagram' ? 'maps' : order[(index + 1) % order.length];
      device.classList.toggle('is-left', device.dataset.channel === left);
      device.classList.toggle('is-right', device.dataset.channel === right);
      device.setAttribute('aria-hidden', String(!active));
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.service === key)));
    const rail = visual.querySelector('.service-selector');
    const selected = buttons.find(button => button.dataset.service === key);
    if (rail && rail.scrollWidth > rail.clientWidth && selected) {
      const delta = selected.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - selected.offsetWidth) / 2;
      rail.scrollTo({left: rail.scrollLeft + delta, behavior: manual && !motion.matches ? 'smooth' : 'instant'});
    }
    const l = getLang();
    const descs = descriptions[l] || descriptions.en;
    const srcs = sources[l] || sources.en;
    caption.setAttribute('aria-live', manual ? 'polite' : 'off');
    caption.textContent = descs[key];
    note.replaceChildren();
    const link = document.createElement('a');
    link.href = srcs[key][0];
    link.textContent = srcs[key][1];
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    note.appendChild(link);
    if (manual) {
      resumeAt = Date.now() + INTERACTION_PAUSE;
      schedule();
    }
    count.textContent = `${String(index + 1).padStart(2, '0')} / 05`;
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => select(button.dataset.service));
    button.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      select(buttons[next].dataset.service);
    });
  });
  const stage = visual.querySelector('.device-stage');
  let press = null;
  stage.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    press = {x: event.clientX, y: event.clientY, id: event.pointerId};
    resumeAt = Date.now() + INTERACTION_PAUSE;
    schedule();
  });
  stage.addEventListener('pointerup', event => {
    if (!press || press.id !== event.pointerId) return;
    const dx = event.clientX - press.x;
    const dy = event.clientY - press.y;
    press = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const index = order.indexOf(current);
    select(order[(index + (dx < 0 ? 1 : -1) + order.length) % order.length]);
  });
  stage.addEventListener('pointercancel', () => { press = null; });
  stage.addEventListener('pointerleave', () => { press = null; });
  autoplayButton.addEventListener('click', () => {
    enabled = !enabled;
    resumeAt = 0;
    updatePlayback();
  });
  visual.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    schedule();
  });
  visual.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    schedule();
  });
  visual.addEventListener('focusin', () => {
    resumeAt = Date.now() + INTERACTION_PAUSE;
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  document.addEventListener('languagechange', () => {
    select(current, false);
    updatePlayback();
  });
  motion.addEventListener('change', () => {
    enabled = !motion.matches;
    updatePlayback();
  });
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, {threshold: 0.25});
  visibility.observe(visual);
  select(current, false);
  updatePlayback();
})();
