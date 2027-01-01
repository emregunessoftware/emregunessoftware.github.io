(() => {
  'use strict';

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const META_DESC = {
    'index.html': {
      tr: 'Türkiye, Avrupa ve dünya genelinde işletmenize her gün doğrudan müşteri getiren, cironuzu katlayan web sitesi, mobil uygulama, Google & Instagram reklamları ve yapay zeka sistemleri.',
      en: 'Advertising & software systems that bring customers and grow revenue: websites, mobile apps, Google & Instagram ads, Google Maps, and AI automation worldwide.',
      ru: 'Реклама и IT-системы, которые приводят клиентов и увеличивают выручку: сайты, мобильные приложения, Google и Instagram реклама, Google Карты и ИИ-автоматизация.'
    },
    'teklif-formu.html': {
      tr: 'Web sitesi, Google ve Instagram reklamları, Google Haritalar ve yazılım projeleriniz için 3 adımda ön görüşme talebi oluşturun.',
      en: 'Prepare a project brief in 3 steps for websites, Google & Instagram ads, Google Maps, or custom software.',
      ru: 'Подготовьте заявку на проект за 3 шага: сайт, реклама в Google и Instagram, Google Карты или разработка ПО.'
    },
    'ozel-yazilim.html': {
      tr: 'İşletmeler için web tabanlı özel yazılım geliştirme, yönetim paneli, iş süreçleri otomasyonu ve API entegrasyonu.',
      en: 'Custom web software, admin dashboards, workflow automation, and API integrations built remotely for businesses.',
      ru: 'Индивидуальная веб-разработка ПО, панели управления, автоматизация процессов и интеграция API для бизнеса.'
    },
    'web-tasarim.html': {
      tr: 'İşletmeniz için hızlı, mobil uyumlu kurumsal web tasarımı, e-ticaret sitesi ve teknik SEO çözümleri.',
      en: 'Fast, mobile-first corporate web design, e-commerce storefronts, and technical SEO for businesses.',
      ru: 'Быстрый адаптивный веб-дизайн, корпоративные сайты, интернет-магазины и техническое SEO для бизнеса.'
    },
    'dijital-reklam.html': {
      tr: 'Google Ads, Instagram (Meta) reklam yönetimi ve yerel SEO ile işletmeniz için ölçülebilir dijital reklam sistemleri.',
      en: 'Google Ads, Instagram (Meta) ad management, and local SEO campaigns aligned with your landing page and budget.',
      ru: 'Настройка и ведение рекламы в Google Ads, Instagram (Meta) и локальное SEO под цели и бюджет вашего бизнеса.'
    },
    'mobil-uygulama.html': {
      tr: 'iOS ve Android mobil uygulama geliştirme, arayüz tasarımı, API entegrasyonu ve mağaza yayın süreçleri.',
      en: 'iOS and Android mobile app development, UI/UX design, backend API integration, and app store launch support.',
      ru: 'Разработка мобильных приложений для iOS и Android, дизайн интерфейсов, интеграция API и публикация в магазинах.'
    },
    'alanya-web-sitesi-kurma.html': {
      tr: 'İşletmeniz için telefonda hızlı açılan, WhatsApp ve arama butonlu web sitesi ve çok dilli QR menü kurulumu.',
      en: 'Fast mobile business websites with one-tap WhatsApp & phone contact and multilingual QR menus.',
      ru: 'Быстрые мобильные сайты для бизнеса с кнопками WhatsApp и звонка, а также многоязычные QR-меню.'
    },
    'alanya-google-harita-ekleme.html': {
      tr: 'Google Haritalar işletme kaydı, doğrulama desteği ve yerel aramalarda görünürlük optimizasyonu.',
      en: 'Google Business Profile setup, verification support, and local Google Maps visibility optimization.',
      ru: 'Регистрация бизнеса на Google Картах, помощь с подтверждением и локальная SEO-оптимизация.'
    },
    'google-harita-dogrulama-aski-cozumu.html': {
      tr: 'Google Harita video doğrulama rehberi ve askıya alınan işletme profillerinin kurallara uygun açılma süreci.',
      en: 'Google Maps video verification guidance and policy-compliant reinstatement for suspended business profiles.',
      ru: 'Помощь с видеоподтверждением и восстановлением заблокированных профилей в Google Картах.'
    },
    'alanya-instagram-reklam-verme.html': {
      tr: 'Yerel işletmeler için hedefli Instagram reklam yönetimi, kısa tanıtım videoları ve hızlı DM/WhatsApp yanıt akışları.',
      en: 'Targeted Instagram ad campaigns, short promotional videos, and fast DM/WhatsApp response workflows for local businesses.',
      ru: 'Таргетированная реклама в Instagram, короткие промо-видео и быстрые автоответы в Директ и WhatsApp.'
    },
    'instagram-reklam-maliyeti-ne-kadar.html': {
      tr: 'Instagram reklam bütçesi nasıl planlanır? Boşa harcama yapmadan test kampanyası kurma rehberi.',
      en: 'How Instagram ad budgets work: a practical guide to avoiding wasted spend and testing campaigns effectively.',
      ru: 'Сколько стоит реклама в Instagram: понятный гид по бюджету и тестированию кампаний без лишних трат.'
    },
    'alanya-isletme-reklam-musteri-bulma.html': {
      tr: 'Alanya’daki otel, spa, restoran ve yerel işletmeler için web sitesi, Google Haritalar ve çok dilli reklam çözümleri.',
      en: 'Websites, Google Maps, and multilingual Google/Instagram ad setups for hotels, spas, restaurants, and local shops in Alanya.',
      ru: 'Сайты, Google Карты и многоязычная реклама для отелей, спа, ресторанов и локального бизнеса в Аланье.'
    },
    'alanya-insaat-emlak-web-reklam.html': {
      tr: 'İnşaat ve emlak firmaları için çok dilli (TR/EN/RU) proje vitrini, Google Ads ve uluslararası dijital reklam yönetimi.',
      en: 'Multilingual (TR/EN/RU) real estate & construction project websites, Google Ads, and international buyer campaigns.',
      ru: 'Многоязычные сайты (TR/EN/RU) и реклама в Google и Instagram для застройщиков и агентств недвижимости в Аланье.'
    },
    'alanya-digital-marketing-en-ru.html': {
      tr: 'Alanya’daki işletmeler için İngilizce ve Rusça web tasarım, Google Haritalar ve dijital reklam çözümleri.',
      en: 'English & Russian web design, Google Maps setup, and Instagram/Google Ads for businesses in Alanya, Türkiye.',
      ru: 'Сайты, Google Карты и реклама в Instagram и Google на русском и английском языках для бизнеса в Аланье.'
    },
    'proje-alanya-klima.html': {
      tr: 'Alanya Klima Temizliği için geliştirilen mobil öncelikli web sitesi ve yerel SEO proje incelemesi.',
      en: 'Case study: mobile-first service website and local Google Maps SEO built for Alanya Klima Temizliği.',
      ru: 'Кейс: быстрый мобильный сайт услуг и локальное SEO в Google Картах для Alanya Klima Temizliği.'
    },
    'proje-eliva-moss.html': {
      tr: 'Eliva Moss için tasarlanan modern marka vitrini ve ürün koleksiyonu proje incelemesi.',
      en: 'Case study: modern brand showcase and product catalog built for Eliva Moss.',
      ru: 'Кейс: современная витрина бренда и цифровой каталог продукции для Eliva Moss.'
    },
    'yonetim-paneli-demo.html': {
      tr: 'Kurgusal verilerle çalışan interaktif sipariş ve müşteri yönetim paneli demosu.',
      en: 'Interactive sample order and customer management dashboard demo built with mock data.',
      ru: 'Интерактивное демо панели управления заказами и клиентами на тестовых данных.'
    }
  };

  const ARIA_MAP = {
    'Ana menü': { en: 'Main navigation', ru: 'Главное меню' },
    'İçerik yolu': { en: 'Breadcrumb', ru: 'Навигационная цепочка' },
    'Hızlı iletişim': { en: 'Quick contact', ru: 'Быстрая связь' },
    'Proje talebi adımları': { en: 'Project request steps', ru: 'Шаги заявки на проект' },
    'Proje talebi gönderin': { en: 'Send project request', ru: 'Отправить заявку' },
    'Proje talebi formunu aç': { en: 'Open project request form', ru: 'Открыть форму заявки' },
    'Hemen ara: 0534 350 36 30': { en: 'Call now: +90 534 350 36 30', ru: 'Позвонить: +90 534 350 36 30' },
    '0534 350 36 30 numarasını arayın': { en: 'Call +90 534 350 36 30', ru: 'Позвонить по номеру +90 534 350 36 30' },
    'WhatsApp üzerinden 0534 350 36 30 numarasına yazın (yeni sekme)': { en: 'Message +90 534 350 36 30 on WhatsApp (new tab)', ru: 'Написать в WhatsApp на +90 534 350 36 30 (новая вкладка)' },
    'WhatsApp üzerinden 0534 350 36 30 numarasına yazın': { en: 'Message +90 534 350 36 30 on WhatsApp', ru: 'Написать в WhatsApp на +90 534 350 36 30' },
    'Dil seçimi': { en: 'Language switcher', ru: 'Выбор языка' },
    'Sipariş paneli önizlemesi': { en: 'Order dashboard preview', ru: 'Превью панели заказов' }
  };

  const ALT_MAP = {
    'Alanya Klima Temizliği projesinin gerçek ekranı': { en: 'Live screenshot of the Alanya Klima Temizliği website', ru: 'Скриншот живого сайта Alanya Klima Temizliği' },
    'Alanya Klima Temizliği web sitesi ana ekran görüntüsü': { en: 'Alanya Klima Temizliği website homepage screenshot', ru: 'Скриншот главной страницы сайта Alanya Klima Temizliği' },
    'Alanya Ev Temizlik projesinin gerçek ekranı': { en: 'Live screenshot of the Alanya Ev Temizlik website', ru: 'Скриншот живого сайта Alanya Ev Temizlik' },
    'Eliva Moss projesinin gerçek ekranı': { en: 'Live screenshot of the Eliva Moss website', ru: 'Скриншот живого сайта Eliva Moss' },
    'Eliva Moss web sitesi ana ekran görüntüsü': { en: 'Eliva Moss website homepage screenshot', ru: 'Скриншот главной страницы сайта Eliva Moss' },
    'Trendyol mobil uygulaması mağaza ekran görüntüsü': { en: 'Trendyol mobile app official store screenshot', ru: 'Официальный скриншот мобильного приложения Trendyol из магазина' },
    'Trendyol uygulamasının resmî mağaza görseli; mobil deneyim örneği': { en: 'Official store screenshot of the Trendyol app; mobile UX reference', ru: 'Официальный скриншот приложения Trendyol из магазина; пример мобильного UX' }
  };

  // Complete exact-text dictionary for every shared & subpage text node across the 18 pages
  // Format: 'Turkish exact text': ['English text', 'Russian text']
  const DICT = {
    // Common footer, breadcrumbs, buttons, and cross-links
    'Web, mobil uygulama ve dijital reklam fikirleri üzerine proje görüşmeleri.': ['Direct project consultations for web development, mobile apps, and digital advertising.', 'Прямые консультации по разработке сайтов, мобильных приложений и цифровой рекламе.'],
    'Yazılım Geliştirici & Dijital Reklam Uzmanı. Türkiye ve dünya genelinde her sektör için web, mobil, yapay zeka ve reklam çözümleri.': ['Software Developer & Digital Advertising Specialist. Web, mobile, AI, and ad solutions for businesses in Türkiye and worldwide.', 'Разработчик ПО и специалист по цифровой рекламе. Веб, мобайл, ИИ и реклама для бизнеса в Турции и по всему миру.'],
    '© 2027 Emre Güneş Digital. Tüm hakları saklıdır.': ['© 2027 Emre Güneş Digital. All rights reserved.', '© 2027 Emre Güneş Digital. Все права защищены.'],
    'Yazılım · Tasarım · Dijital reklam': ['Software · Web Design · Digital Advertising', 'Разработка ПО · Веб-дизайн · Цифровая реклама'],
    'Yazılım Geliştirici · Dijital Reklam Uzmanı': ['Software Developer · Digital Advertising Specialist', 'Разработчик ПО · Специалист по цифровой рекламе'],
    'Alanya Rehberleri': ['Alanya Guides', 'Гиды по Аланье'],
    'Hizmetler': ['Services', 'Услуги'],
    'Hakkımızda': ['About', 'О нас'],
    'İletişim': ['Contact', 'Контакты'],
    'Web & E-ticaret': ['Web & E-Commerce', 'Веб и e-commerce'],
    'Web Tasarım & E-Ticaret': ['Web Design & E-Commerce', 'Веб-дизайн и e-commerce'],
    'Mobil Uygulama': ['Mobile App', 'Мобильное приложение'],
    'Mobil Uygulama & Oyun': ['Mobile Apps & Games', 'Мобильные приложения и игры'],
    'Özel Yazılım': ['Custom Software', 'Разработка ПО'],
    'Özel Yazılım & AI': ['Custom Software & AI', 'Разработка ПО и ИИ'],
    'Dijital Reklam': ['Digital Advertising', 'Цифровая реклама'],
    'Dijital Reklam & Haritalar': ['Digital Ads & Maps', 'Реклама и Google Карты'],
    'Yönetim Paneli': ['Admin Dashboard', 'Панель управления'],
    'Canlı Panel Demosu': ['Live Panel Demo', 'Живое демо панели'],
    'Canlı Yönetim Paneli Demosu': ['Live Admin Dashboard Demo', 'Демо панели управления'],
    'API Entegrasyonu': ['API Integration', 'Интеграция API'],
    'Uzaktan Çalışma': ['Remote Collaboration', 'Удалённая работа'],
    'Yazılım Rehberleri': ['Software Guides', 'Руководства по ПО'],
    'Özgeçmiş / CV': ['Resume / CV', 'Резюме / CV'],
    'Sık Sorulan Sorular': ['Frequently Asked Questions', 'Частые вопросы'],
    'Sık sorulan sorular ↗': ['Frequently asked questions ↗', 'Частые вопросы ↗'],
    'WhatsApp’tan yazın ↗': ['Message on WhatsApp ↗', 'Написать в WhatsApp ↗'],
    'Alanya, Antalya · Türkiye & Global': ['Alanya, Antalya · Türkiye & Worldwide', 'Аланья, Анталья · Турция и весь мир'],
    'Alanya Web Sitesi Kurma': ['Website & QR Menu Setup', 'Создание сайтов и QR-меню'],
    'Instagram Reklam Yönetimi': ['Instagram Ad Management', 'Реклама в Instagram'],
    'Google Harita Ekleme': ['Google Maps Setup', 'Добавление на Google Карты'],
    'Harita Askı Çözümü': ['Maps Suspension Recovery', 'Восстановление Google Карт'],
    'İnşaat & Emlak Web & Reklam': ['Real Estate & Construction Web & Ads', 'Сайты и реклама для недвижимости'],
    '📍 Google Harita Ekleme': ['📍 Google Maps Setup', '📍 Google Карты'],
    '📱 Instagram Reklam Verme': ['📱 Instagram Advertising', '📱 Реклама в Instagram'],
    '💻 Web Sitesi Kurma': ['💻 Website Setup', '💻 Создание сайтов'],
    '🚀 Otel & Esnaf Müşteri Bulma': ['🚀 Local Business Marketing', '🚀 Реклама для бизнеса'],
    '💬 Hemen WhatsApp\'tan Sor (+90 534 350 36 30)': ['💬 Ask on WhatsApp (+90 534 350 36 30)', '💬 Написать в WhatsApp (+90 534 350 36 30)'],
    '💬 WhatsApp\'tan Hemen Mesaj At': ['💬 Message on WhatsApp', '💬 Написать в WhatsApp'],
    'Direkt WhatsApp (+90 534 350 36 30)': ['Direct WhatsApp (+90 534 350 36 30)', 'Написать в WhatsApp (+90 534 350 36 30)'],
    '← Ana Sayfa & Referanslar': ['← Home & Live Projects', '← Главная и примеры работ'],
    '← Ana Sayfa & Canlı Referanslar': ['← Home & Live Projects', '← Главная и примеры работ'],
    'Sizin İçin Neler Yapıyoruz?': ['What Is Included?', 'Что входит в работу?'],
    '3 Basit Adımda Nasıl Başlıyoruz?': ['How We Start in 3 Simple Steps', 'Как мы начинаем за 3 шага'],
    'En Çok Sorulan Sorular': ['Frequently Asked Questions', 'Частые вопросы'],
    'İşletmenize Ücretsiz Bakalım mı?': ['Want a Quick Review of Your Business?', 'Хотите бесплатный разбор вашего бизнеса?'],
    'Karmaşık terimler yok. WhatsApp\'tan işletmenizin adını yazın, 15 dakikada inceleyip en hızlı müşteri getirecek yolu sade Türkçe ile anlatalım.': ['No jargon. Send your business name on WhatsApp for a quick 15-minute review and a clear action plan.', 'Без сложных терминов. Напишите название вашего бизнеса в WhatsApp — за 15 минут разберём текущую ситуацию и предложим понятный план.'],
    'Hizmet Verdiğimiz Alanya & Antalya Bölgeleri': ['Alanya & Antalya Areas We Serve', 'Районы Аланьи и Антальи, с которыми мы работаем'],
    'Alanya Merkez': ['Alanya Center', 'Центр Аланьи'],
    'Canlı Siteyi Aç ↗': ['Open Live Site ↗', 'Открыть живой сайт ↗'],
    'Benzer Proje İste →': ['Request a Similar Project →', 'Заказать похожий проект →'],
    'Proje Talebi Gönder →': ['Request a Quote →', 'Запросить предложение →'],
    'Proje detayını incele ↗': ['View case study ↗', 'Смотреть кейс ↗'],
    'Seçili çalışmalar': ['Selected work', 'Избранные проекты'],
    'Birlikte neler yapabiliriz?': ['What we can do together', 'Что мы можем сделать вместе'],

    // ozel-yazilim.html remaining links
    'Çalışan demoyu aç': ['Open interactive demo', 'Открыть рабочее демо'],
    'Yönetim paneli geliştirme': ['Admin panel development', 'Разработка панели управления'],
    'API entegrasyonu hizmeti': ['API integration service', 'Услуга интеграции API'],
    'Uzaktan çalışma ve teslim koşulları': ['Remote workflow & delivery terms', 'Удалённая работа и условия передачи'],
    'Yapay zekâ ve yazılım projelerimizi inceleyin': ['Explore AI & software projects', 'Смотреть проекты ИИ и ПО'],
    'Özel yazılım maliyet rehberi': ['Custom software cost guide', 'Гид по стоимости разработки ПО'],
    'Hazır ve özel yazılım karşılaştırması': ['Off-the-shelf vs. custom software', 'Готовое и заказное ПО: сравнение'],
    'Diğer yazılım projelerimizi inceleyin': ['Explore other software projects', 'Смотреть другие проекты ПО'],

    // web-tasarim.html
    'Bir tanıtım sitesiyle bir e-ticaret projesinin ihtiyaçları farklıdır. Kullanıcılarınızı ve iş akışınızı anlayarak kapsamı birlikte belirleriz.': ['A business showcase and an e-commerce store have different needs. We map your audience and workflow to define the exact scope together.', 'У сайта-визитки и интернет-магазина разные задачи. Мы разбираем ваш процесс и вместе определяем точный состав работ.'],
    'Size özel arayüz': ['Tailored interface design', 'Индивидуальный интерфейс'],
    'Mobil ve masaüstü düzeni': ['Responsive mobile & desktop layout', 'Адаптив под мобильные и ПК'],
    'İletişim ve teklif akışları': ['Clear contact & quote flows', 'Удобные формы связи и заявок'],
    'Ürün ve kategori yapısı': ['Product & category structure', 'Структура каталога и категорий'],
    'Ödeme ve kargo entegrasyonları': ['Payment & shipping integrations', 'Интеграция оплаты и доставки'],
    'Sipariş yönetimi': ['Order management', 'Управление заказами'],
    'E-ticaret projemi konuşalım ↗': ['Discuss my e-commerce project ↗', 'Обсудить интернет-магазин ↗'],
    'İçerik yönetimi': ['Content management', 'Управление контентом'],
    'API ve servis bağlantıları': ['API & service integrations', 'Подключение API и сервисов'],
    'Teknik SEO ve performans çalışmaları': ['Technical SEO & performance tuning', 'Техническое SEO и ускорение'],
    'E-ticaret, yönetim paneli, entegrasyonlar, alan adı ve hosting ihtiyaca göre değerlendirilir. Kapsam, ücret ve takvim karşılıklı görüşmeyle netleştirilir.': ['E-commerce, admin panels, integrations, domain, and hosting are scoped per project. Pricing and timeline are agreed before work begins.', 'Интернет-магазин, панель управления, интеграции, домен и хостинг оцениваются под задачу. Бюджет и сроки согласовываются до старта.'],
    'Tahmini çalışma süresi; sayfa yapısı, özellikler ve entegrasyonlara göre değerlendirilir. Takvim ve teslim adımları, çalışmaya başlamadan önce birlikte netleştirilir.': ['Timeline depends on page count, features, and integrations. Milestones and delivery dates are agreed upfront.', 'Сроки зависят от структуры страниц, функций и интеграций. График и этапы утверждаются заранее.'],
    'İhtiyaç, içerik ve sayfa yapısını belirleme': ['Define goals, content, and page structure', 'Определение целей, контента и структуры'],
    'Arayüz tasarımı ve onay': ['Interface design and approval', 'Дизайн интерфейса и согласование'],
    'Geliştirme, farklı ekranlarda kontrol ve yayına alma': ['Build, multi-screen testing, and launch', 'Разработка, проверка на всех экранах и запуск'],
    'Anlattıklarımızın ekrandaki karşılığı.': ['Live examples of what we build.', 'Живые примеры наших проектов.'],
    'Hizmetleri, telefon ve WhatsApp iletişimini bir araya getiren web deneyimi.': ['A fast service website uniting phone and WhatsApp contact.', 'Быстрый сайт услуг с прямым переходом на звонок и WhatsApp.'],
    'Botanik sanat ve ürün koleksiyonlarını öne çıkaran dijital vitrin.': ['A visual showcase highlighting botanical art and product collections.', 'Эстетичная витрина ботанического декора и коллекций.'],
    'Bir fikriniz ya da yenilemek istediğiniz bir siteniz varsa anlatın. Bütçeniz henüz belli olmasa da kapsamı birlikte belirleyebiliriz.': ['Share your idea or existing site you want to refresh. Even if your budget is not finalized yet, we can scope it together.', 'Расскажите о вашей идее или сайте, который нужно обновить. Даже если бюджет ещё не определён, поможем составить план.'],

    // dijital-reklam.html
    'Web siteniz': ['Your website', 'Ваш сайт'],
    'Markanız için birlikte çalışan kanallar.': ['Connected channels working together for your brand.', 'Связанные каналы, работающие на ваш бренд.'],
    'Hedef ve anahtar kelime planı': ['Goal & keyword planning', 'План целей и ключевых слов'],
    'Kampanya kurulumu ve yönetimi': ['Campaign setup & management', 'Настройка и ведение кампаний'],
    'Dönüşüm hedeflerinin belirlenmesi': ['Conversion tracking setup', 'Настройка целей и конверсий'],
    'İçerik ve kampanya planı': ['Content & campaign plan', 'Контент- и медиаплан'],
    'Görsel ve metin çalışmaları': ['Ad creatives & copywriting', 'Визуалы и рекламные тексты'],
    'Hedef kitle ve reklam yönetimi': ['Audience targeting & ad management', 'Таргетинг и управление рекламой'],
    'Google işletme profili': ['Google Business Profile', 'Профиль Google Business'],
    'Yerel hizmet sayfaları': ['Local service pages', 'Локальные страницы услуг'],
    'İçerik ve teknik iyileştirmeler': ['Content & technical improvements', 'Контентные и технические улучшения'],
    'Reklam bütçesini siz belirlersiniz. Kampanya, içerik üretimi ve raporlama seçenekleri görüşmede değerlendirilir. Kapsam, ücret ve takvim karşılıklı görüşmeyle netleştirilir.': ['You control your ad budget. Campaign structure, creatives, and reporting options are agreed upfront before launch.', 'Рекламный бюджет определяете вы. Состав кампаний, креативы и отчётность согласовываются до старта.'],
    'Başarıyı yalnızca görünürlükle değil, işletmeniz için anlamlı hedeflerle değerlendiririz. Arama, mesaj, form veya satış hedefini birlikte belirleriz.': ['We measure results by meaningful business actions—calls, messages, form inquiries, or sales—not just impressions.', 'Оцениваем результат по реальным действиям: звонкам, сообщениям, заявкам или продажам, а не только по показам.'],
    'Hedef, kitle, kanal ve bütçeyi belirleme': ['Define goals, audience, channels, and budget', 'Определение цели, аудитории, каналов и бюджета'],
    'İçerik, kampanya ve iletişim akışını hazırlama': ['Prepare creatives, campaigns, and contact flow', 'Подготовка креативов, кампаний и воронки связи'],
    'Sonuçları değerlendirme ve çalışmayı iyileştirme': ['Review performance and optimize continuously', 'Анализ результатов и регулярная оптимизация'],
    'İletişime açılan web deneyimleri.': ['Websites built to drive direct inquiries.', 'Сайты, нацеленные на прямые обращения.'],
    'Ev ve ofis temizliği hizmetleri için çok dilli web deneyimi.': ['Multilingual website for home and office cleaning services.', 'Многоязычный сайт для клининговых услуг для дома и офиса.'],
    'İşletmenizi, hedefinizi ve düşündüğünüz bütçeyi anlatın. İhtiyacınıza uygun kanalları ve çalışma kapsamını birlikte belirleyelim.': ['Share your business, goals, and approximate budget so we can recommend the right channels and scope.', 'Расскажите о вашем бизнесе, задачах и примерном бюджете — подберём подходящие каналы и план работ.'],

    // mobil-uygulama.html
    'iOS & Android': ['iOS & Android', 'iOS и Android'],
    'Arayüz + sunucu': ['UI + Backend', 'Интерфейс + сервер'],
    'API entegrasyonları': ['API integrations', 'Интеграции API'],
    'Trendyol · Resmî mağaza görseli ↗': ['Trendyol · Official store preview ↗', 'Trendyol · Официальный скриншот магазина ↗'],
    'Mobil deneyim örneğidir; geliştirdiğimiz bir uygulama değildir.': ['Mobile UX reference only; not an app developed by us.', 'Пример мобильного UX; не является нашим приложением.'],
    'Uygulamanızı konuşalım ↗': ['Discuss your app ↗', 'Обсудить приложение ↗'],
    'Arayüzden sunucu tarafına.': ['From interface to backend.', 'От интерфейса до серверной части.'],
    'İyi bir uygulama, doğru iş akışıyla başlar. İlk sürümde hangi özelliklerin gerekli olduğunu birlikte belirleyerek geliştirmeyi planlarız.': ['A great app starts with a clear user flow. We define the essential v1 features together before writing code.', 'Хорошее приложение начинается с понятного сценария. Вместе определяем ключевые функции для первой версии.'],
    'Ürün & deneyim': ['Product & UX', 'Продукт и UX'],
    'Kullanıcının uygulamada ne yapacağını ve bunu nasıl yapacağını netleştirelim.': ['Clarify what users do in the app and make every screen intuitive.', 'Проектируем понятные сценарии и удобные экраны приложения.'],
    'Kullanıcı akışları': ['User flows', 'Пользовательские сценарии'],
    'Ekran tasarımları': ['Screen designs', 'Дизайн экранов'],
    'İlk sürüm kapsamı': ['First-release (MVP) scope', 'Состав первой версии (MVP)'],
    'Uygulama & altyapı': ['App & Backend', 'Приложение и инфраструктура'],
    'Mobil arayüzü, verileri ve servisleri aynı ürünün parçaları olarak geliştirelim.': ['Build mobile screens, data models, and backend APIs as one cohesive product.', 'Разрабатываем мобильный интерфейс, базу данных и API как единый продукт.'],
    'iOS ve Android deneyimi': ['iOS and Android experience', 'Поддержка iOS и Android'],
    'Sunucu ve API bağlantıları': ['Server & API connections', 'Сервер и подключение API'],
    'Üyelik ve veri akışları': ['Authentication & data flows', 'Авторизация и потоки данных'],
    'Test & yayın hazırlığı': ['Testing & Store Launch', 'Тестирование и публикация'],
    'Gerçek kullanım senaryolarını ve farklı ekranları birlikte kontrol edelim.': ['Test real user flows across screen sizes before store submission.', 'Проверяем реальные сценарии на разных экранах перед публикацией.'],
    'Cihaz ve ekran kontrolleri': ['Device & screen checks', 'Проверка на разных экранах'],
    'Hata ve performans çalışmaları': ['Bug fixes & performance tuning', 'Исправление ошибок и оптимизация'],
    'Mağaza yayın hazırlığı': ['App Store & Play Store prep', 'Подготовка к публикации в магазинах'],
    'Ödeme, bildirim, yönetim paneli, mağaza hesapları ve üçüncü taraf servisler ihtiyaca göre değerlendirilir. Kapsam, ücret ve takvim karşılıklı görüşmeyle netleştirilir.': ['Payments, push notifications, admin panels, store accounts, and third-party APIs are scoped per project before work starts.', 'Платежи, уведомления, панель управления и аккаунты магазинов оцениваются под задачу и согласовываются до старта.'],
    'Önce ihtiyaç.': ['Needs first.', 'Сначала задача.'],
    'Sonra doğru özellikler.': ['Then the right features.', 'Затем нужные функции.'],
    'Özelliklerin sayısı, entegrasyonlar ve test kapsamı teslim takvimini belirler. Geliştirme ve mağaza değerlendirme adımlarını ayrı ayrı planlarız.': ['Feature count, integrations, and QA scope determine the timeline. Build and store review milestones are planned separately.', 'Сроки зависят от объёма функций, интеграций и тестов. Разработку и модерацию в магазинах планируем отдельно.'],
    'Kullanıcı ihtiyacı ve ilk sürümü belirleme': ['Define user needs and v1 scope', 'Определение потребностей и состава v1'],
    'Arayüz ve uygulama geliştirme': ['Interface design and app build', 'Дизайн и разработка приложения'],
    'Test, yayın hazırlığı ve destek kapsamını netleştirme': ['QA testing, launch prep, and support plan', 'Тестирование, публикация и план поддержки'],
    'Uygulama fikrinizi konuşalım.': ['Let’s discuss your app idea.', 'Обсудим идею вашего приложения.'],
    'Uygulama fikrinizi, ekranlarını ve teknik ihtiyaçlarını birlikte değerlendirelim. İlk sürüm için uygun kapsamı konuşalım.': ['Share your app concept, key screens, and technical needs so we can scope a realistic first release.', 'Расскажите об идее, экранах и задачах — вместе определим реалистичный план первой версии.'],

    // proje-alanya-klima.html & proje-eliva-moss.html
    'Alanya’da acil klima temizliği ve tamiri arayan kullanıcıların telefondan tek dokunuşla güven duyup arayabileceği hızlı bir web ve Harita altyapısı.': ['A fast mobile web and Google Maps setup so local customers searching for urgent AC cleaning or repair can call with one tap.', 'Быстрый мобильный сайт и Google Карты, чтобы клиенты в Аланье, ищущие срочную чистку или ремонт кондиционера, могли позвонить в один клик.'],
    'Saniyesinde açılan mobil öncelikli web tasarımı, Alanya mahallelerine özel yerel SEO metinleri ve Google İşletme Profili optimizasyonu.': ['Fast mobile-first web design, neighborhood-level local SEO content across Alanya, and Google Business Profile optimization.', 'Быстрый мобильный сайт, локальное SEO по районам Аланьи и оптимизация профиля Google Business.'],
    'Organik Google aramaları ve Haritalar üzerinden doğrudan telefon ve WhatsApp randevusu üreten canlı ticari vitrin.': ['A live commercial website generating direct phone and WhatsApp bookings from organic Google Search and Maps.', 'Действующий коммерческий сайт, приводящий прямые звонки и заявки в WhatsApp из поиска Google и Карт.'],
    'Üst segment mimari ve dekorasyon müşterilerine markanın doğal dokusunu ve ürün kalitesini ilk saniyede hissettirmek.': ['Conveying the brand’s natural craft and product quality immediately to architectural and interior design clients.', 'Передать природную эстетику бренда и качество продукции клиентам из сферы архитектуры и дизайна с первых секунд.'],
    'Minimalist tipografi, hızlı yüklenen WebP koleksiyon görselleri ve doğrudan teklif/iletişim akışı.': ['Minimalist typography, fast-loading WebP collection imagery, and a direct inquiry flow.', 'Минималистичная типографика, быстрые WebP-галереи коллекций и удобная форма обращения.'],
    'Hem kurumsal referans hem de dijital ürün kataloğu olarak aktif kullanılan modern marka vitrini.': ['A live modern brand showcase actively used both as a corporate portfolio and digital product catalog.', 'Современная витрина бренда, работающая как корпоративное портфолио и цифровой каталог продукции.'],

    // yonetim-paneli-demo.html
    'CANLI ARAYÜZ DEMOSU': ['LIVE UI DEMO', 'ЖИВОЕ ДЕМО ИНТЕРФЕЙСА'],
    'Sipariş & Müşteri Çalışma Alanı': ['Orders & Customer Workspace', 'Рабочая область заказов и клиентов'],
    'Örnek verileri sıfırla': ['Reset sample data', 'Сбросить тестовые данные'],
    'Toplam sipariş': ['Total orders', 'Всего заказов'],
    'Devam eden': ['In progress', 'В работе'],
    'Örnek toplam tutar': ['Sample total value', 'Тестовая сумма'],
    'Örnek işletme': ['Sample business', 'Тестовая компания'],
    'Tutar (TL)': ['Amount (TRY)', 'Сумма (TL)'],
    'Örnek sipariş ekle': ['Add sample order', 'Добавить тестовый заказ'],
    'Sipariş veya müşteri ara': ['Search order or customer', 'Поиск заказа или клиента'],
    'Durum filtresi': ['Status filter', 'Фильтр по статусу'],
    'İşletmenize özel yönetim paneli kuralım.': ['Let’s build a custom admin panel for your business.', 'Создадим панель управления под ваш бизнес.'],
    'WhatsApp bildirimleri, kullanıcı yetkileri ve veritabanı bağlantısıyla tam size özel sistemler.': ['Tailored systems with WhatsApp alerts, user roles, and database integrations.', 'Индивидуальные системы с уведомлениями в WhatsApp, ролями пользователей и базой данных.'],
    'Proje hakkında doğrudan iletişim': ['Direct project contact', 'Прямая связь по проекту'],

    // alanya-google-harita-ekleme.html
    '1. Sıfırdan Harita Açma': ['1. New Map Listing Setup', '1. Регистрация на картах с нуля'],
    'Dükkanınızı, ofisinizi, otelinizi veya servisinizi doğru konum, telefon numarası, çalışma saatleri ve fotoğraflarla Google Haritalar\'a eksiksiz ekliyoruz.': ['We register your shop, office, hotel, or service on Google Maps with accurate pin location, phone number, hours, and photos.', 'Добавляем ваш магазин, офис, отель или сервис на Google Карты с точной геометкой, телефоном, графиком работы и фото.'],
    '2. Doğrulama & Askı Sorunu Çözümü': ['2. Verification & Suspension Help', '2. Подтверждение и снятие блокировок'],
    'Doğrulama kodu gelmiyor, video doğrulama geçmiyor veya haritam kapandı/askıya alındı diyorsanız işletmenizi yasal ve temiz şekilde aktif hale getiriyoruz.': ['If your code never arrives, video verification fails, or your profile is suspended, we guide clean, policy-compliant recovery.', 'Если не приходит код, не проходит видеоподтверждение или профиль заблокирован — помогаем корректно восстановить карточку.'],
    '3. Haritada Üst Sıraya Çıkma': ['3. Local Ranking Optimization', '3. Рост позиций в локальном поиске'],
    'Bölgenizde biri hizmetinizi arattığında haritada ilk 3\'te çıkmanız için doğru kategori, hizmet listesi, fotoğraf ve yorum düzenlemesini yapıyoruz.': ['We optimize categories, service lists, photos, and profile completeness to strengthen your local Google Maps visibility.', 'Настраиваем категории, перечень услуг, фото и структуру профиля для повышения видимости на Google Картах.'],
    '4. Telefonla Direkt Arama Alma': ['4. Direct Call & Direction Setup', '4. Прямые звонки и маршруты'],
    'Müşteri haritada sizi gördüğünde tek tuşla telefonunuzu arasın, yol tarifi alsın veya WhatsApp\'tan size yazsın diye her detayı ayarlıyoruz.': ['Every detail is configured so customers finding you on Maps can call, get directions, or message you on WhatsApp in one tap.', 'Настраиваем профиль так, чтобы клиент с карты мог в один клик позвонить, построить маршрут или написать в WhatsApp.'],
    'Adım 1: WhatsApp\'tan dükkanınızın adını ve adresini gönderiyorsunuz (5 dakika).': ['Step 1: Send your business name and address via WhatsApp (5 minutes).', 'Шаг 1: Отправляете название и адрес компании в WhatsApp (5 минут).'],
    'Adım 2: Harita kurulumunuzu, telefon bağlantınızı, fotoğraflarınızı ve hizmetlerinizi biz eksiksiz hazırlıyoruz.': ['Step 2: We prepare your map listing, phone link, photos, and service details completely.', 'Шаг 2: Полностью оформляем карточку, контакты, фотографии и перечень услуг.'],
    'Adım 3: Haritanız onaylanıp Google\'da arayan müşterilerin karşısına çıkmaya başlıyor.': ['Step 3: Once verified, your business appears to customers searching on Google.', 'Шаг 3: После подтверждения ваша компания появляется в поиске Google и на Картах.'],
    'Google Haritalara dükkan eklemek için ne gerekiyor?': ['What is needed to list a business on Google Maps?', 'Что нужно для добавления бизнеса на Google Карты?'],
    'Sadece işletmenizin adı, açık adresi, telefon numarası, çalışma saatleri ve birkaç gerçek fotoğrafı yeterlidir. Teknik hiçbir şey bilmenize gerek yok, tüm kurulumu biz yapıyoruz.': ['Just your business name, full address, phone number, working hours, and a few real photos—we handle all technical setup.', 'Достаточно названия, адреса, телефона, графика работы и нескольких реальных фото — всю настройку выполняю я.'],
    'Harita doğrulama kodu gelmiyor veya haritam kapandı, açabilir misiniz?': ['My verification code isn’t arriving or my listing was suspended—can you help?', 'Не приходит код подтверждения или карточку заблокировали — поможете?'],
    'Evet. Google Harita doğrulama sorunlarında, yanlış bilgi yüzünden askıya alınan hesaplarda ve adres güncellemelerinde işletmenizi kurallara uygun şekilde tekrar yayına alıyoruz.': ['Yes. We assist with verification issues, address updates, and policy-compliant reinstatement of suspended listings.', 'Да, помогаем пройти подтверждение, исправить ошибки адреса и подать корректную апелляцию по правилам Google.'],
    'Haritaya ekledikten kaç gün sonra Google\'da çıkarız?': ['How many days after setup will we appear on Google?', 'Через сколько дней бизнес появится в Google?'],
    'Doğrulama tamamlandıktan sonra işletmeniz genelde 24–72 saat içinde Google Haritalar\'da görünmeye başlar; düzenli fotoğraf ve yorumlarla üst sıralara yerleşir.': ['After verification, listings typically appear within 24–72 hours and gain stronger visibility with consistent photos and reviews.', 'После подтверждения карточка обычно появляется за 24–72 часа и постепенно растёт благодаря фото и отзывам.'],
    'Sadece Alanya\'da mı hizmet veriyorsunuz?': ['Do you only work with businesses in Alanya?', 'Вы работаете только в Аланье?'],
    'Merkezimiz Alanya\'dadır ancak Google Harita kurulumu ve üst sıra düzenlemesini Türkiye\'nin her şehrindeki işletmelere uzaktan aynı gün içinde yapıyoruz.': ['We are based in Alanya, and we provide remote Google Maps setup and optimization for businesses across Türkiye and worldwide.', 'Мы находимся в Аланье, но настраиваем Google Карты удалённо для бизнеса по всей Турции и за рубежом.'],

    // google-harita-dogrulama-aski-cozumu.html
    '1. Neden Askıya Alınır?': ['1. Why Profiles Get Suspended', '1. Почему профиль блокируют?'],
    'Genelde işletme adına gereksiz kelimeler doldurmak, aynı adreste birden fazla harita açmak veya adres/telefonu üst üste değiştirmek Google\'ın otomatik filtresine takılır.': ['Keyword-stuffing the business name, duplicate listings at one address, or rapid address/phone edits commonly trigger Google’s automated filter.', 'Обычно автоматический фильтр Google срабатывает из-за лишних ключевых слов в названии, дублей по одному адресу или частых правок.'],
    '2. Tek İtiraz Hakkını Yakmayın': ['2. Don’t Waste Your Appeal', '2. Не тратьте попытку апелляции впустую'],
    'Eksik belgeyle veya sorunu düzeltmeden Google\'a \'açın\' diye itiraz göndermek ret yemenize yol açar. Önce profildeki hatayı temizleyip sonra eksiksiz kanıtlarla başvuruyoruz.': ['Submitting an appeal without fixing the underlying violation or attaching complete proof leads to rejection. We clean the profile first, then file with proper evidence.', 'Подача апелляции без исправления ошибки и полных документов ведёт к отказу. Сначала приводим профиль в порядок, затем подаём доказательства.'],
    '3. Video Doğrulama Neden Geçmez?': ['3. Why Video Verification Fails', '3. Почему не проходит видеоподтверждение?'],
    'Videoda sokak tabelası, bina girişi, iş yeri tabelası ve çalışma ortamının tek seferde kesintisiz gösterilmesi gerekir. Size tam 30 saniyelik çekim planını veriyoruz.': ['The video must show street sign, building entrance, business signage, and workspace in one continuous shot. I give you an exact 30-second shot checklist.', 'В одном непрерывном ролике нужно показать улицу, вход, вывеску и рабочее место. Даю точный план съёмки на 30 секунд.'],
    '4. Evden Çalışanlar İçin Güvenli Kurulum': ['4. Safe Setup for Service-Area Businesses', '4. Безопасная настройка для выездных услуг'],
    'Tabelalı dükkanınız yoksa adresinizi gizli tutup \'Hizmet Bölgesi\' olarak doğru ayarlıyoruz; böylece haritanız bir daha askıya alınmıyor.': ['Without storefront signage, we configure a Service-Area Business with a hidden street address so it stays compliant.', 'Если нет офиса с вывеской, настраиваем скрытый адрес и «Зону обслуживания» по правилам Google, чтобы избежать повторных блокировок.'],
    'Adım 1: WhatsApp\'tan askıya alınan veya doğrulanmayan haritanızın ekran görüntüsünü atın.': ['Step 1: Send a screenshot of your suspended or unverified listing on WhatsApp.', 'Шаг 1: Пришлите скриншот заблокированной или неподтверждённой карточки в WhatsApp.'],
    'Adım 2: Haritanızın neden takıldığını ücretsiz inceleyip düzeltilmesi gereken yerleri belirleyelim.': ['Step 2: We review why it was flagged and list every fix needed.', 'Шаг 2: Бесплатно проверяем причину блокировки и составляем список исправлений.'],
    'Adım 3: Temiz başvuru ve doğru kanıtlarla haritanızı tekrar müşterilerin karşısına çıkaralım.': ['Step 3: We submit a clean appeal with complete evidence to restore visibility.', 'Шаг 3: Подаём корректную апелляцию с нужными документами для восстановления профиля.'],
    'Askıya alınan Google Harita hesabı geri açılır mı?': ['Can a suspended Google Maps profile be reinstated?', 'Можно ли восстановить заблокированный профиль Google Карт?'],
    'İşletmeniz gerçek bir işletmeyse ve doğru belgelerle (vergi levhası, tabela veya fatura kanıtı) temiz bir itiraz yapılırsa büyük çoğunluğu geri açılır.': ['If your business is legitimate and we submit a clean appeal with official documents (tax certificate, signage, or utility bill), most profiles are reinstated.', 'Если бизнес реальный и подана грамотная апелляция с документами (налоговое свидетельство, вывеска, счета), большинство профилей восстанавливают.'],
    'Posta kartı veya SMS kodu gelmiyor, ne yapmalıyım?': ['Postcard or SMS code is not arriving—what should I do?', 'Не приходит письмо или SMS-код — что делать?'],
    'Google Türkiye\'de artık çoğu işletmeden posta kodu yerine kısa işletme videosu istiyor. Doğru açılarla çekilen 30 saniyelik video genelde 1–5 iş gününde onaylanır.': ['Google now mostly requires a short verification video instead of a postcard. A properly filmed 30-second video is typically reviewed in 1–5 business days.', 'Google сейчас чаще просит короткое видео вместо почтового кода. Грамотно снятое 30-секундное видео обычно проверяют за 1–5 рабочих дней.'],
    'Haritam açılınca eski yorumlarım silinir mi?': ['Will my old reviews be lost after reinstatement?', 'Сохранятся ли старые отзывы после восстановления?'],
    'Aynı profil üzerinden askı kaldırıldığında eski müşteri yorumlarınız ve puanlarınız korunur.': ['When the suspension is lifted on the existing profile, your previous reviews and ratings remain intact.', 'При снятии блокировки с того же профиля все прежние отзывы и рейтинг сохраняются.'],
    'Bu işlem için Alanya\'da olmam şart mı?': ['Do I need to be in Alanya for this service?', 'Обязательно ли находиться в Аланье?'],
    'Hayır, Türkiye\'nin tüm şehirlerindeki işletmelere uzaktan WhatsApp ve ekran paylaşımıyla aynı gün destek veriyoruz.': ['No—we provide remote same-day support via WhatsApp and screen sharing for businesses anywhere.', 'Нет — мы помогаем удалённо по WhatsApp и демонстрации экрана бизнесу из любого города.'],

    // alanya-instagram-reklam-verme.html
    '1. Boşa Para Yakmayan Reklam': ['1. Targeted Ads Without Wasted Spend', '1. Таргетинг без слива бюджета'],
    'Rastgele kişilere değil; sadece sizin ilçenizde, mahallenizde veya Alanya\'daki turistlere özel hedefli Instagram reklamı açıyoruz.': ['We target people in your exact district, neighborhood, or tourists currently in Alanya—never random broad audiences.', 'Показываем рекламу только жителям вашего района или туристам в Аланье, а не случайной аудитории.'],
    '2. Dikkat Çeken Reklam Videoları': ['2. Engaging Short Ad Videos', '2. Цепляющие рекламные видео'],
    'Elinde profesyonel video olmayan işletmeler için telefon ekranına tam uyan, dikkat çekici yeni nesil tanıtım ve reklam videoları hazırlıyoruz.': ['For businesses without studio footage, we produce vertical mobile-first promotional videos built to stop scrolling.', 'Если у вас нет готовых роликов, создаём вертикальные промо-видео под экран смартфона.'],
    '3. Gece-Gündüz Otomatik Mesaj': ['3. 24/7 Automated DM Replies', '3. Автоответы в Директ 24/7'],
    'Siz uyurken veya işinizle ilgilenirken Instagram DM\'den veya WhatsApp\'tan \'Fiyat nedir? Yeriniz nerede?\' yazan müşteriye saniyeler içinde otomatik cevap ve randevu veriyoruz.': ['When customers message asking for price or location while you are busy, automated DM/WhatsApp flows reply in seconds.', 'Пока вы заняты или отдыхаете, автоответчик в Директ и WhatsApp за секунды отвечает на вопросы о цене, адресе и записи.'],
    '4. Direkt WhatsApp\'a Müşteri Çekme': ['4. Direct-to-WhatsApp Lead Flow', '4. Прямые обращения в WhatsApp'],
    'Reklamı gören kişi tek tuşla sizin WhatsApp hattınıza düşüyor; sadece gerçek soru soran, randevu veya sipariş vermek isteyen kişilerle konuşuyorsunuz.': ['Viewers tap once to message your WhatsApp directly, so you speak with people actively asking to book or buy.', 'После клика по рекламе клиент сразу попадает в ваш WhatsApp — вы общаетесь с заинтересованными покупателями.'],
    'Adım 1: Ne iş yaptığınızı ve hangi müşteriye ulaşmak istediğinizi WhatsApp\'tan kısaca anlatıyorsunuz.': ['Step 1: Briefly share your business and target audience on WhatsApp.', 'Шаг 1: Кратко расскажите в WhatsApp о вашем бизнесе и целевой аудитории.'],
    'Adım 2: Reklam videonuzu, yazınızı ve otomatik mesaj cevaplama sisteminizi hazırlayıp size gösteriyoruz.': ['Step 2: We prepare your ad video, copy, and automated reply workflow for your approval.', 'Шаг 2: Готовим рекламное видео, текст и сценарий автоответов и показываем вам.'],
    'Adım 3: Reklamı yayına alıyoruz; müşteriler doğrudan Instagram DM ve WhatsApp\'ınızdan yazmaya başlıyor.': ['Step 3: We launch the campaign so inquiries flow directly to your Instagram DM and WhatsApp.', 'Шаг 3: Запускаем рекламу — заявки начинают поступать прямо в Директ и WhatsApp.'],
    'Instagram reklam vermek için ne kadar bütçe gerekir?': ['How much budget is needed for Instagram ads?', 'Какой бюджет нужен для рекламы в Instagram?'],
    'Günlük çok küçük bütçelerle bile başlanabilir. Önemli olan çok para harcamak değil, reklamı doğru kişilere ve doğru video ile göstermektir. Bütçenizi birlikte planlıyoruz.': ['You can start with a modest daily test budget. What matters most is showing the right creative to the right local audience.', 'Можно начать с небольшого дневного тестового бюджета. Главное — точный таргетинг и сильный креатив.'],
    'Reklamdan mesaj gelince ben yetişemiyorum, otomatik cevap sistemi nasıl çalışıyor?': ['How does the automated reply system work when messages arrive?', 'Как работают автоответы, если я не успеваю отвечать?'],
    'Instagram DM ve WhatsApp hattınıza özel akıllı asistan bağlıyoruz. Müşteri fiyat, konum, saat veya randevu sorduğunda Türkçe, İngilizce, Rusça veya Almanca anında cevap veriyor.': ['We connect an automated reply flow to your Instagram DM and WhatsApp to answer common price, location, and hours questions in TR/EN/RU/DE.', 'Подключаем сценарий автоответов в Instagram DM и WhatsApp — он отвечает на вопросы о ценах, адресе и графике на TR/EN/RU/DE.'],
    'Yabancı turistlere ayrı reklam açabilir miyiz?': ['Can we run separate ads for foreign tourists?', 'Можно ли запустить отдельную рекламу на иностранных туристов?'],
    'Evet. Alanya\'da bulunan İngilizce, Almanca veya Rusça telefon kullanan turistlere kendi dillerinde ayrı reklam gösterebiliyoruz.': ['Yes—we can target tourists in Alanya by device language (English, Russian, German) with localized creatives.', 'Да, мы настраиваем отдельные кампании на туристов в Аланье по языку устройства (русский, английский, немецкий).'],
    'Hangi sektörler için daha çok işe yarıyor?': ['Which industries benefit most?', 'Для каких сфер это работает лучше всего?'],
    'Masaj & spa salonları, güzellik merkezleri, kuaförler, restoranlar, klinikler, emlakçılar, oto kiralama ve yerel esnaflar için her gün sıcak müşteri mesajı getirir.': ['Spas, beauty salons, barbers, restaurants, clinics, real estate agencies, car rentals, and local service providers.', 'Спа-салоны, центры красоты, рестораны, клиники, агентства недвижимости, прокат авто и локальные сервисы.'],

    // instagram-reklam-maliyeti-ne-kadar.html
    '1. Günlük Ne Kadarla Başlanır?': ['1. What Daily Budget to Start With?', '1. С какого дневного бюджета начать?'],
    'Yerel bir işletme (Alanya veya tek bir ilçe) için günlük 250–500 TL arası test bütçesiyle bile gerçek WhatsApp ve DM müşteri mesajları gelmeye başlar.': ['For a local business in one district, even a modest daily test budget (around 250–500 TRY/day) is enough to start testing message campaigns.', 'Для локального бизнеса в одном районе даже тестовый бюджет от 250–500 TL в день позволяет проверить отклик в WhatsApp и Директ.'],
    '2. \'Öne Çıkar\' Tuşu Neden Para Yakar?': ['2. Why the “Boost Post” Button Wastes Budget', '2. Почему кнопка «Продвигать» сливает бюджет?'],
    'Telefon uygulamasındaki \'Öne Çıkar\' butonu reklamı genelde sadece beğeni atanlara gösterir ve ekstra komisyon keser. Profesyonel panelden doğrudan mesaj ve randevu odaklı kurulum çok daha ucuzdur.': ['The in-app Boost button optimizes for likes and adds app-store fees. Setting up message-focused campaigns in Meta Ads Manager is far more efficient.', 'Кнопка «Продвигать» в приложении часто ведёт на лайки и берёт лишнюю комиссию. Настройка через Ads Manager на сообщения заметно выгоднее.'],
    '3. Video Kalitesi Maliyeti Yarıya İndirir': ['3. Strong Video Creatives Lower Ad Costs', '3. Качественное видео снижает цену заявки'],
    'İlk 3 saniyede dikkat çeken dikey bir tanıtım videosu, sıradan bir fotoğrafa göre aynı parayla 2–3 kat daha fazla müşteri mesajı getirir.': ['A vertical video that hooks attention in the first 3 seconds consistently outperforms static photos for cost per inquiry.', 'Вертикальное видео, цепляющее в первые 3 секунды, обычно даёт больше обращений за тот же бюджет, чем обычное фото.'],
    '4. Hızlı Cevap = Satış': ['4. Fast Replies = Bookings', '4. Быстрый ответ = заказ'],
    'Reklamdan yazan müşteriye 1 saat sonra dönerseniz başka yere gider. 7/24 otomatik DM/WhatsApp cevaplama sistemiyle her mesajı anında yakalıyoruz.': ['If an inquiry waits an hour for a reply, the lead moves on. Automated DM/WhatsApp flows respond immediately.', 'Если отвечать клиенту через час, он уходит к конкурентам. Автоответы в DM и WhatsApp фиксируют обращение сразу.'],
    'Adım 1: Sektörünüzü ve aylık ayırabileceğiniz reklam bütçesini WhatsApp\'tan paylaşın.': ['Step 1: Share your industry and monthly ad budget on WhatsApp.', 'Шаг 1: Напишите вашу сферу и планируемый месячный бюджет в WhatsApp.'],
    'Adım 2: Boşa harcama yapmadan günde kaç müşteri mesajı alabileceğinizi netçe hesaplayalım.': ['Step 2: We map a clean test budget and realistic expectations without wasted spend.', 'Шаг 2: Составим прозрачный тестовый план без лишних трат.'],
    'Adım 3: Reklam videonuzu, hedeflemenizi ve otomatik mesaj sisteminizi kurup yayına alalım.': ['Step 3: We set up your ad creative, targeting, and quick-reply flow and launch.', 'Шаг 3: Подготовим креатив, таргетинг и автоответы и запустим кампанию.'],
    'Instagram reklam parasını kime ödüyorum?': ['Who do I pay the Instagram ad budget to?', 'Кому я плачу за рекламный бюджет Instagram?'],
    'Reklam bütçesi doğrudan sizin kendi kartınızdan Instagram\'a ödenir, her kuruşunu kendi ekranınızdan şeffaf şekilde görürsünüz.': ['Your ad spend is paid directly from your own card to Meta/Instagram, with 100% transparency in your own ad account.', 'Рекламный бюджет списывается напрямую с вашей карты в Meta/Instagram — вы видите все расходы в своём кабинете.'],
    'Ayda 5.000 TL bütçeyle müşteri gelir mi?': ['Can a 5,000 TRY monthly budget bring inquiries?', 'Хватит ли бюджета 5 000 TL в месяц для старта?'],
    'Doğru ilçe/turist hedeflemesi ve dikkat çeken video ile yerel bir işletmede 5.000 TL bütçe bile düzenli randevu ve WhatsApp araması getirmeye yeterlidir.': ['With tight local/tourist targeting and strong vertical video, a 5,000 TRY monthly test budget is a practical starting point for local services.', 'При точном локальном таргетинге и хорошем видео бюджет 5 000 TL в месяц — рабочая точка старта для локального бизнеса.'],
    'Reklam hesabım kısıtlandı veya reklam veremiyorum, çözebilir misiniz?': ['My ad account is restricted—can you help?', 'Мой рекламный аккаунт ограничен — сможете помочь?'],
    'Evet. Ödeme, sayfa bağlantısı ve reklam kısıtlama sorunlarını inceleyip temiz ve sağlıklı bir reklam altyapısı kuruyoruz.': ['Yes. We review billing, page connection, and policy restrictions to build a clean, compliant ad setup.', 'Да, проверяем настройки оплаты, привязку страницы и ограничения, чтобы выстроить стабильную рекламную связку.'],
    'İlk görüşme ve hesap incelemesi ücretli mi?': ['Is the initial consultation or account review paid?', 'Платная ли первичная консультация и разбор аккаунта?'],
    'Hayır, Instagram sayfanızı ve önceki reklamlarınızı 15 dakikada ücretsiz inceleyip eksikleri söylüyoruz.': ['No—a quick 15-minute review of your Instagram page and past ads is free.', 'Нет — 15-минутный разбор вашей страницы и прошлых кампаний бесплатный.'],

    // alanya-isletme-reklam-musteri-bulma.html
    '1. Yabancı Turistlere Ulaşma': ['1. Reaching International Tourists', '1. Выход на иностранных туристов'],
    'Alanya\'ya gelen İngiliz, Alman, Rus ve İskandinav turistlerin telefonlarında kendi dillerinde karşısına çıkan Google ve Instagram reklamları kuruyoruz.': ['We run multilingual Google and Instagram ads tailored to British, German, Russian, and Scandinavian visitors in Alanya.', 'Настраиваем рекламу в Google и Instagram на родном языке для туристов из России, Европы и Скандинавии в Аланье.'],
    '2. Google Arama & Harita Gücü': ['2. Google Search & Maps Visibility', '2. Сила Google Поиска и Карт'],
    'Biri \'Alanya masaj\', \'Alanya oto kiralama\', \'Alanya tesisatçı\' veya \'Alanya restoran\' yazdığında en üstte sizin telefonunuzun çıkmasını sağlıyoruz.': ['When someone searches local services in Alanya, we optimize your website and Google Maps profile to appear clearly with direct contact.', 'Когда клиенты ищут услуги в Аланье, ваш сайт и профиль на Google Картах показываются с удобной кнопкой связи.'],
    '3. Airbnb, Booking & Konaklama Desteği': ['3. Airbnb, Booking & Hospitality Support', '3. Поддержка Airbnb, Booking и отелей'],
    'Otel, apart ve günlük kiralık daireler için platform kurulumu, fotoğraf/açıklama düzeni ve daha fazla yabancı misafir alma rehberliği veriyoruz.': ['Guidance on listing setup, photos, descriptions, and direct website visibility for hotels, aparts, and rentals.', 'Помощь с оформлением карточек, описаний и прямого сайта для отелей, апартаментов и аренды.'],
    '4. Ücretsiz 15 Dakikalık Ön İnceleme': ['4. Free 15-Minute Review', '4. Бесплатный разбор за 15 минут'],
    'Mevcut Instagram sayfanıza, Google Haritanıza ve web sitenize ücretsiz bakıp \'Neden müşteri gelmiyor, neyi düzeltirsek işler açılır?\' netçe söylüyoruz.': ['We review your Instagram, Google Maps, and website for free and point out the exact fixes that matter most.', 'Бесплатно проверяем ваш Instagram, Google Карты и сайт и честно показываем, что нужно улучшить.'],
    'Adım 1: WhatsApp\'tan işletmenizin adını yazın, 15 dakikada ücretsiz inceleyelim.': ['Step 1: Send your business name on WhatsApp for a free 15-minute review.', 'Шаг 1: Напишите название вашей компании в WhatsApp для бесплатного 15-минутного разбора.'],
    'Adım 2: Sizin sektörünüze en hızlı müşteri getirecek sade planı (Harita + Instagram + Web) çıkaralım.': ['Step 2: We outline a clear Maps + Instagram + Web plan tailored to your business.', 'Шаг 2: Составим понятный план (Карты + Instagram + Сайт) под вашу нишу.'],
    'Adım 3: Kurulumu yapıp düzenli telefon araması ve WhatsApp mesajı almaya başlayın.': ['Step 3: We build and launch the setup so inquiries come directly to your phone and WhatsApp.', 'Шаг 3: Запускаем систему, чтобы клиенты обращались напрямую по телефону и в WhatsApp.'],
    'İnternet işlerinden hiç anlamıyorum, yine de çalışabilir miyiz?': ['I’m not technical at all—can we still work together?', 'Я совсем не разбираюсь в интернете — сможем ли мы работать?'],
    'Kesinlikle evet. Karmaşık İngilizce terimlerle kafanızı karıştırmıyoruz; her şeyi sade Türkçe anlatıyor, bütün teknik kurulumu sizin yerinize biz yapıyoruz.': ['Absolutely. No technical jargon—everything is explained plainly and I handle the entire technical setup for you.', 'Конечно. Без сложных терминов — всё объясняю простым языком и беру техническую часть на себя.'],
    'Turist müşterilere yabancı dilde nasıl cevap vereceğiz?': ['How do we reply to tourists in foreign languages?', 'Как отвечать туристам на иностранных языках?'],
    'WhatsApp ve Instagram\'a kurduğumuz akıllı mesaj sistemi sayesinde turist İngilizce, Almanca veya Rusça yazsa bile sistem onun dilinde kibar şekilde cevap verip size Türkçe özet geçer.': ['With multilingual WhatsApp/Instagram reply templates and assistants, guests receive polite answers in EN/RU/DE while you stay in control.', 'С многоязычными сценариями в WhatsApp и Instagram гости получают вежливые ответы на своём языке.'],
    'İlk inceleme ücretli mi?': ['Is the initial review paid?', 'Платный ли первый разбор?'],
    'Hayır, işletmenizin Google Harita, web sitesi ve Instagram ön incelemesi tamamen ücretsizdir.': ['No—the initial review of your Google Maps, website, and Instagram is completely free.', 'Нет — первичный разбор Google Карт, сайта и Instagram полностью бесплатный.'],
    'Alanya\'da yüz yüze görüşebiliyor muyuz?': ['Can we meet in person in Alanya?', 'Можно ли встретиться лично в Аланье?'],
    'Evet, Alanya merkezdeyiz. İsterseniz yüz yüze, isterseniz telefon/WhatsApp üzerinden hızlıca görüşüp başlayabiliriz.': ['Yes, I am based in Alanya—we can meet in person or get started right away over phone/WhatsApp.', 'Да, я нахожусь в Аланье — можем встретиться лично или быстро обсудить всё по телефону и WhatsApp.'],

    // alanya-insaat-emlak-web-reklam.html
    'Müteahhitler ve Emlak Ofisleri İçin Neler Kuruyoruz?': ['What We Build for Developers & Real Estate Agencies', 'Что мы создаём для застройщиков и агентств недвижимости'],
    '1. Çok Dilli Proje Vitrini (TR / EN / RU)': ['1. Multilingual Project Showcase (TR / EN / RU)', '1. Многоязычный сайт проектов (TR / EN / RU)'],
    'Devam eden ve tamamlanan projelerinizi, daire tiplerini ve konum avantajlarını telefonda kusursuz açılan lüks bir kurumsal sitede sergiliyoruz.': ['Showcase active and completed projects, floor plans, and locations in a fast, polished multilingual website.', 'Презентация строящихся и готовых объектов, планировок и локаций на быстром многоязычном сайте.'],
    '2. Google Arama & Haritalar Üst Sıra': ['2. Google Search & Maps Visibility', '2. Видимость в Google Поиске и Картах'],
    'Alanya\'da daire, villa veya inşaat firması arayan gerçek alıcıların karşısına ilk sırada çıkmanız için Google Ads ve Haritalar kurulumunu yapıyoruz.': ['We set up Google Ads and Google Maps so real buyers searching for apartments, villas, or developers in Alanya find you first.', 'Настраиваем Google Ads и Google Карты, чтобы реальные покупатели квартир и вилл в Аланье находили вашу компанию первыми.'],
    'Keşif': ['Discovery', 'Охват'],
    'İlgi': ['Interest', 'Интерес'],
    'Haritalar': ['Maps', 'Карты'],
    '3. Instagram & AI Tanıtım Videoları': ['3. Instagram & AI Promo Videos', '3. Instagram и ИИ-промо видео'],
    'Yerli ve yabancı yatırımcıya yönelik hedefli Meta reklamları ve 7/24 otomatik WhatsApp ön karşılama sistemiyle hiçbir alıcıyı kaçırmazsınız.': ['Targeted Meta ads for domestic and international buyers paired with fast WhatsApp greeting flows.', 'Таргетированная реклама Meta на локальных и зарубежных покупателей + быстрые ответы в WhatsApp.'],
    '4. Yüz Yüze Alanya Desteği': ['4. Direct Local Support in Alanya', '4. Прямая поддержка в Аланье'],
    'Alanya\'da birebir ulaşabileceğiniz, teknik dille oyalamayan, doğrudan sonuç ve telefon/satış odaklı tek muhatap.': ['One direct contact in Alanya focused on clear communication, clean execution, and real inquiries.', 'Один прямой контакт в Аланье без посредников — с фокусом на качество сайта и реальные обращения.'],
    'Kurumsal inşaat sitesi ne kadar sürede hazırlanır?': ['How long does a real estate/construction website take?', 'Сколько времени занимает создание сайта для застройщика?'],
    'Proje fotoğrafları ve bilgiler hazır olduğunda ortalama 3–7 iş günü içinde yayına alınır.': ['Once project photos and details are ready, launch typically takes 3–7 business days.', 'После получения фото и описаний объектов запуск обычно занимает 3–7 рабочих дней.'],
    'Yabancı yatırımcılara yönelik İngilizce/Rusça reklam veriyor musunuz?': ['Do you run English and Russian ads for foreign buyers?', 'Настраиваете ли вы рекламу на английском и русском для зарубежных покупателей?'],
    'Evet. Almanya, İngiltere, Rusya ve Türkiye\'deki alıcı kitlelerine özel çok dilli reklam ve WhatsApp yönlendirmesi kuruyoruz.': ['Yes—we build localized ad campaigns and WhatsApp routing for buyers in Germany, the UK, Russia, and Türkiye.', 'Да, запускаем многоязычные рекламные кампании и приём заявок в WhatsApp для покупателей из Европы, России и Турции.']
  };

  const norm = s => String(s || '').replace(/\s+/g, ' ').trim();

  function updateSeoMeta(lang) {
    const meta = META_DESC[page];
    if (meta && meta[lang]) {
      const mDesc = document.querySelector('meta[name="description"]');
      if (mDesc) mDesc.setAttribute('content', meta[lang]);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', meta[lang]);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && document.title) ogTitle.setAttribute('content', document.title);
  }

  function updateAriaLabels(lang) {
    document.querySelectorAll('[aria-label]').forEach(el => {
      if (el.id === 'theme-toggle-btn' || el.classList.contains('burger') || el.classList.contains('lang-seg-btn')) return;
      if (el.dataset.ariaOrig === undefined) {
        el.dataset.ariaOrig = el.getAttribute('aria-label') || '';
      }
      const orig = el.dataset.ariaOrig;
      const hit = ARIA_MAP[orig];
      if (!hit) return;
      if (lang === 'tr') el.setAttribute('aria-label', orig);
      else if (hit[lang]) el.setAttribute('aria-label', hit[lang]);
    });
  }

  function translateTextNodes(lang) {
    const candidates = document.querySelectorAll('h1,h2,h3,h4,p,li,a,span,button,summary,figcaption,label,option,caption,div.badge,div.eyebrow,div.kicker');
    candidates.forEach(el => {
      // Skip elements already explicitly managed by data-tr/data-en/data-ru or containing child elements (preserve icons/links)
      if (el.hasAttribute('data-tr') || el.hasAttribute('data-tr-html')) return;
      if (el.children.length > 0) return;

      if (el.dataset.trOrig === undefined) {
        const key = norm(el.textContent);
        if (DICT[key]) {
          el.dataset.trOrig = el.textContent;
          el.dataset.dictKey = key;
        }
      }
      const key = el.dataset.dictKey;
      if (!key || !DICT[key]) return;
      if (lang === 'tr') {
        el.textContent = el.dataset.trOrig;
      } else {
        el.textContent = lang === 'ru' ? DICT[key][1] : DICT[key][0];
      }
    });
  }

  // Selector-level translations for multi-line / specific hero elements
  const HERO_OVERRIDES = {
    'ozel-yazilim.html': {
      en: {
        '.detail-copy > p': 'I build web-based business software, admin dashboards, and API integrations for companies across Türkiye and worldwide. From requirements analysis to delivery, we work remotely to unify customer, order, and operations tracking in one system.',
        '.detail-actions .btn-primary': 'Discuss your software project ↗',
        '.detail-actions .btn-ghost': 'Explore scope ↓',
        '.detail-tags span:nth-child(1)': 'Admin dashboard',
        '.detail-tags span:nth-child(2)': 'Workflow automation',
        '.detail-tags span:nth-child(3)': 'API integration',
        '#kapsam .detail-heading .eyebrow': 'What can we build?',
        '#kapsam .detail-heading h2': 'When off-the-shelf tools fall short.',
        '#kapsam .detail-heading p': 'When your data is scattered across spreadsheets, repetitive manual steps slow down your team, or services do not talk to each other, we map the workflow first and prioritize the exact features needed.',
        '#kapsam .detail-card:nth-child(1) h3': 'Business software & admin panels',
        '#kapsam .detail-card:nth-child(1) p': 'Custom web interfaces tailored to how your team manages daily operations.',
        '#kapsam .detail-card:nth-child(1) li:nth-child(1)': 'Customer and order tracking',
        '#kapsam .detail-card:nth-child(1) li:nth-child(2)': 'User roles and permissions',
        '#kapsam .detail-card:nth-child(1) li:nth-child(3)': 'Reporting and data export',
        '#kapsam .detail-card:nth-child(2) h3': 'Workflow automation',
        '#kapsam .detail-card:nth-child(2) p': 'Tools that remove repetitive manual tasks and keep information flowing across teams.',
        '#kapsam .detail-card:nth-child(2) li:nth-child(1)': 'Form and approval workflows',
        '#kapsam .detail-card:nth-child(2) li:nth-child(2)': 'Operations and task tracking',
        '#kapsam .detail-card:nth-child(2) li:nth-child(3)': 'Custom alerts and notifications',
        '#kapsam .detail-card:nth-child(3) h3': 'API & system integrations',
        '#kapsam .detail-card:nth-child(3) p': 'Reliable data sync between your website, apps, and third-party services.',
        '#kapsam .detail-card:nth-child(3) li:nth-child(1)': 'Third-party API connections',
        '#kapsam .detail-card:nth-child(3) li:nth-child(2)': 'Payment and order services',
        '#kapsam .detail-card:nth-child(3) li:nth-child(3)': 'Structured data migration planning',
        '.detail-scope-note': 'Integrations, data migration, hosting, maintenance, and third-party service fees are evaluated per project. Scope, budget, and timeline are agreed before work begins.',
        '.detail-process h2': 'Understand the workflow first. Then plan the software.',
        '.detail-process p': 'In our first call we review your current tools, user roles, and bottlenecks, then define the v1 scope, design, build, and testing milestones.',
        '.detail-process ol li:nth-child(1)': 'Map workflow, user roles, and data sources',
        '.detail-process ol li:nth-child(2)': 'Define v1 scope and interface design',
        '.detail-process ol li:nth-child(3)': 'Build, scenario testing, and handover',
        'main > section:nth-of-type(4) h2': 'Questions about custom software',
        'main > section:nth-of-type(4) .detail-card:nth-child(1) h3': 'Off-the-shelf or custom build?',
        'main > section:nth-of-type(4) .detail-card:nth-child(1) p': 'If a standard tool already fits your needs, I will tell you. Custom development makes sense when your workflow, data structure, or multi-system integrations require tailored logic.',
        'main > section:nth-of-type(4) .detail-card:nth-child(2) h3': 'How are cost and timeline set?',
        'main > section:nth-of-type(4) .detail-card:nth-child(2) p': 'User roles, screens, integrations, and migration needs define the scope. After our discovery call, we finalize milestones, timeline, and fixed pricing together.',
        'main > section:nth-of-type(4) .detail-card:nth-child(3) h3': 'What happens after delivery?',
        'main > section:nth-of-type(4) .detail-card:nth-child(3) p': 'Source code handover, usage rights, maintenance, and update terms are clearly specified in the proposal.',
        'main > section:nth-of-type(5) h2': 'Try a live interactive demo.',
        'main > section:nth-of-type(5) p': 'Add records, change statuses, and filter orders in a sample dashboard built with mock data to preview our UI approach.',
        'main > section:nth-of-type(7) h2': 'Make your first release concrete.',
        'main > section:nth-of-type(7) .detail-card:nth-child(1) h3': 'Pick one core workflow',
        'main > section:nth-of-type(7) .detail-card:nth-child(1) p': 'For example, logging a request, team approval, and status tracking—clarifying who performs each step.',
        'main > section:nth-of-type(7) .detail-card:nth-child(2) h3': 'Define acceptance criteria',
        'main > section:nth-of-type(7) .detail-card:nth-child(2) p': 'Document screens, required fields, roles, exports, and error states upfront so testing is objective.',
        'main > section:nth-of-type(7) .detail-card:nth-child(3) h3': 'Expand after v1',
        'main > section:nth-of-type(7) .detail-card:nth-child(3) p': 'Validate the core flow first, then plan extra reports, integrations, or mobile access in clear phases.',
        '.detail-bottom h2': 'Share your software requirements.',
        '.detail-bottom p': 'Tell me how your team works today and what you want to simplify. We will scope a practical first version together.',
        '.detail-bottom .text-link': 'Web design & e-commerce ↗',
        '.detail-bottom .btn-primary': 'Request a Quote ↗'
      },
      ru: {
        '.detail-copy > p': 'Разрабатываю веб-системы для бизнеса, панели управления и API-интеграции для компаний в Турции и по всему миру. Работаю удалённо на всех этапах — от анализа процессов до запуска единой системы учёта клиентов и заказов.',
        '.detail-actions .btn-primary': 'Обсудить проект ПО ↗',
        '.detail-actions .btn-ghost': 'Смотреть состав работ ↓',
        '.detail-tags span:nth-child(1)': 'Панель управления',
        '.detail-tags span:nth-child(2)': 'Автоматизация процессов',
        '.detail-tags span:nth-child(3)': 'Интеграция API',
        '#kapsam .detail-heading .eyebrow': 'Что мы можем разработать?',
        '#kapsam .detail-heading h2': 'Когда готовых инструментов недостаточно.',
        '#kapsam .detail-heading p': 'Если данные разбросаны по таблицам, команда тратит время на ручные повторы или сервисы не связаны между собой — сначала разбираем процесс и выделяем ключевые функции.',
        '#kapsam .detail-card:nth-child(1) h3': 'Корпоративное ПО и панели управления',
        '#kapsam .detail-card:nth-child(1) p': 'Веб-интерфейсы, спроектированные под ежедневные задачи вашей команды.',
        '#kapsam .detail-card:nth-child(1) li:nth-child(1)': 'Учёт клиентов и заказов',
        '#kapsam .detail-card:nth-child(1) li:nth-child(2)': 'Роли пользователей и права доступа',
        '#kapsam .detail-card:nth-child(1) li:nth-child(3)': 'Отчёты и экспорт данных',
        '#kapsam .detail-card:nth-child(2) h3': 'Автоматизация бизнес-процессов',
        '#kapsam .detail-card:nth-child(2) p': 'Инструменты для сокращения рутины и слаженной работы отделов.',
        '#kapsam .detail-card:nth-child(2) li:nth-child(1)': 'Формы и цепочки согласования',
        '#kapsam .detail-card:nth-child(2) li:nth-child(2)': 'Контроль задач и операций',
        '#kapsam .detail-card:nth-child(2) li:nth-child(3)': 'Уведомления по событиям',
        '#kapsam .detail-card:nth-child(3) h3': 'API и системные интеграции',
        '#kapsam .detail-card:nth-child(3) p': 'Надёжный обмен данными между сайтом, приложениями и внешними сервисами.',
        '#kapsam .detail-card:nth-child(3) li:nth-child(1)': 'Подключение сторонних API',
        '#kapsam .detail-card:nth-child(3) li:nth-child(2)': 'Платёжные и складские сервисы',
        '#kapsam .detail-card:nth-child(3) li:nth-child(3)': 'Перенос существующих баз данных',
        '.detail-scope-note': 'Интеграции, перенос данных, хостинг, поддержка и лицензии сторонних сервисов оцениваются индивидуально. Состав работ, бюджет и сроки согласовываются до старта.',
        '.detail-process h2': 'Сначала понимаем бизнес. Затем проектируем ПО.',
        '.detail-process p': 'На первой встрече обсуждаем текущие инструменты, роли и узкие места, после чего формируем план первой версии, дизайн, разработку и тестирование.',
        '.detail-process ol li:nth-child(1)': 'Анализ процессов, ролей и источников данных',
        '.detail-process ol li:nth-child(2)': 'Утверждение состава v1 и интерфейса',
        '.detail-process ol li:nth-child(3)': 'Разработка, тестирование сценариев и передача',
        'main > section:nth-of-type(4) h2': 'Частые вопросы о заказной разработке',
        'main > section:nth-of-type(4) .detail-card:nth-child(1) h3': 'Готовое решение или своя разработка?',
        'main > section:nth-of-type(4) .detail-card:nth-child(1) p': 'Если стандартный сервис закрывает задачу, я честно предложу его. Индивидуальная разработка оправдана при нестандартной логике и сложных интеграциях.',
        'main > section:nth-of-type(4) .detail-card:nth-child(2) h3': 'Как определяются цена и сроки?',
        'main > section:nth-of-type(4) .detail-card:nth-child(2) p': 'Объём зависит от ролей, экранов, интеграций и переноса данных. После обсуждения фиксируем этапы, сроки и стоимость.',
        'main > section:nth-of-type(4) .detail-card:nth-child(3) h3': 'Что происходит после запуска?',
        'main > section:nth-of-type(4) .detail-card:nth-child(3) p': 'Передача исходного кода, права использования и условия поддержки заранее фиксируются в предложении.',
        'main > section:nth-of-type(5) h2': 'Попробуйте интерактивное демо.',
        'main > section:nth-of-type(5) p': 'Добавляйте тестовые заказы, меняйте статусы и фильтруйте записи в демонстрационной панели управления.',
        'main > section:nth-of-type(7) h2': 'Сделаем первую версию понятной и измеримой.',
        'main > section:nth-of-type(7) .detail-card:nth-child(1) h3': 'Выбираем ключевой сценарий',
        'main > section:nth-of-type(7) .detail-card:nth-child(1) p': 'Например, регистрация заявки, согласование командой и отслеживание статуса на каждом этапе.',
        'main > section:nth-of-type(7) .detail-card:nth-child(2) h3': 'Фиксируем критерии приёмки',
        'main > section:nth-of-type(7) .detail-card:nth-child(2) p': 'Описываем экраны, обязательные поля, роли и экспорт до старта разработки.',
        'main > section:nth-of-type(7) .detail-card:nth-child(3) h3': 'Развиваем после запуска v1',
        'main > section:nth-of-type(7) .detail-card:nth-child(3) p': 'Сначала проверяем базовый поток, а затем поэтапно добавляем отчёты и интеграции.',
        '.detail-bottom h2': 'Расскажите о вашей задаче.',
        '.detail-bottom p': 'Опишите текущие процессы и что хочется упростить — вместе сформируем оптимальный состав первой версии.',
        '.detail-bottom .text-link': 'Веб-дизайн и интернет-магазины ↗',
        '.detail-bottom .btn-primary': 'Запросить предложение ↗'
      }
    },
    'alanya-web-sitesi-kurma.html': {
      en: {
        '.hero .badge': '💻 Turnkey Website & QR Menu Setup',
        '.hero .lead': 'Customers check your website before trusting your business. I build fast, mobile-first websites with one-tap WhatsApp & phone contact and clean Google Search indexing—without technical jargon.',
        'main > section:nth-of-type(1) .card:nth-child(1) h3': '1. Turnkey Setup',
        'main > section:nth-of-type(1) .card:nth-child(1) p': 'Domain (.com / .com.tr), HTTPS security, responsive design, and Google Search setup handled end-to-end.',
        'main > section:nth-of-type(1) .card:nth-child(2) h3': '2. Fast Mobile Loading',
        'main > section:nth-of-type(1) .card:nth-child(2) p': 'Most local visitors browse on phones. Your site loads quickly with clear layout and zero clutter.',
        'main > section:nth-of-type(1) .card:nth-child(3) h3': '3. One-Tap Call & WhatsApp',
        'main > section:nth-of-type(1) .card:nth-child(3) p': 'Visitors can call you or open a prefilled WhatsApp chat in one tap without struggling with long forms.',
        'main > section:nth-of-type(1) .card:nth-child(4) h3': '4. Multilingual & QR Menu',
        'main > section:nth-of-type(1) .card:nth-child(4) p': 'Turkish, English, Russian, and German websites and QR menus tailored for restaurants, cafes, hotels, and spas.',
        'main > section:nth-of-type(2) .steps li:nth-child(1)': 'Step 1: Send your business photos and service list via WhatsApp.',
        'main > section:nth-of-type(2) .steps li:nth-child(2)': 'Step 2: Receive a live preview link directly on your phone to review.',
        'main > section:nth-of-type(2) .steps li:nth-child(3)': 'Step 3: Once approved, we launch on your domain and register with Google.',
        'main > section:nth-of-type(3) details:nth-child(1) summary': 'How many days does it take to build a website?',
        'main > section:nth-of-type(3) details:nth-child(1) p': 'Business showcase websites and QR menus are typically ready to launch within 2–4 days once content is shared.',
        'main > section:nth-of-type(3) details:nth-child(2) summary': 'What if I need to update text or prices later?',
        'main > section:nth-of-type(3) details:nth-child(2) p': 'Just message the updated price, photo, or phone number on WhatsApp and I update it quickly.',
        'main > section:nth-of-type(3) details:nth-child(3) summary': 'Will my website appear on Google Search?',
        'main > section:nth-of-type(3) details:nth-child(3) p': 'Yes. Every site includes clean SEO structure, sitemap submission, and Google Maps link integration.',
        'main > section:nth-of-type(3) details:nth-child(4) summary': 'Can I see live examples first?',
        'main > section:nth-of-type(3) details:nth-child(4) p': 'Yes—our homepage showcases live commercial websites across 6 different industries.'
      },
      ru: {
        '.hero .badge': '💻 Создание сайтов и QR-меню под ключ',
        '.hero .lead': 'Клиенты оценивают бизнес по сайту ещё до звонка. Создаю быстрые мобильные сайты с переходом в WhatsApp и звонком в один клик, а также корректной индексацией в Google.',
        'main > section:nth-of-type(1) .card:nth-child(1) h3': '1. Запуск под ключ',
        'main > section:nth-of-type(1) .card:nth-child(1) p': 'Домен (.com / .com.tr), HTTPS-защита, дизайн и базовая регистрация в Google — всё настраиваю полностью.',
        'main > section:nth-of-type(1) .card:nth-child(2) h3': '2. Быстрая загрузка на телефонах',
        'main > section:nth-of-type(1) .card:nth-child(2) p': 'Большинство клиентов заходят со смартфонов. Сайт открывается быстро, выглядит аккуратно и удобно.',
        'main > section:nth-of-type(1) .card:nth-child(3) h3': '3. Звонок и WhatsApp в один клик',
        'main > section:nth-of-type(1) .card:nth-child(3) p': 'Посетитель может сразу позвонить или написать в WhatsApp без долгих и сложных форм.',
        'main > section:nth-of-type(1) .card:nth-child(4) h3': '4. Многоязычность и QR-меню',
        'main > section:nth-of-type(1) .card:nth-child(4) p': 'Сайты и QR-меню на русском, английском, турецком и немецком языках для кафе, отелей, спа и клиник.',
        'main > section:nth-of-type(2) .steps li:nth-child(1)': 'Шаг 1: Вы отправляете фото бизнеса и список услуг в WhatsApp.',
        'main > section:nth-of-type(2) .steps li:nth-child(2)': 'Шаг 2: Я готовлю рабочую ссылку для предпросмотра на вашем телефоне.',
        'main > section:nth-of-type(2) .steps li:nth-child(3)': 'Шаг 3: После согласования подключаем ваш домен и индексацию в Google.',
        'main > section:nth-of-type(3) details:nth-child(1) summary': 'Сколько дней занимает создание сайта?',
        'main > section:nth-of-type(3) details:nth-child(1) p': 'Обычно корпоративный сайт или QR-меню готовы к запуску за 2–4 дня после получения материалов.',
        'main > section:nth-of-type(3) details:nth-child(2) summary': 'Что делать, если позже нужно поменять цены или тексты?',
        'main > section:nth-of-type(3) details:nth-child(2) p': 'Достаточно написать новые данные в WhatsApp — обновления вносятся быстро и без сложностей.',
        'main > section:nth-of-type(3) details:nth-child(3) summary': 'Будет ли сайт находиться в поиске Google?',
        'main > section:nth-of-type(3) details:nth-child(3) p': 'Да, при запуске настраиваются SEO-структура, карта сайта (sitemap) и связка с Google Картами.',
        'main > section:nth-of-type(3) details:nth-child(4) summary': 'Можно ли сначала посмотреть готовые примеры?',
        'main > section:nth-of-type(3) details:nth-child(4) p': 'Конечно — на главной странице собраны действующие сайты из 6 разных сфер бизнеса.'
      }
    },
    'dijital-reklam.html': {
      en: {
        '.detail-breadcrumb [aria-current="page"]': 'Digital Advertising',
        '.detail-copy .eyebrow': 'Digital Advertising Management',
        '.detail-copy > p': 'A cohesive path from first impression to direct inquiry. We align your ads, creatives, and landing page experience so visitors can reach you effortlessly.',
        '.detail-actions .btn-primary': 'Request a quote ↗',
        '.detail-actions .btn-ghost': 'Explore scope ↓',
        '.detail-tags span:nth-child(2)': 'Social media',
        '.detail-tags span:nth-child(3)': 'Local visibility',
        '#kapsam .detail-heading h2': 'Give every channel a clear job.',
        '#kapsam .detail-heading p': 'We choose platforms based on your business, audience, and budget—and connect campaigns directly to clear landing pages and contact actions.',
        '#kapsam .detail-card:nth-child(1) p': 'Search campaigns targeting people actively looking for your service or product.',
        '#kapsam .detail-card:nth-child(2) h3': 'Social Media Ads',
        '#kapsam .detail-card:nth-child(2) p': 'Consistent brand campaigns on Instagram and Facebook tailored to local or international audiences.',
        '#kapsam .detail-card:nth-child(3) h3': 'Local SEO & Content',
        '#kapsam .detail-card:nth-child(3) p': 'Keep your Google Business Profile, local service pages, and contact details clear and accurate.',
        '.detail-process h2': 'Plan together. Improve with real data.',
        '.detail-bottom h2': 'Plan your next marketing step.',
        '.detail-bottom .btn-primary': 'Request a Quote ↗'
      },
      ru: {
        '.detail-breadcrumb [aria-current="page"]': 'Цифровая реклама',
        '.detail-copy .eyebrow': 'Управление цифровой рекламой',
        '.detail-copy > p': 'Единый путь от первого показа до обращения клиента. Связываю рекламу, креативы и посадочную страницу в понятную систему.',
        '.detail-actions .btn-primary': 'Запросить предложение ↗',
        '.detail-actions .btn-ghost': 'Смотреть состав работ ↓',
        '.detail-tags span:nth-child(2)': 'Соцсети',
        '.detail-tags span:nth-child(3)': 'Локальная видимость',
        '#kapsam .detail-heading h2': 'У каждого канала своя чёткая задача.',
        '#kapsam .detail-heading p': 'Подбираем площадки под ваш бизнес, аудиторию и бюджет, а также проверяем посадочную страницу и кнопки связи.',
        '#kapsam .detail-card:nth-child(1) p': 'Поисковые кампании для клиентов, которые прямо сейчас ищут ваши услуги.',
        '#kapsam .detail-card:nth-child(2) h3': 'Реклама в соцсетях',
        '#kapsam .detail-card:nth-child(2) p': 'Таргетированные кампании в Instagram и Facebook на локальную или туристическую аудиторию.',
        '#kapsam .detail-card:nth-child(3) h3': 'Локальное SEO и контент',
        '#kapsam .detail-card:nth-child(3) p': 'Аккуратное оформление Google Карт, локальных страниц услуг и контактов.',
        '.detail-process h2': 'Планируем вместе. Улучшаем по результатам.',
        '.detail-bottom h2': 'Спланируем следующий шаг для вашего бренда.',
        '.detail-bottom .btn-primary': 'Запросить предложение ↗'
      }
    },
    'web-tasarim.html': {
      en: {
        '.detail-breadcrumb [aria-current="page"]': 'Web Design & E-Commerce',
        '.detail-copy .eyebrow': 'Web Design & E-Commerce',
        '.detail-copy > p': 'A fast, clear website that presents your business and helps visitors find what they need quickly—from service showcases to online stores.',
        '.detail-actions .btn-primary': 'Request a quote ↗',
        '.detail-actions .btn-ghost': 'Explore scope ↓',
        '.detail-tags span:nth-child(1)': 'Custom design',
        '.detail-tags span:nth-child(2)': 'Mobile-first',
        '.detail-tags span:nth-child(3)': 'Full-stack build',
        '#kapsam .detail-heading h2': 'A web experience tailored to your business.',
        '#kapsam .detail-card:nth-child(1) h3': 'Business Website',
        '#kapsam .detail-card:nth-child(1) p': 'A clear, fast digital home for your brand, services, and portfolio.',
        '#kapsam .detail-card:nth-child(2) h3': 'E-Commerce',
        '#kapsam .detail-card:nth-child(2) p': 'Smooth product browsing, checkout, payment, and shipping workflows.',
        '#kapsam .detail-card:nth-child(3) h3': 'Admin & Integrations',
        '#kapsam .detail-card:nth-child(3) p': 'Tools that connect your website to your daily operations and technical SEO.',
        '.detail-process h2': 'Clear plan first. Solid build next.',
        '.detail-bottom h2': 'Let’s shape your web project together.',
        '.detail-bottom .btn-primary': 'Request a Quote ↗'
      },
      ru: {
        '.detail-breadcrumb [aria-current="page"]': 'Веб-дизайн и e-commerce',
        '.detail-copy .eyebrow': 'Веб-дизайн и интернет-магазины',
        '.detail-copy > p': 'Быстрый и понятный сайт, который достойно представляет бренд и помогает посетителю сразу найти нужную услугу или товар.',
        '.detail-actions .btn-primary': 'Запросить предложение ↗',
        '.detail-actions .btn-ghost': 'Смотреть состав работ ↓',
        '.detail-tags span:nth-child(1)': 'Индивидуальный дизайн',
        '.detail-tags span:nth-child(2)': 'Адаптив под мобильные',
        '.detail-tags span:nth-child(3)': 'Полная разработка',
        '#kapsam .detail-heading h2': 'Сайт, удобный для ваших клиентов.',
        '#kapsam .detail-card:nth-child(1) h3': 'Корпоративный сайт',
        '#kapsam .detail-card:nth-child(1) p': 'Понятная структура услуг, контактов и портфолио с быстрой загрузкой.',
        '#kapsam .detail-card:nth-child(2) h3': 'Интернет-магазин',
        '#kapsam .detail-card:nth-child(2) p': 'Удобный каталог, корзина, подключение оплаты и доставки.',
        '#kapsam .detail-card:nth-child(3) h3': 'Управление и интеграции',
        '#kapsam .detail-card:nth-child(3) p': 'Панель контента, API-связки и базовая техническая SEO-оптимизация.',
        '.detail-process h2': 'Сначала план. Затем надёжная реализация.',
        '.detail-bottom h2': 'Обсудим ваш веб-проект.',
        '.detail-bottom .btn-primary': 'Запросить предложение ↗'
      }
    },
    'mobil-uygulama.html': {
      en: {
        '.detail-breadcrumb [aria-current="page"]': 'Mobile App Development',
        '.detail-copy .eyebrow': 'Mobile App Development',
        '.detail-copy > p': 'From MVP prototypes to store-ready iOS and Android applications, designed with clean interfaces and practical backend integration.',
        '.detail-actions .btn-primary': 'Request a quote ↗',
        '.detail-actions .btn-ghost': 'Explore scope ↓',
        '.detail-bottom .btn-primary': 'Request a Quote ↗'
      },
      ru: {
        '.detail-breadcrumb [aria-current="page"]': 'Мобильная разработка',
        '.detail-copy .eyebrow': 'Разработка мобильных приложений',
        '.detail-copy > p': 'От MVP-прототипов до готовых приложений для iOS и Android с понятным интерфейсом и подключением к бэкенду.',
        '.detail-actions .btn-primary': 'Запросить предложение ↗',
        '.detail-actions .btn-ghost': 'Смотреть состав работ ↓',
        '.detail-bottom .btn-primary': 'Запросить предложение ↗'
      }
    },
    'proje-alanya-klima.html': {
      en: { '.detail-copy .eyebrow': 'Case Study · Local Service Website', '.detail-copy > p': 'A fast, mobile-first service website for Alanya Klima Temizliği designed to connect local Google searches directly to phone calls and WhatsApp inquiries.' },
      ru: { '.detail-copy .eyebrow': 'Кейс · Сайт локального сервиса', '.detail-copy > p': 'Быстрый мобильный сайт для сервиса Alanya Klima Temizliği, объединяющий услуги, локальный поиск Google, звонок и WhatsApp.' }
    },
    'proje-eliva-moss.html': {
      en: { '.detail-copy .eyebrow': 'Case Study · Brand & Product Showcase', '.detail-copy > p': 'A visual brand and product showcase built for Eliva Moss to present botanical art collections cleanly across desktop and mobile screens.' },
      ru: { '.detail-copy .eyebrow': 'Кейс · Витрина бренда и продукции', '.detail-copy > p': 'Эстетичный сайт-витрина для бренда Eliva Moss с акцентом на коллекции ботанического декора на ПК и мобильных устройствах.' }
    },
    'yonetim-paneli-demo.html': {
      en: { '.detail-copy .eyebrow': 'Custom Software · Live Interactive Demo', '.detail-copy > p': 'Test adding sample orders, updating statuses, and filtering records in this interactive dashboard preview built with mock data.' },
      ru: { '.detail-copy .eyebrow': 'Индивидуальное ПО · Интерактивное демо', '.detail-copy > p': 'Протестируйте добавление тестовых заявок, смену статусов и фильтрацию в демонстрационной панели управления.' }
    },
    'alanya-google-harita-ekleme.html': {
      en: { '.hero .badge': '📍 Google Maps & Local SEO Setup', '.hero .lead': 'Get your business verified and accurately listed on Google Maps with categories, hours, photos, and direct call/direction actions.' },
      ru: { '.hero .badge': '📍 Google Карты и локальное SEO', '.hero .lead': 'Регистрация, подтверждение и грамотная настройка профиля вашей компании на Google Картах с категориями, фото и кнопками связи.' }
    },
    'alanya-insaat-emlak-web-reklam.html': {
      en: { '.hero .badge': '🏗️ Real Estate & Construction Web & Ads', '.hero .lead': 'Multilingual project websites (TR/EN/RU/DE) and targeted Google & Instagram ad campaigns tailored for developers and real estate agencies.' },
      ru: { '.hero .badge': '🏗️ Сайты и реклама для недвижимости и застройщиков', '.hero .lead': 'Многоязычные сайты объектов (TR/EN/RU/DE) и целевая реклама в Google и Instagram для агентств недвижимости и строительных компаний.' }
    },
    'alanya-instagram-reklam-verme.html': {
      en: { '.hero .badge': '📱 Instagram Ads & Automated DM Flows', '.hero .lead': 'Structured Meta ad campaigns, short promotional creatives, and fast DM/WhatsApp response workflows for local service businesses.' },
      ru: { '.hero .badge': '📱 Реклама в Instagram и автоответы в Директ', '.hero .lead': 'Настройка таргетированной рекламы Meta, коротких промо-видео и быстрых сценариев ответа в Директ и WhatsApp.' }
    },
    'alanya-isletme-reklam-musteri-bulma.html': {
      en: { '.hero .badge': '🚀 Digital Advertising for Local Businesses', '.hero .lead': 'Practical website, Google Maps, and Google/Instagram advertising setups for hotels, spas, restaurants, clinics, and local shops.' },
      ru: { '.hero .badge': '🚀 Цифровая реклама для бизнеса в Аланье', '.hero .lead': 'Практичные решения по сайтам, Google Картам и рекламе в Google и Instagram для отелей, спа, ресторанов и клиник.' }
    },
    'google-harita-dogrulama-aski-cozumu.html': {
      en: { '.hero .badge': '🛠️ Google Maps Verification & Recovery', '.hero .lead': 'Step-by-step support for Google Business Profile verification issues and policy-compliant reinstatement of suspended listings.' },
      ru: { '.hero .badge': '🛠️ Подтверждение и восстановление Google Карт', '.hero .lead': 'Пошаговая помощь с подтверждением профиля Google Business и восстановлением заблокированных карточек компаний.' }
    },
    'instagram-reklam-maliyeti-ne-kadar.html': {
      en: { '.hero .badge': '📊 Instagram Ad Budget & Planning Guide', '.hero .lead': 'A practical breakdown of how Instagram ad budgets work, how to avoid wasted spend, and how to test campaigns step by step.' },
      ru: { '.hero .badge': '📊 Гид по бюджету рекламы в Instagram', '.hero .lead': 'Понятный разбор стоимости рекламы в Instagram, типичных ошибок слива бюджета и пошагового тестирования кампаний.' }
    }
  };

  function applyHeroOverrides(lang) {
    const map = HERO_OVERRIDES[page];
    if (!map) return;
    const allSel = new Set([...Object.keys(map.en || {}), ...Object.keys(map.ru || {})]);
    allSel.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (el.dataset.trHeroOrig === undefined) el.dataset.trHeroOrig = el.textContent;
        if (lang === 'tr') el.textContent = el.dataset.trHeroOrig;
        else if (map[lang] && map[lang][sel] !== undefined) el.textContent = map[lang][sel];
      });
    });
  }

  function updateAltTexts(lang) {
    document.querySelectorAll('img[alt]').forEach(img => {
      if (img.dataset.altOrig === undefined) {
        img.dataset.altOrig = img.getAttribute('alt') || '';
      }
      const orig = img.dataset.altOrig;
      const hit = ALT_MAP[orig];
      if (!hit) return;
      if (lang === 'tr') img.setAttribute('alt', orig);
      else if (hit[lang]) img.setAttribute('alt', hit[lang]);
    });
  }

  function applyAll(lang) {
    applyHeroOverrides(lang);
    translateTextNodes(lang);
    updateAriaLabels(lang);
    updateAltTexts(lang);
    updateSeoMeta(lang);
  }

  document.addEventListener('languagechange', e => {
    const lang = (e.detail && e.detail.lang) || document.documentElement.lang || 'tr';
    applyAll(lang);
  });

  document.addEventListener('DOMContentLoaded', () => {
    applyAll(document.documentElement.lang || 'tr');
  });
})();
