// Банк из 100 заданий для темы 03 пособия «Проценты. Круговые и столбчатые диаграммы».
// Ответы считаются кодом; к заданиям по диаграммам прикладывается SVG-рисунок (поле figure).
// Запуск: node scripts/gen-book-topic3.mjs  → server/book-bank/topic-03.json
import fs from 'node:fs';

let seed = 20270303;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const num = (n) => String(n).replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const out = []; const seen = new Set();
function add(kind, text, answer, extras, why, { suffix = '', figure = '' } = {}) {
  const key = text + figure;
  if (seen.has(key) || !Number.isInteger(answer) || answer <= 0) return false;
  const wrong = [];
  const scale = suffix === '%' ? 1 : answer >= 1000 ? 100 : answer >= 100 ? 10 : 1;
  const steps = suffix === '%' ? [5, -5, 10, -10, 15, -15, 20, -20, 1, -1] : [1, -1, 2, -2, 10, -10, 5, -5, 3, -3, 20, -20].map((d) => d * scale);
  for (const e of [...extras, ...steps.map((d) => answer + d)]) {
    if (Number.isInteger(e) && e !== answer && e > 0 && !wrong.includes(e)) wrong.push(e);
    if (wrong.length === 4) break;
  }
  if (wrong.length < 4) return false;
  seen.add(key);
  out.push({ kind, text, answer: num(answer) + suffix, wrong: wrong.map((w) => num(w) + suffix), why, ...(figure ? { figure } : {}) });
  return true;
}
const target = (kind, n, make) => { let c = 0, g = 0; while (c < n && g++ < 30000) if (make()) c++; if (c < n) throw new Error(`${kind}: ${c}/${n}`); };

/* ───── рисунки ───── */
const COLORS = ['#2563EB', '#60A5FA', '#1E3A5F', '#F59E0B', '#93C5FD'];
function pie(names, pcts, hideIndex = -1, caption = '') {
  let a0 = -Math.PI / 2; const cx = 95, cy = 100, r = 78; let slices = '', legend = '';
  pcts.forEach((p, i) => {
    const a1 = a0 + (p / 100) * Math.PI * 2; const large = p > 50 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    slices += `<path d='M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z' fill='${COLORS[i]}' stroke='#fff' stroke-width='2'/>`;
    legend += `<rect x='200' y='${34 + i * 30}' width='16' height='16' rx='4' fill='${COLORS[i]}'/><text x='224' y='${47 + i * 30}' font-family='Arial' font-weight='700' font-size='15' fill='#172554'>${names[i]}: ${i === hideIndex ? '?' : p + '%'}</text>`;
    a0 = a1;
  });
  return `<svg viewBox='0 0 380 200' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Круговая диаграмма'>${caption ? `<text x='190' y='16' text-anchor='middle' font-family='Arial' font-weight='700' font-size='13' fill='#64748B'>${caption}</text>` : ''}${slices}${legend}</svg>`;
}
function bars(cats, vals, caption = '') {
  const W = 380, H = 210, left = 30, base = 168, top = 34; const max = Math.max(...vals); const bw = Math.min(46, (W - left - 20) / cats.length - 14); const gap = (W - left - 20 - bw * cats.length) / (cats.length + 1);
  let s = `<line x1='${left}' y1='${base}' x2='${W - 10}' y2='${base}' stroke='#93C5FD' stroke-width='2'/>`;
  cats.forEach((c, i) => {
    const h = ((base - top) * vals[i]) / max; const x = left + gap + i * (bw + gap);
    s += `<rect x='${x.toFixed(1)}' y='${(base - h).toFixed(1)}' width='${bw}' height='${h.toFixed(1)}' rx='5' fill='${COLORS[0]}'/>`;
    s += `<text x='${(x + bw / 2).toFixed(1)}' y='${(base - h - 6).toFixed(1)}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='14' fill='#172554'>${vals[i]}</text>`;
    s += `<text x='${(x + bw / 2).toFixed(1)}' y='${base + 20}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='13' fill='#1E3A5F'>${c}</text>`;
  });
  return `<svg viewBox='0 0 ${W} ${H}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Столбчатая диаграмма'>${caption ? `<text x='${W / 2}' y='16' text-anchor='middle' font-family='Arial' font-weight='700' font-size='13' fill='#64748B'>${caption}</text>` : ''}${s}</svg>`;
}

/* ───── проценты ───── */
const PCT = [5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 75, 80];
target('P1', 8, () => { const p = pick(PCT), N = pick([40, 60, 80, 120, 140, 200, 240, 300, 360, 400, 500, 800]); if ((N * p) % 100) return false;
  return add('Проценты', `Найдите ${p}% от числа ${N}.`, (N * p) / 100, [N / p | 0, N - (N * p) / 100, (N * p) / 10], `${p}% это ${p}/100. ${N} · ${p} : 100 = ${(N * p) / 100}.`); });
target('P2', 8, () => { const p = pick([10, 20, 25, 30, 40, 50, 60, 75]), N = pick([40, 80, 120, 160, 200, 240, 400, 600]); if ((N * p) % 100) return false; const V = (N * p) / 100;
  return add('Проценты', `${p}% некоторого числа равны ${V}. Найдите это число.`, N, [V * p, V + p, (V * 100) / (100 - p)], `${V} : ${p} · 100 = ${N}.`); });
target('P3', 8, () => { const p = pick([5, 10, 12, 15, 20, 25, 30, 40, 45, 60, 75, 80]), B = pick([20, 40, 50, 60, 80, 100, 120, 200, 250, 400]); if ((B * p) % 100) return false; const A = (B * p) / 100;
  return add('Проценты', `Сколько процентов число ${A} составляет от числа ${B}?`, p, [100 - p, (B * 100) / A | 0, A], `${A} : ${B} · 100 = ${p}%.`, { suffix: '%' }); });
target('P4', 8, () => { const p = pick([10, 20, 25, 30, 40, 50]), N = pick([40, 60, 80, 120, 160, 200, 240, 400, 500]), up = rnd() < 0.5; if ((N * p) % 100) return false; const d = (N * p) / 100;
  return add('Проценты', `Число ${N} ${up ? 'увеличили' : 'уменьшили'} на ${p}%. Какое число получилось?`, up ? N + d : N - d, [d, up ? N - d : N + d, N + p], `${p}% от ${N} это ${d}. ${up ? `${N} + ${d}` : `${N} − ${d}`} = ${up ? N + d : N - d}.`); });
target('P5', 5, () => { const p = pick([10, 15, 20, 25, 30, 40, 50]), C = pick([1000, 1200, 2000, 2400, 2500, 3000, 4000, 5000, 8000]); if ((C * p) % 100) return false; const d = (C * p) / 100;
  return add('Скидка', `Куртка стоила ${num(C)} тг. На неё объявили скидку ${p}%. Сколько тенге придётся заплатить?`, C - d, [d, C + d, C - p], `Скидка ${p}% от ${num(C)} это ${num(d)} тг. Платим ${num(C)} − ${num(d)} = ${num(C - d)} тг.`, { suffix: ' тг' }); });
target('P5b', 6, () => { const p = pick([10, 20, 25, 30, 40, 50]), C = pick([500, 800, 1000, 1200, 1500, 2000, 2500, 4000]); if ((C * p) % 100) return false; const D = C - (C * p) / 100;
  return add('Скидка', `После скидки ${p}% товар стал стоить ${num(D)} тг. Сколько он стоил до скидки?`, C, [D + (D * p) / 100 | 0, D + p, D * 2], `${num(D)} тг это ${100 - p}% от первоначальной цены. ${num(D)} : ${100 - p} · 100 = ${num(C)} тг.`, { suffix: ' тг' }); });
target('P6', 4, () => { const a = pick([10, 20, 25, 50]), b = pick([10, 20, 25, 50]), B = pick([400, 800, 1000, 1200, 2000]); const v = (B * (100 + a)) / 100; if (!Number.isInteger(v) || (v * (100 - b)) % 100) return false; const r = (v * (100 - b)) / 100;
  if (r === B) return false;
  return add('Двойное изменение', `Цена товара ${num(B)} тг. Сначала её повысили на ${a}%, а потом снизили на ${b}% (от новой цены). Какой стала цена?`, r, [B, B + B * (a - b) / 100, v], `После повышения ${num(B)} + ${(B * a) / 100} = ${num(v)}. После снижения ${num(v)} − ${(v * b) / 100} = ${num(r)} тг.`, { suffix: ' тг' }); });
target('P7', 5, () => { const N = pick([20, 25, 30, 40, 50, 60, 80, 100, 120, 200]), p = pick([20, 25, 30, 40, 60, 70, 75]); if ((N * p) % 100) return false; const g = (N * p) / 100;
  return add('Проценты', `В классе ${N} учеников, ${p}% из них девочки. Сколько в классе мальчиков?`, N - g, [g, N - p, N / 2 | 0], `Девочек ${N} · ${p} : 100 = ${g}, мальчиков ${N} − ${g} = ${N - g}.`); });
target('P8', 4, () => { const S = pick([10000, 20000, 50000, 100000, 200000]), p = pick([5, 8, 10, 12]), t = ri(2, 4); const inc = (S * p * t) / 100;
  return add('Вклад', `Вклад ${num(S)} тг положили на ${t} ${t < 5 ? 'года' : 'лет'} под ${p}% годовых (проценты простые, начисляются от первоначальной суммы). Какая сумма будет на вкладе в конце срока?`, S + inc, [S + inc / t, S + S * p / 100, inc], `За год набегает ${num((S * p) / 100)} тг, за ${t} ${t < 5 ? 'года' : 'лет'} ${num(inc)} тг. Итого ${num(S)} + ${num(inc)} = ${num(S + inc)} тг.`, { suffix: ' тг' }); });
target('P9', 3, () => { const Y = pick([20, 40, 50, 80, 100, 120, 200, 250]), p = pick([10, 20, 25, 30, 50, 60, 75, 100]); const X = (Y * (100 + p)) / 100; if (!Number.isInteger(X)) return false;
  return add('Сравнение в процентах', `Один товар стоит ${X} тг, другой ${Y} тг. На сколько процентов первый дороже второго?`, p, [(100 * (X - Y)) / X | 0, X - Y, p + 10], `Разница ${X - Y} тг. ${X - Y} : ${Y} · 100 = ${p}%.`, { suffix: '%' }); });
target('P9b', 3, () => { const X = pick([40, 50, 80, 100, 120, 200, 250, 400]), p = pick([10, 20, 25, 30, 40, 50, 60, 75]); const Y = (X * (100 - p)) / 100; if (!Number.isInteger(Y)) return false;
  return add('Сравнение в процентах', `Книга стоила ${X} тг, а теперь стоит ${Y} тг. На сколько процентов она подешевела?`, p, [(100 * (X - Y)) / Y | 0, X - Y, 100 - p], `Разница ${X - Y} тг. ${X - Y} : ${X} · 100 = ${p}%.`, { suffix: '%' }); });

/* ───── круговые диаграммы ───── */
const TOPICS = [
  ['Любимый вид спорта', ['Футбол', 'Баскетбол', 'Плавание', 'Теннис'], 'учеников'],
  ['Любимый предмет', ['Математика', 'История', 'Биология', 'Физика'], 'школьников'],
  ['Способ добраться до школы', ['Пешком', 'Автобус', 'Автомобиль', 'Велосипед'], 'учеников'],
  ['Любимое время года', ['Лето', 'Зима', 'Весна', 'Осень'], 'опрошенных'],
  ['Любимый жанр книг', ['Фантастика', 'Детектив', 'Приключения', 'Сказки'], 'читателей'],
];
function shares() { const opts = [[40, 25, 20, 15], [35, 30, 20, 15], [50, 25, 15, 10], [30, 30, 25, 15], [45, 25, 20, 10], [40, 30, 20, 10], [35, 25, 25, 15]]; return shuffle(pick(opts)); }
target('D1', 8, () => { const [title, names, who] = pick(TOPICS); const ps = shares(); const N = pick([40, 60, 80, 100, 120, 200, 240, 300, 400]); const i = ri(0, 3); if ((N * ps[i]) % 100) return false; const v = (N * ps[i]) / 100;
  return add('Круговая диаграмма', `На диаграмме показаны результаты опроса «${title}». Всего опросили ${N} ${who}. Сколько из них выбрали вариант «${names[i]}»?`, v, [N - v, ps[i], v + 5], `«${names[i]}» выбрали ${ps[i]}% от ${N}: ${N} · ${ps[i]} : 100 = ${v}.`, { figure: pie(names, ps, -1, title) }); });
target('D2', 5, () => { const [title, names, who] = pick(TOPICS); const ps = shares(); const i = ri(0, 3); const known = ps.filter((_, k) => k !== i).reduce((a, b) => a + b, 0);
  return add('Круговая диаграмма', `На круговой диаграмме «${title}» один из секторов («${names[i]}») подписан знаком «?». Сколько процентов составляет этот сектор?`, ps[i], [known, 100 - ps[i], ps[i] + 5], `Весь круг это 100%. Остальные секторы дают ${known}%, значит «${names[i]}»: 100 − ${known} = ${ps[i]}%.`, { suffix: '%', figure: pie(names, ps, i, title) }); });
target('D3', 5, () => { const [title, names, who] = pick(TOPICS); const ps = shares(); const N = pick([100, 200, 300, 400, 500]); const i = ri(0, 3); let j = ri(0, 3); if (i === j || ps[i] <= ps[j]) return false; const d = (N * (ps[i] - ps[j])) / 100; if (!Number.isInteger(d)) return false;
  return add('Круговая диаграмма', `По диаграмме «${title}» опросили ${N} человек. На сколько человек больше выбрали «${names[i]}», чем «${names[j]}»?`, d, [(N * ps[i]) / 100, ps[i] - ps[j], d + 10], `Разница долей ${ps[i]}% − ${ps[j]}% = ${ps[i] - ps[j]}%. От ${N} это ${N} · ${ps[i] - ps[j]} : 100 = ${d} человек.`, { figure: pie(names, ps, -1, title) }); });

/* ───── столбчатые диаграммы ───── */
const BARS = [
  ['Выручка кафе, тыс. тг', ['Пн', 'Вт', 'Ср', 'Чт']],
  ['Посетителей музея', ['Янв', 'Фев', 'Март', 'Апр']],
  ['Собрано макулатуры, кг', ['5А', '5Б', '5В', '5Г']],
  ['Продано мороженого, шт.', ['Июнь', 'Июль', 'Авг', 'Сен']],
];
target('D4', 8, () => { const [title, cats] = pick(BARS); const Y = pick([20, 40, 50, 80, 100, 120, 200]), p = pick([10, 20, 25, 30, 50, 60, 75, 100]); const X = (Y * (100 + p)) / 100; if (!Number.isInteger(X)) return false;
  const vals = shuffle([X, Y, ri(10, 99), ri(10, 99)]); const ix = vals.indexOf(X), iy = vals.indexOf(Y); if (ix === iy) return false; if (new Set(vals).size < 4) return false;
  if (rnd() < 0.5) return add('Столбчатая диаграмма', `На диаграмме «${title}». На сколько процентов столбец «${cats[ix]}» выше столбца «${cats[iy]}»?`, p, [X - Y, (100 * (X - Y)) / X | 0, p + 10], `${X} − ${Y} = ${X - Y}. ${X - Y} : ${Y} · 100 = ${p}%.`, { suffix: '%', figure: bars(cats, vals, title) });
  const q = (100 * (X - Y)) / X; if (!Number.isInteger(q)) return false;
  return add('Столбчатая диаграмма', `На диаграмме «${title}». На сколько процентов столбец «${cats[iy]}» ниже столбца «${cats[ix]}»?`, q, [p, X - Y, 100 - q], `${X} − ${Y} = ${X - Y}. ${X - Y} : ${X} · 100 = ${q}%.`, { suffix: '%', figure: bars(cats, vals, title) }); });
target('D5', 6, () => { const yrs = pick([['2021', '2022', '2023', '2024'], ['Янв', 'Фев', 'Март', 'Апр']]); const base = pick([40, 50, 80, 100, 120, 200]), p = pick([10, 20, 25, 50, 60, 100]); const nxt = (base * (100 + p)) / 100; if (!Number.isInteger(nxt)) return false;
  const vals = [base, nxt, ri(30, 250), ri(30, 250)]; if (new Set(vals).size < 4) return false;
  return add('Столбчатая диаграмма', `На диаграмме показаны продажи магазина (тыс. тг) за разные периоды. На сколько процентов выросли продажи в «${yrs[1]}» по сравнению с «${yrs[0]}»?`, p, [nxt - base, (100 * (nxt - base)) / nxt | 0, p + 10], `Рост ${nxt} − ${base} = ${nxt - base}. ${nxt - base} : ${base} · 100 = ${p}%.`, { suffix: '%', figure: bars(yrs, vals, 'Продажи, тыс. тг') }); });
target('D6', 6, () => { const [title, cats] = pick(BARS); const total = pick([100, 200, 50, 400]); const parts = pick([[40, 30, 20, 10], [50, 25, 15, 10], [30, 30, 25, 15], [45, 25, 20, 10]]); const vals = parts.map((x) => (x * total) / 100); if (vals.some((v) => !Number.isInteger(v))) return false; const i = ri(0, 3);
  return add('Столбчатая диаграмма', `По диаграмме «${title}» найдите, сколько процентов от общей суммы всех четырёх столбцов составляет столбец «${cats[i]}».`, parts[i], [vals[i], 100 - parts[i], parts[i] + 10], `Всего ${total}. ${vals[i]} : ${total} · 100 = ${parts[i]}%.`, { suffix: '%', figure: bars(cats, vals, title) }); });

if (out.length !== 100) throw new Error(`Всего ${out.length}, нужно 100`);
const final = out.map((q, i) => ({ id: `t3-${String(i + 1).padStart(3, '0')}`, ...q }));
fs.writeFileSync(new URL('../server/book-bank/topic-03.json', import.meta.url), JSON.stringify({ topic: 3, title: 'Проценты. Круговые и столбчатые диаграммы', questions: final }, null, 1));
const kinds = {}; final.forEach((q) => { kinds[q.kind] = (kinds[q.kind] || 0) + 1; }); console.log(kinds);
