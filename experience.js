(() => {
  'use strict';
  const projects = {
    tr: {
      ladyluks: {need:'Masaj ve spa hizmetlerini, paketleri ve randevu seçeneklerini tek bir adreste sunmak.', work:'Spa atmosferini yansıtan web tasarımı, hizmet paketlerinin düzenlenmesi ve kolay erişilen iletişim seçenekleri.', delivery:'Hizmet ve paketleri inceleme, telefonla arama ve WhatsApp üzerinden randevu iletişimi.'},
      moss: {need:'Botanik sanat ve ürün koleksiyonlarını markanın doğal kimliğiyle birlikte sunmak.', work:'Ürünleri ve doğal dokuları öne çıkaran web tasarımı; koleksiyonlar arasında anlaşılır bir gezinme düzeni.', delivery:'Marka ve ürün vitrini olarak kullanılan web deneyimi.'},
      klima: {need:'Klima ve beyaz eşya hizmetlerini tanıtmak, hizmet arayan ziyaretçiyi iletişime yönlendirmek.', work:'Mobil ve masaüstü web tasarımı, hizmet içeriklerinin düzenlenmesi ve yerel görünürlüğe odaklanan sayfa yapısı.', delivery:'Hizmetleri inceleme, telefonla arama ve WhatsApp üzerinden iletişim seçenekleri.'},
      eliva: {need:'Farklı ürün dünyalarını tek bir kurumsal kimlik altında tanıtmak.', work:'Çocuk, sağlık, organik ürünler ve spor koleksiyonlarını ayıran web arayüzü ve içerik düzeni.', delivery:'Dört farklı koleksiyona giriş sunan kurumsal web vitrini.'},
      cekici: {need:'Çekici ve çilingir ihtiyacında hizmete ve iletişim bilgilerine kolay erişim sağlamak.', work:'Hizmetleri, arama ve konum paylaşımı seçeneklerini öne çıkaran web tasarımı.', delivery:'Telefon üzerinden doğrudan iletişime odaklanan hizmet sitesi.'},
      alanya: {need:'Temizlik hizmetlerini farklı dillerde incelemek isteyen ziyaretçilere sunmak.', work:'Ev ve ofis temizliği içerikleri, mobil uyumlu sayfalar ve çok dilli web deneyimi.', delivery:'Hizmet tanıtımı ve iletişim akışı. Çok dilli (TR / EN / RU) müşteri deneyimi.'}
    },
    en: {
      ladyluks: {need:'Present massage & spa packages and instant booking options in one refined address.', work:'Atmosphere-led web design, structured service packages, and direct mobile contact actions.', delivery:'Clear package showcase with one-tap phone call and WhatsApp appointment booking.'},
      moss: {need:'Showcase botanical art and natural product collections with authentic brand identity.', work:'Product-forward web design highlighting natural textures and effortless collection browsing.', delivery:'Production brand & product showcase experience.'},
      klima: {need:'Promote HVAC & appliance services and convert local searchers into immediate calls.', work:'Mobile-first web design, structured service pages, and Alanya local SEO architecture.', delivery:'High-converting local service website with direct call & WhatsApp actions.'},
      eliva: {need:'Unite four distinct product categories under one clean corporate digital identity.', work:'Multi-collection corporate interface separating kids, wellness, organic, and sports lines.', delivery:'Corporate showcase gateway across four product verticals.'},
      cekici: {need:'Give stranded drivers instant access to towing and locksmith help.', work:'Emergency-first UX emphasizing one-tap calling and live WhatsApp location sharing.', delivery:'Fast mobile service site built for urgent phone and WhatsApp conversion.'},
      alanya: {need:'Reach local and international residents searching for home & office cleaning in Alanya.', work:'Multilingual (TR/EN/RU) mobile-first pages with clear service scope and instant quotes.', delivery:'Multilingual service presentation and direct WhatsApp quote flow.'}
    },
    ru: {
      ladyluks: {need:'Представить услуги массажа, спа-пакеты и удобную запись на одном элегантном сайте.', work:'Атмосферный веб-дизайн, чёткая структура программ и быстрая связь с мобильного.', delivery:'Понятная витрина услуг с мгновенным звонком и записью в WhatsApp.'},
      moss: {need:'Показать ботаническое искусство и коллекции натуральных изделий в едином стиле бренда.', work:'Веб-дизайн с акцентом на текстуры, визуальную эстетику и удобную навигацию по коллекциям.', delivery:'Готовая цифровая витрина бренда и продукции.'},
      klima: {need:'Продвигать услуги обслуживания кондиционеров и техники, переводя поиск в звонки.', work:'Мобильный дизайн, структурированные страницы услуг и локальное SEO по Аланье.', delivery:'Высококонверсионный сайт с прямыми звонками и заявками в WhatsApp.'},
      eliva: {need:'Объединить четыре продуктовых направления под единым корпоративным брендом.', work:'Мультиколлекционный интерфейс для разделов: дети, здоровье, органика и спорт.', delivery:'Корпоративный портал с удобным переходом по четырём линейкам.'},
      cekici: {need:'Обеспечить водителям мгновенный доступ к эвакуатору и услугам вскрытия замков.', work:'Интерфейс для экстренных ситуаций: звонок в один клик и отправка геолокации в WhatsApp.', delivery:'Быстрый мобильный сайт для моментальных обращений.'},
      alanya: {need:'Привлечь местных и иностранных жителей Аланьи, ищущих уборку квартир и офисов.', work:'Мультиязычный (TR/EN/RU) мобильный сайт с понятными услугами и расчётом цены.', delivery:'Многоязычная презентация услуг и прямой поток заявок в WhatsApp.'}
    }
  };
  const dialog = document.getElementById('project-dialog');
  let opener = null;
  function openProject(button) {
    const id = button.dataset.project;
    const l = ['tr', 'en', 'ru'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
    const info = (projects[l] || projects.en)[id];
    const card = button.closest('.work-card');
    if (!dialog || !card || !info) return;
    opener = button;
    document.getElementById('project-title').textContent = card.querySelector('h3').textContent;
    document.getElementById('project-intro').textContent = card.querySelector('.work-content > p').textContent;
    document.getElementById('project-need').textContent = info.need;
    document.getElementById('project-work').textContent = info.work;
    document.getElementById('project-delivery').textContent = info.delivery;
    const media = document.getElementById('project-image');
    const source = card.querySelector('.work-browser img');
    if (source) {
      const img = document.createElement('img');
      img.src = `images/projects/${id}-desktop.webp`;
      img.alt = source.alt;
      img.width = 1280; img.height = 860; img.decoding = 'async';
      media.className = 'dialog-image'; media.replaceChildren(img);
    }
    const live = document.getElementById('project-live');
    const site = card.querySelector('.work-link');
    live.hidden = !site;
    if (site) live.href = site.href; else live.removeAttribute('href');
    const title = card.querySelector('h3').textContent;
    const waText = l === 'ru'
      ? `Здравствуйте, Эмре! Увидел(а) проект ${title} на вашем сайте и хочу обсудить похожий проект.`
      : l === 'en'
        ? `Hi Emre, I saw the ${title} project on your website and would like to discuss a similar project.`
        : `Merhaba Emre Bey, sitenizdeki ${title} projesini gördüm. Benzer bir çalışma için görüşmek istiyorum.`;
    document.getElementById('project-quote').href = `https://wa.me/905343503630?text=${encodeURIComponent(waText)}`;
    dialog.showModal();
    document.documentElement.classList.add('project-open');
    dialog.scrollTop = 0;
  }
  document.querySelectorAll('[data-project]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => openProject(button));
  });
  if (dialog) {
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    let backdropPress = false;
    const outside = event => {
      const r = dialog.getBoundingClientRect();
      return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    };
    dialog.addEventListener('pointerdown', event => { backdropPress = event.target === dialog && outside(event); });
    dialog.addEventListener('click', event => { if (backdropPress && event.target === dialog && outside(event)) dialog.close(); backdropPress = false; });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('project-open');
      opener?.focus({preventScroll:true});
    });
  }
})();
