(() => {
  'use strict';
  const form = document.getElementById('demo-form');
  if (!form) return;
  const rows = document.getElementById('demo-rows');
  const feedback = document.getElementById('demo-feedback');
  const search = document.getElementById('demo-search');
  const filter = document.getElementById('demo-filter');
  const getLang = () => ['tr', 'en', 'ru'].includes(document.documentElement.lang) ? document.documentElement.lang : 'en';
  const statusLabels = () => {
    const l = getLang();
    if (l === 'ru') return { new: 'Новый', active: 'В работе', done: 'Завершён' };
    if (l === 'en') return { new: 'New', active: 'In Progress', done: 'Completed' };
    return { new: 'Yeni', active: 'İşlemde', done: 'Tamamlandı' };
  };
  const seed = () => [
    { id: 1001, customer: 'A', amount: 7500, status: 'new' },
    { id: 1002, customer: 'B', amount: 14500, status: 'active' },
    { id: 1003, customer: 'C', amount: 4250, status: 'done' }
  ];
  let orders = seed(), nextId = 1004, msg = { tr: '', en: '', ru: '' };
  const money = amount => {
    const l = getLang();
    return new Intl.NumberFormat(l === 'ru' ? 'ru-RU' : l === 'en' ? 'en-US' : 'tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
  };
  const customer = code => {
    const l = getLang();
    return (l === 'ru' ? 'Клиент ' : l === 'en' ? 'Sample Client ' : 'Örnek İşletme ') + code;
  };

  function render() {
    document.getElementById('demo-total').textContent = orders.length;
    document.getElementById('demo-active').textContent = orders.filter(o => o.status !== 'done').length;
    document.getElementById('demo-amount').textContent = money(orders.reduce((s, o) => s + o.amount, 0));
    const q = search.value.trim().toLowerCase();
    const visible = orders.filter(o => (filter.value === 'all' || filter.value === o.status) && (`DEMO-${o.id} ${customer(o.customer)}`).toLowerCase().includes(q));
    const labels = statusLabels();
    const l = getLang();
    rows.replaceChildren();
    visible.forEach(order => {
      const row = document.createElement('tr');
      for (const text of [`DEMO-${order.id}`, customer(order.customer), money(order.amount)]) {
        const cell = document.createElement('td'); cell.textContent = text; row.append(cell);
      }
      const cell = document.createElement('td'), select = document.createElement('select');
      select.setAttribute('aria-label', `DEMO-${order.id}`);
      Object.entries(labels).forEach(([val, lbl]) => {
        const opt = document.createElement('option'); opt.value = val; opt.textContent = lbl; select.append(opt);
      });
      select.value = order.status;
      select.addEventListener('change', () => {
        order.status = select.value;
        msg = { tr: 'Sipariş durumu güncellendi.', en: 'Order status updated.', ru: 'Статус заказа обновлён.' };
        render();
      });
      cell.append(select); row.append(cell); rows.append(row);
    });
    if (!visible.length) {
      const cell = document.createElement('td'), row = document.createElement('tr');
      cell.colSpan = 4;
      cell.textContent = l === 'ru' ? 'Подходящих заказов нет.' : l === 'en' ? 'No matching orders.' : 'Bu filtreye uygun örnek sipariş yok.';
      row.append(cell); rows.append(row);
    }
    feedback.textContent = msg[l] || '';
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const amount = Number(document.getElementById('demo-price').value);
    const selected = document.getElementById('demo-customer').value;
    if (!Number.isFinite(amount) || amount <= 0 || amount > 1000000) return;
    orders.unshift({ id: nextId++, customer: selected, amount: Math.round(amount * 100) / 100, status: 'new' });
    search.value = ''; filter.value = 'all';
    msg = { tr: 'Örnek sipariş eklendi.', en: 'Sample order added.', ru: 'Тестовый заказ добавлен.' };
    render();
  });
  document.getElementById('demo-reset').addEventListener('click', () => {
    orders = seed(); nextId = 1004; form.reset(); search.value = ''; filter.value = 'all';
    msg = { tr: 'Örnek veriler sıfırlandı.', en: 'Sample data reset.', ru: 'Демо-данные сброшены.' };
    render();
  });
  search.addEventListener('input', render);
  filter.addEventListener('change', render);
  document.addEventListener('languagechange', render);
  render();
})();
