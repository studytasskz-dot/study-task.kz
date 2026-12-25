/* Мобильный слой админ-панели в Telegram: на узком экране таблицы превращаются в карточки (подписи берутся из заголовков столбцов).
   Сами таблицы и их данные не меняются: правило работает только на экранах до 760 px (см. tgAdmin.css). */

const MIN_ROWS_FOR_LABELS = 1;

function headerLabels(table: HTMLTableElement): string[] {
  const row = table.tHead?.rows[table.tHead.rows.length - 1];
  if (!row) return [];
  const labels: string[] = [];
  Array.from(row.cells).forEach((cell) => {
    const text = (cell.textContent || '').replace(/\s+/g, ' ').trim();
    for (let i = 0; i < Math.max(1, cell.colSpan); i += 1) labels.push(text);
  });
  return labels;
}

function prepare(table: HTMLTableElement) {
  /* расписание-сетка (липкий столбец времени) оставляем таблицей: её удобно листать вбок */
  if (table.querySelector('th.sticky, td.sticky')) { table.removeAttribute('data-cards'); return; }
  const labels = headerLabels(table);
  if (labels.length < MIN_ROWS_FOR_LABELS) return;
  table.setAttribute('data-cards', '1');
  Array.from(table.tBodies).forEach((body) => Array.from(body.rows).forEach((row) => {
    Array.from(row.cells).forEach((cell, index) => {
      const label = labels[index] ?? '';
      if (cell.getAttribute('data-label') !== label) cell.setAttribute('data-label', label);
    });
  }));
}

export function enableMobileAdmin() {
  document.documentElement.classList.add('tg-admin');
  let queued = false;
  const run = () => { queued = false; document.querySelectorAll<HTMLTableElement>('.admin-dashboard table').forEach(prepare); };
  const schedule = () => { if (!queued) { queued = true; window.requestAnimationFrame(run); } };
  const observer = new MutationObserver(schedule); /* атрибуты не отслеживаем, поэтому собственные правки цикл не запускают */
  observer.observe(document.body, { childList: true, subtree: true });
  schedule();
  return () => { observer.disconnect(); document.documentElement.classList.remove('tg-admin'); };
}
