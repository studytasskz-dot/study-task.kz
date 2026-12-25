// Банки по 40 разных заданий для тем 04 и 05 пособия.
//  04 «Среднее арифметическое, размах, медиана и мода», 05 «Таблицы, множества, комбинаторика, вероятность».
// Каждое задание это отдельный шаблон с разными сюжетами. Где возможно, ответ считается перебором (а не формулой) и сверяется с формулой из пояснения.
// Запуск: node scripts/gen-book-topics-4-5.mjs → server/book-bank/topic-04.json, topic-05.json
import fs from 'node:fs';

let seed = 20270404;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const dec = (x) => String(Math.round(x * 1000) / 1000).replace('-', '−').replace('.', ',');
const frac = (a, b) => { const g = gcd(a, b); const n = a / g, d = b / g; return d === 1 ? String(n) : `${n}/${d}`; };
const WORDS = { 3: 'трёх', 4: 'четырёх', 5: 'пяти', 6: 'шести', 7: 'семи', 8: 'восьми' };
const same = (a, b, what) => { if (Math.abs(a - b) > 1e-9) throw new Error(`Расхождение (${what}): ${a} ≠ ${b}`); return a; };
const rz = (k) => (k >= 2 && k <= 4 ? 'раза' : 'раз');
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const median = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const modeOf = (a) => { const c = {}; a.forEach((x) => { c[x] = (c[x] || 0) + 1; }); const mx = Math.max(...Object.values(c)); const m = Object.keys(c).filter((k) => c[k] === mx); return m.length === 1 ? Number(m[0]) : null; };
const parse = (s) => Number(String(s).replace('−', '-').replace(',', '.'));

const COLORS = ['#2563EB', '#60A5FA', '#1E3A5F', '#F59E0B', '#93C5FD'];
const T = (x, y, s, o = '') => `<text x='${x}' y='${y}' font-family='Arial' ${o}>${s}</text>`;
function bars(cats, vals, caption = '') {
  const W = 380, H = 210, left = 30, base = 168, top = 34; const max = Math.max(...vals); const bw = Math.min(46, (W - left - 20) / cats.length - 14); const gap = (W - left - 20 - bw * cats.length) / (cats.length + 1);
  let s = `<line x1='${left}' y1='${base}' x2='${W - 10}' y2='${base}' stroke='#93C5FD' stroke-width='2'/>`;
  cats.forEach((c, i) => { const h = ((base - top) * vals[i]) / max; const x = left + gap + i * (bw + gap);
    s += `<rect x='${x.toFixed(1)}' y='${(base - h).toFixed(1)}' width='${bw}' height='${h.toFixed(1)}' rx='5' fill='${COLORS[0]}'/>`;
    s += `<text x='${(x + bw / 2).toFixed(1)}' y='${(base - h - 6).toFixed(1)}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='14' fill='#172554'>${vals[i]}</text>`;
    s += `<text x='${(x + bw / 2).toFixed(1)}' y='${base + 20}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='13' fill='#1E3A5F'>${c}</text>`; });
  return `<svg viewBox='0 0 ${W} ${H}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Диаграмма'>${caption ? T(W / 2, 16, caption, "text-anchor='middle' font-weight='700' font-size='13' fill='#64748B'") : ''}${s}</svg>`;
}
function polygon(cats, vals, caption = '') {
  const W = 380, H = 210, left = 36, base = 168, top = 36; const max = Math.max(...vals); const step = (W - left - 24) / (cats.length - 1);
  const pts = vals.map((v, i) => [left + i * step, base - ((base - top) * v) / max]);
  let s = `<line x1='${left - 10}' y1='${base}' x2='${W - 10}' y2='${base}' stroke='#93C5FD' stroke-width='2'/><polyline points='${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}' fill='none' stroke='#2563EB' stroke-width='3' stroke-linejoin='round'/>`;
  pts.forEach((p, i) => { s += `<circle cx='${p[0].toFixed(1)}' cy='${p[1].toFixed(1)}' r='5' fill='#2563EB' stroke='#fff' stroke-width='2'/>`; s += `<text x='${p[0].toFixed(1)}' y='${(p[1] - 11).toFixed(1)}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='14' fill='#172554'>${vals[i]}</text>`; s += `<text x='${p[0].toFixed(1)}' y='${base + 20}' text-anchor='middle' font-family='Arial' font-weight='700' font-size='13' fill='#1E3A5F'>${cats[i]}</text>`; });
  return `<svg viewBox='0 0 ${W} ${H}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Полигон частот'>${caption ? T(W / 2, 16, caption, "text-anchor='middle' font-weight='700' font-size='13' fill='#64748B'") : ''}${s}</svg>`;
}
function table(head, rows, caption = '') {
  const W = 380, cw = Math.min(110, (W - 20) / head.length), x0 = (W - cw * head.length) / 2, rh = 30, H = 40 + rh * (rows.length + 1);
  let s = '';
  [head, ...rows].forEach((r, ri_) => r.forEach((c, ci) => {
    s += `<rect x='${x0 + ci * cw}' y='${30 + ri_ * rh}' width='${cw}' height='${rh}' fill='${ri_ === 0 ? '#DBEAFE' : '#fff'}' stroke='#93C5FD' stroke-width='1.5'/>`;
    s += `<text x='${x0 + ci * cw + cw / 2}' y='${30 + ri_ * rh + 20}' text-anchor='middle' font-family='Arial' font-weight='${ri_ === 0 || ci === 0 ? 700 : 400}' font-size='14' fill='#172554'>${c}</text>`; }));
  return `<svg viewBox='0 0 ${W} ${H}' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Таблица'>${caption ? T(W / 2, 16, caption, "text-anchor='middle' font-weight='700' font-size='13' fill='#64748B'") : ''}${s}</svg>`;
}
function venn(a, ab, b, outside, nameA, nameB) {
  return `<svg viewBox='0 0 380 200' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Круги Эйлера'><rect x='6' y='6' width='368' height='188' rx='14' fill='#F8FAFF' stroke='#93C5FD' stroke-width='2'/><circle cx='150' cy='100' r='62' fill='#2563EB' fill-opacity='.35' stroke='#2563EB' stroke-width='3'/><circle cx='230' cy='100' r='62' fill='#F59E0B' fill-opacity='.35' stroke='#F59E0B' stroke-width='3'/>${T(115, 106, a, "text-anchor='middle' font-weight='700' font-size='20' fill='#172554'")}${T(190, 106, ab, "text-anchor='middle' font-weight='700' font-size='20' fill='#172554'")}${T(265, 106, b, "text-anchor='middle' font-weight='700' font-size='20' fill='#172554'")}${T(150, 28, nameA, "text-anchor='middle' font-weight='700' font-size='13' fill='#1D4ED8'")}${T(230, 28, nameB, "text-anchor='middle' font-weight='700' font-size='13' fill='#B45309'")}${outside === null ? '' : T(352, 184, outside, "text-anchor='end' font-weight='700' font-size='15' fill='#64748B'")}</svg>`;
}

function makeBank(n, title, build) {
  const out = []; const seen = new Set();
  function add(kind, text, answer, wrongs, why, figure = '') {
    const fmt = (v) => (typeof v === 'number' ? dec(v) : String(v).replace(/^-(?=\d)/, '−'));
    text = text.replace(/(^|[\s(])-(?=\d)/g, '$1−');
    const ans = fmt(answer); const w = [];
    for (const c of wrongs.map(fmt)) if (!(c.startsWith('−') && !ans.startsWith('−')) && c !== ans && !w.includes(c)) w.push(c);
    if (w.length < 4) { // добор соседними числами, если ответ числовой
      const v = parse(ans);
      if (Number.isFinite(v) && !/[/%]/.test(ans)) for (const d of [1, -1, 2, -2, 0.5, -0.5, 3, -3, 10]) { const c = dec(Math.round((v + d) * 100) / 100); if (c !== ans && !w.includes(c) && (v < 0 || parse(c) >= 0)) w.push(c); if (w.length >= 4) break; }
    }
    if (w.length < 4) return false;
    const key = text + figure; if (seen.has(key)) return false; seen.add(key);
    out.push({ kind, text, answer: ans, wrong: w.slice(0, 4), why: why.replace(/-(?=\d)/g, '−'), ...(figure ? { figure } : {}) });
    return true;
  }
  const rep = (cnt, fn) => { let c = 0, g = 0; while (c < cnt && g++ < 3000) if (fn()) c++; if (c < cnt) throw new Error(`не набралось заданий: ${c}/${cnt} (${fn})`); };
  build(add, rep);
  if (out.length !== 40) throw new Error(`Тема ${n}: ${out.length} заданий, нужно 40`);
  const final = shuffle(out).map((q, i) => ({ id: `t${n}-${String(i + 1).padStart(3, '0')}`, ...q }));
  fs.writeFileSync(new URL(`../server/book-bank/topic-0${n}.json`, import.meta.url), JSON.stringify({ topic: n, title, questions: final }, null, 1));
  const kinds = {}; final.forEach((q) => { kinds[q.kind] = (kinds[q.kind] || 0) + 1; }); console.log(n, kinds);
}

/* ================= ТЕМА 4 ================= */
const uniq = (n, lo, hi) => { const set = new Set(); while (set.size < n) set.add(ri(lo, hi)); return shuffle([...set]); };
const sum = (a) => a.reduce((s, x) => s + x, 0);
makeBank(4, 'Среднее арифметическое, размах, медиана и мода', (add, rep) => {
  // --- среднее: три разных сюжета
  rep(1, () => { const a = Array.from({ length: 5 }, () => ri(3, 30)); if (sum(a) % 5) return false; const m = same(mean(a), sum(a) / 5, 'mean');
    return add('Среднее арифметическое', `Найдите среднее арифметическое чисел ${a.join(', ')}.`, m, [m + 1, sum(a), median(a), Math.max(...a)], `Сумма ${a.join(' + ')} = ${sum(a)}. Делим на 5: ${m}.`); });
  rep(1, () => { const a = Array.from({ length: 4 }, () => ri(20, 40)); if (sum(a) % 4) return false; const m = mean(a);
    return add('Среднее арифметическое', `Температура воздуха в 15:00 четыре дня подряд была ${a.join('°, ')}°. Какой была средняя температура в 15:00?`, m, [m + 2, m - 2, sum(a), Math.max(...a)], `(${a.join(' + ')}) : 4 = ${m}.`); });
  rep(1, () => { const a = Array.from({ length: 6 }, () => ri(2, 9)); if (sum(a) % 6) return false; const m = mean(a);
    return add('Среднее арифметическое', `Шесть учеников решили столько задач: ${a.join(', ')}. Сколько задач в среднем решил один ученик?`, m, [m + 1, m - 1, sum(a), median(a)], `Всего ${sum(a)} задач на 6 учеников: ${sum(a)} : 6 = ${m}.`); });
  rep(1, () => { const a = [ri(1, 4) + 0.5, ri(1, 4) + 0.5, ri(2, 5) + 0.5, ri(1, 3) + 0.5]; const m = mean(a); if (!Number.isInteger(m * 4) || m === Math.floor(m) + 0) return false;
    return add('Среднее арифметическое', `Найдите среднее арифметическое чисел ${a.map(dec).join('; ')}.`, dec(m), [dec(m + 0.5), dec(m - 0.5), dec(sum(a)), dec(median(a))], `Сумма ${dec(sum(a))}, делим на 4: ${dec(m)}.`); });
  // --- медиана
  rep(1, () => { const a = uniq(7, 1, 40); const s = [...a].sort((x, y) => x - y); const med = median(a);
    return add('Медиана', `Найдите медиану ряда: ${a.join(', ')}.`, med, [Math.round(mean(a)), a[3], s[s.length - 1], s[0]], `По порядку: ${s.join(', ')}. В середине, на 4-м месте, стоит ${med}.`); });
  rep(1, () => { const a = uniq(5, 150, 185); const s = [...a].sort((x, y) => x - y); const med = median(a);
    return add('Медиана', `Рост пяти баскетболистов в сантиметрах: ${a.join(', ')}. Найдите медиану роста.`, med, [Math.round(mean(a)), a[2], s[4], s[0]], `По порядку: ${s.join(', ')}. Средний по счёту ${med} см.`); });
  rep(1, () => { const a = uniq(6, 2, 30); const s = [...a].sort((x, y) => x - y); const med = (s[2] + s[3]) / 2;
    return add('Медиана', `Найдите медиану шести чисел: ${a.join(', ')}.`, dec(med), [dec(s[2]), dec(s[3]), dec(Math.round(mean(a) * 10) / 10), dec(s[2] + s[3])], `По порядку: ${s.join(', ')}. Два средних числа ${s[2]} и ${s[3]}, медиана (${s[2]} + ${s[3]}) : 2 = ${dec(med)}.`); });
  rep(1, () => { const a = uniq(4, 9, 25); const s = [...a].sort((x, y) => x - y); const med = (s[1] + s[2]) / 2;
    return add('Медиана', `Четыре бегуна пробежали дистанцию за ${a.join(', ')} секунд. Найдите медиану времени (в секундах).`, dec(med), [dec(s[1]), dec(s[2]), dec(mean(a)), dec(s[0] + s[3])], `По порядку: ${s.join(', ')}. Медиана (${s[1]} + ${s[2]}) : 2 = ${dec(med)}.`); });
  // --- мода
  rep(1, () => { const x = pick([2, 3, 5, 7]); const arr = shuffle([...uniq(5, 1, 9).filter((v) => v !== x), x, x, x]); const m = modeOf(arr); if (m !== x) return false;
    return add('Мода', `Найдите моду ряда: ${arr.join(', ')}.`, m, [Math.max(...arr), Math.min(...arr), Math.round(mean(arr)), arr[0]], `Число ${m} встречается чаще остальных: ${arr.filter((v) => v === m).length} раза.`); });
  rep(1, () => { const x = pick([37, 38, 39, 40]); const arr = shuffle([36, 41, 42, x, x, x, 37 + ri(0, 3) === x ? 43 : 37 + ri(0, 3), x === 38 ? 36 : 38]); const m = modeOf(arr); if (m !== x) return false;
    return add('Мода', `В магазине за день купили обувь таких размеров: ${arr.join(', ')}. Какой размер самый популярный?`, m, [Math.max(...arr), Math.min(...arr), Math.round(mean(arr)), arr[0]], `Размер ${m} продали чаще всего (${arr.filter((v) => v === m).length} раза). Это и есть мода.`); });
  // --- размах
  rep(1, () => { const a = uniq(6, 5, 60); const r = Math.max(...a) - Math.min(...a);
    return add('Размах', `Найдите размах ряда: ${a.join(', ')}.`, r, [Math.max(...a), Math.min(...a), r + 1, Math.round(mean(a))], `Наибольшее ${Math.max(...a)}, наименьшее ${Math.min(...a)}. Размах ${Math.max(...a)} − ${Math.min(...a)} = ${r}.`); });
  rep(1, () => { const a = [ri(-12, -2), ri(-8, 4), ri(0, 6), ri(8, 18), ri(-5, 3)]; const r = Math.max(...a) - Math.min(...a);
    return add('Размах', `Ночью температура опускалась до ${Math.min(...a)}°C, днём поднималась до ${Math.max(...a)}°C (остальные замеры: ${a.filter((v) => v !== Math.max(...a) && v !== Math.min(...a)).join('°, ')}°). Найдите размах температур.`, r, [Math.max(...a) + Math.min(...a), Math.max(...a), Math.abs(Math.min(...a)), r + 2], `Размах = наибольшее − наименьшее = ${Math.max(...a)} − (${Math.min(...a)}) = ${r}.`); });
  // --- недостающее значение
  rep(1, () => { const m = ri(6, 14), x = ri(3, 20); const known = uniq(4, 2, 25); const total = m * 5; const y = total - sum(known); if (y < 1 || y > 40) return false;
    return add('Недостающее число', `Среднее арифметическое пяти чисел равно ${m}. Четыре из них: ${known.join(', ')}. Найдите пятое число.`, y, [m, total, y + 1, sum(known) - total > 0 ? sum(known) - total : y + 3], `Сумма пяти чисел ${m} · 5 = ${total}. Четыре известных дают ${sum(known)}, значит пятое ${total} − ${sum(known)} = ${y}.`); });
  rep(1, () => { const g = [ri(3, 5), ri(3, 5), ri(4, 5), ri(3, 5)]; const need = 4 * 5 - sum(g); if (need < 1 || need > 5) return false;
    return add('Недостающее число', `За четыре контрольные Дана получила оценки ${g.join(', ')}. Какую оценку нужно получить за пятую контрольную, чтобы средний балл стал равен 4?`, need, [4, sum(g) - 16 > 0 ? sum(g) - 16 : 2, 5, need + 1], `Сумма пяти оценок должна быть 4 · 5 = 20. Сейчас ${sum(g)}, значит нужно ${20 - sum(g)}.`); });
  rep(1, () => { const m = ri(8, 25), a = ri(3, m - 1); const b = 2 * m - a;
    return add('Недостающее число', `Среднее арифметическое двух чисел равно ${m}. Одно из них ${a}. Найдите другое число.`, b, [m, a + m, m - a, 2 * m], `Сумма двух чисел ${m} · 2 = ${2 * m}. Другое число ${2 * m} − ${a} = ${b}.`); });
  // --- добавили/убрали число
  rep(1, () => { const n = 4, m = ri(6, 14), x = m + 5 * ri(1, 4); const a = [m, m, m, m]; const nm = mean([...a, x]); if (!Number.isInteger(nm)) return false;
    return add('Изменение среднего', `Среднее арифметическое четырёх чисел равно ${m}. К ним добавили число ${x}. Чему стало равно среднее арифметическое пяти чисел?`, nm, [(m + x) / 2, m + 1, x, m], `Сумма четырёх чисел ${m * 4}. С новым числом ${m * 4 + x}. Делим на 5: ${nm}.`); });
  rep(1, () => { const m = ri(10, 20), x = m + ri(4, 12), n = 5; const nm = (m * n - x) / (n - 1); if (!Number.isInteger(nm)) return false;
    return add('Изменение среднего', `Средний возраст пяти игроков команды ${m} лет. Из команды ушёл игрок, которому ${x} лет. Каким стал средний возраст оставшихся четырёх игроков?`, nm, [m, m - 1, (m + x) / 2, x], `Сумма возрастов ${m * 5}. Без ушедшего ${m * 5 - x}. Делим на 4: ${nm}.`); });
  rep(1, () => { const nb = ri(2, 4), na = ri(2, 3); const mA = ri(70, 90), mB = ri(50, 69); const all = (nb * mB + na * mA) / (nb + na); if (!Number.isInteger(all)) return false;
    return add('Среднее двух групп', `В одной группе ${na} спортсмена со средним весом ${mA} кг, в другой ${nb} спортсмена со средним весом ${mB} кг. Каков средний вес всех спортсменов вместе (кг)?`, all, [(mA + mB) / 2, mA, mB, all + 2], `Общий вес ${na} · ${mA} + ${nb} · ${mB} = ${na * mA + nb * mB}. Спортсменов ${na + nb}. ${na * mA + nb * mB} : ${na + nb} = ${all}.`); });
  rep(1, () => { const g = 10, b = 15, hg = pick([150, 154, 158]), hb = pick([160, 165, 170]); const all = (g * hg + b * hb) / (g + b); if (!Number.isInteger(all)) return false;
    return add('Среднее двух групп', `В классе ${g} девочек, их средний рост ${hg} см, и ${b} мальчиков, их средний рост ${hb} см. Каков средний рост всего класса (см)?`, all, [(hg + hb) / 2, hb, hg, all + 1], `Сумма ростов: ${g} · ${hg} + ${b} · ${hb} = ${g * hg + b * hb}. Учеников ${g + b}. Среднее ${all}.`); });
  // --- таблица частот
  rep(1, () => { const c5 = ri(2, 6), c4 = ri(3, 7), c3 = ri(1, 3), n = c5 + c4 + c3; const tot = 5 * c5 + 4 * c4 + 3 * c3; if ((tot * 10) % n || tot / n === 4) return false;
    return add('Таблица частот', `За контрольную в классе поставили: «5» — ${c5} шт., «4» — ${c4} шт., «3» — ${c3} шт. Найдите средний балл.`, tot / n, [4, (5 + 4 + 3) / 3, tot / n + 0.5 === 4.5 ? 4 : tot / n + 1, c5], `Сумма баллов ${5 * c5} + ${4 * c4} + ${3 * c3} = ${tot}. Оценок ${n}. ${tot} : ${n} = ${tot / n}.`); });
  rep(1, () => { const rows = [[36, ri(1, 4)], [37, ri(2, 6)], [38, ri(5, 9)], [39, ri(2, 6)], [40, ri(1, 4)]]; const best = rows.reduce((a, b) => (b[1] > a[1] ? b : a)); if (rows.filter((r) => r[1] === best[1]).length > 1) return false;
    return add('Таблица частот', `В таблице показано, сколько пар обуви каждого размера продали за день. Какой размер самый популярный?`, best[0], [rows[0][0], rows[4][0], 38 === best[0] ? 37 : 38, best[1]], `Больше всего продали размер ${best[0]} (${best[1]} пар). Это мода.`, table(['Размер', ...rows.map((r) => r[0])], [['Пар', ...rows.map((r) => r[1])]]) ) && true; });
  // --- средняя скорость
  rep(1, () => { const [a, b] = pick([[60, 40], [30, 60], [40, 60], [20, 30], [90, 60]]); const v = 2 * a * b / (a + b); if (!Number.isInteger(v)) return false;
    return add('Средняя скорость', `Автомобиль проехал путь из A в B со скоростью ${a} км/ч, а обратно по той же дороге со скоростью ${b} км/ч. Найдите среднюю скорость на всём пути (км/ч).`, v, [(a + b) / 2, Math.abs(a - b), a + b - v, v + 2], `Пусть путь в одну сторону S. Время ${frac(1, a)}S + ${frac(1, b)}S, весь путь 2S. Средняя скорость 2ab : (a + b) = ${v}. (А не простое среднее ${(a + b) / 2}.)`); });
  rep(1, () => { const d = ri(2, 6) * 60, a = pick([30, 20, 15]); const t1 = d / a, t2 = d / (a * 2); const v = (2 * d) / (t1 + t2);
    return add('Средняя скорость', `Велосипедист ехал ${d} км со скоростью ${a} км/ч, а потом ещё ${d} км со скоростью ${a * 2} км/ч. Найдите среднюю скорость (км/ч).`, v, [a * 1.5, a, a * 2, v + 2], `Время ${d} : ${a} + ${d} : ${a * 2} = ${t1} + ${t2} = ${t1 + t2} ч. Путь ${2 * d} км. ${2 * d} : ${t1 + t2} = ${v} км/ч.`); });
  // --- по диаграмме
  rep(1, () => { const cats = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт']; const a = Array.from({ length: 5 }, () => ri(4, 20)); if (sum(a) % 5) return false; const m = mean(a);
    return add('Диаграмма', 'На диаграмме показано, сколько страниц прочитал Арман за каждый день недели. Сколько страниц в среднем он читал в день?', m, [Math.max(...a), median(a), m + 2, sum(a)], `Сумма ${a.join(' + ')} = ${sum(a)}. ${sum(a)} : 5 = ${m}.`, bars(cats, a, 'Страниц за день')); });
  rep(1, () => { const cats = ['Янв', 'Фев', 'Март', 'Апр']; const a = Array.from({ length: 4 }, () => ri(10, 60)); if (sum(a) % 4) return false; const m = mean(a);
    return add('Диаграмма', 'На диаграмме показано число посетителей кафе (человек) по месяцам. Найдите среднее число посетителей за месяц.', m, [Math.max(...a), Math.round(median(a)), m + 3, sum(a)], `(${a.join(' + ')}) : 4 = ${m}.`, bars(cats, a, 'Посетителей в месяц')); });
  rep(1, () => { const cats = ['5А', '5Б', '5В', '5Г', '5Д']; const a = uniq(5, 10, 40); const r = Math.max(...a) - Math.min(...a);
    return add('Диаграмма', 'По диаграмме найдите размах: на сколько наибольший сбор макулатуры отличается от наименьшего (кг).', r, [Math.max(...a), Math.min(...a), r + 2, Math.round(mean(a))], `Наибольший столбец ${Math.max(...a)}, наименьший ${Math.min(...a)}. Размах ${r}.`, bars(cats, a, 'Макулатура, кг')); });
  rep(1, () => { const cats = ['1', '2', '3', '4', '5']; const a = uniq(5, 6, 40); const med = median(a);
    return add('Диаграмма', 'На диаграмме показано число очков, набранных командой в каждом из пяти матчей. Найдите медиану.', med, [Math.round(mean(a)), a[2], Math.max(...a), Math.min(...a)], `По порядку: ${[...a].sort((x, y) => x - y).join(', ')}. Медиана ${med}.`, bars(cats, a, 'Очков за матч')); });
  // --- таблица: среднее
  rep(1, () => { const names = ['Нурлан', 'Аида', 'Ержан', 'Мадина']; const a = Array.from({ length: 4 }, () => ri(8, 20)); if (sum(a) % 4) return false; const m = mean(a);
    return add('Таблица', 'В таблице указано, сколько приседаний сделали ученики. Сколько приседаний в среднем сделал один ученик?', m, [Math.max(...a), m + 1, sum(a), median(a)], `(${a.join(' + ')}) : 4 = ${m}.`, table(['Ученик', 'Приседаний'], names.map((nm, i) => [nm, a[i]]))); });
  // --- сумма по среднему, первые n натуральных
  rep(1, () => { const n = ri(5, 9), m = ri(6, 15);
    return add('Сумма по среднему', `Среднее арифметическое ${n} чисел равно ${m}. Чему равна сумма этих чисел?`, n * m, [n + m, m, n * m + n, n * m - n], `Среднее = сумма : количество, поэтому сумма ${m} · ${n} = ${n * m}.`); });
  rep(1, () => { const n = pick([9, 11, 13, 15]); const brute = mean(Array.from({ length: n }, (_, i) => i + 1));
    return add('Среднее арифметическое', `Найдите среднее арифметическое всех натуральных чисел от 1 до ${n}.`, brute, [n, n / 2, brute + 1, n - 1], `Числа расположены симметрично, среднее равно серединному числу (1 + ${n}) : 2 = ${brute}.`); });
  // --- мода и среднее вместе
  rep(1, () => { const x = ri(8, 12); const arr = [2, 4, 4, 6, x]; const m = mean(arr); if (modeOf(arr) !== 4) return false;
    const target = m; return add('Мода и среднее', `В ряду чисел 2, 4, 4, 6, x мода равна 4, а среднее арифметическое равно ${dec(target)}. Найдите x.`, x, [4, 6, x + 1, sum([2, 4, 4, 6])], `Сумма пяти чисел ${dec(target)} · 5 = ${dec(target * 5)}. Остальные дают 16, значит x = ${dec(target * 5)} − 16 = ${x}.`); });
  // --- понятия: как меняются показатели
  rep(1, () => { const k = ri(2, 6);
    return add('Свойства показателей', `Каждое число ряда увеличили на ${k}. Как изменились среднее арифметическое и размах ряда?`, `Среднее выросло на ${k}, размах не изменился`, [`Среднее и размах выросли на ${k}`, `Среднее не изменилось, размах вырос на ${k}`, `Среднее выросло в ${k} ${rz(k)}, размах не изменился`, `Ни среднее, ни размах не изменились`], `К среднему прибавится ${k}, потому что прибавлено к каждому числу. Расстояние между наибольшим и наименьшим останется тем же.`); });
  rep(1, () => { const k = ri(2, 5);
    return add('Свойства показателей', `Каждое число ряда умножили на ${k}. Как изменились среднее арифметическое и размах?`, `Оба увеличились в ${k} ${rz(k)}`, [`Оба увеличились на ${k}`, `Среднее увеличилось в ${k} ${rz(k)}, размах не изменился`, `Размах увеличился в ${k} ${rz(k)}, среднее не изменилось`, `Оба не изменились`], `При умножении каждого числа на ${k} сумма, а значит и среднее, увеличится в ${k} ${rz(k)}. Размах (разность наибольшего и наименьшего) тоже в ${k} ${rz(k)}.`); });
  rep(1, () => { const k = pick([4, 5, 6, 7]);
    return add('Свойства показателей', `Каждый из ${k + 3} игроков набрал ровно ${k * 2} очков. Какое утверждение верно?`, 'Размах равен 0, среднее равно моде', [`Размах равен ${k * 2}`, 'Мода не существует, размах равен 0', 'Среднее больше медианы', `Среднее равно ${k + 3}`], `Все числа одинаковы, поэтому наибольшее и наименьшее равны, размах 0. Среднее, медиана и мода тоже равны ${k * 2}.`); });
  rep(1, () => { const a = uniq(5, 3, 20); const s = [...a].sort((x, y) => x - y); const big = s[4] + ri(30, 60); const b = [...s.slice(0, 4), big]; const m1 = mean(a), m2 = mean(b);
    return add('Свойства показателей', `В ряду 5 чисел самое большое число заменили на число, ещё в несколько раз большее. Какой показатель при этом точно НЕ изменится?`, 'Медиана', ['Среднее арифметическое', 'Размах', 'Сумма чисел', 'Наибольшее число'], `Медиана это число в середине упорядоченного ряда, а самое большое число стоит с краю и на середину не влияет. Среднее и размах изменятся.`) && m1 !== m2; });
  // --- убрать элемент из группы
  rep(1, () => { const m = ri(12, 18), n = 6, x = m + ri(2, 5) * 3; const nm = (m * n - x) / (n - 1); if (!Number.isInteger(nm) || nm <= 0) return false;
    return add('Изменение среднего', `Среднее арифметическое шести чисел равно ${m}. Одно из чисел, равное ${x}, вычеркнули. Найдите среднее оставшихся пяти чисел.`, nm, [m, m - 1, (m + x) / 2, x - m], `Сумма шести ${m * 6}. Без ${x} остаётся ${m * 6 - x}. Делим на 5: ${nm}.`); });
  // --- ещё три разных сюжета
  rep(1, () => { const a = uniq(5, 40, 99); const s = [...a].sort((x, y) => x - y); const med = s[2]; const r = s[4] - s[0];
    return add('Медиана и размах', `Баллы пяти участников олимпиады: ${a.join(', ')}. Чему равна разность между медианой и размахом (медиана минус размах)?`, med - r, [med + r, r, med, r - med], `По порядку: ${s.join(', ')}. Медиана ${med}, размах ${s[4]} − ${s[0]} = ${r}. Разность ${med} − ${r} = ${med - r}.`.replace('-', '−')); });
  rep(1, () => { const k = ri(3, 6), p = ri(5, 9); const a = Array.from({ length: k }, () => p); const x = p * 2 + ri(0, 4); const m = mean([...a, x]);
    if (!Number.isInteger(m * 10)) return false;
    return add('Среднее арифметическое', `Четыре дня подряд на заводе делали по ${p} станков в день, а в пятый день сделали ${x}. Сколько станков в среднем делали в день?`, dec(mean([p, p, p, p, x])), [dec(p), dec(x), dec(mean([p, x])), dec(sum([p, p, p, p, x]))], `Всего ${4 * p} + ${x} = ${4 * p + x} станков за 5 дней. ${4 * p + x} : 5 = ${dec(mean([p, p, p, p, x]))}.`); });
  rep(1, () => { const x = ri(5, 15), d = ri(2, 6); const a = [x, x + d, x + 2 * d, x + 3 * d, x + 4 * d];
    return add('Среднее и медиана', `Пять чисел идут с одинаковым шагом ${d}: ${a.join(', ')}. Чему равна разница между их средним арифметическим и медианой?`, 0, [d, 2 * d, x, 1], `У арифметической прогрессии среднее и медиана совпадают: оба равны ${a[2]}. Разница 0.`); });
  // --- время: две части
  rep(1, () => { const a = [ri(4, 9), ri(10, 14), ri(15, 20)]; const med = median(a), m = mean(a);
    return add('Размах и среднее', `Результаты трёх прыжков в длину (дм): ${a.join(', ')}. Найдите размах результатов (дм).`, Math.max(...a) - Math.min(...a), [Math.round(m), med, Math.max(...a), Math.min(...a)], `Наибольший ${Math.max(...a)}, наименьший ${Math.min(...a)}, размах ${Math.max(...a) - Math.min(...a)}.`); });
});

/* ================= ТЕМА 5 ================= */
const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const perms = (arr) => (arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p])));
makeBank(5, 'Таблицы, множества, комбинаторика, вероятность', (add, rep) => {
  // --- таблицы, гистограммы, полигоны
  rep(1, () => { const cl = ['5А', '5Б', '5В', '6А']; const a = Array.from({ length: 4 }, () => ri(18, 30));
    return add('Таблица', 'В таблице показано, сколько учеников учится в параллельных классах. Сколько всего учеников в четырёх классах?', sum(a), [sum(a) + 4, Math.max(...a) * 4, sum(a) - a[0], Math.round(sum(a) / 4)], `${a.join(' + ')} = ${sum(a)}.`, table(['Класс', 'Учеников'], cl.map((c, i) => [c, a[i]]))); });
  rep(1, () => { const st = ['Хлеб', 'Молоко', 'Сыр']; const pr = [ri(3, 9) * 50, ri(3, 9) * 60, ri(5, 12) * 100]; const q = [ri(2, 4), ri(2, 3), ri(1, 2)]; const tot = pr.reduce((s, p, i) => s + p * q[i], 0);
    return add('Таблица', 'В таблице указаны цена и количество купленных продуктов. Сколько тенге заплатили за все покупки?', tot, [sum(pr), sum(pr) * 2, tot + 100, tot - 50], `Хлеб ${pr[0]} · ${q[0]} = ${pr[0] * q[0]}, молоко ${pr[1]} · ${q[1]} = ${pr[1] * q[1]}, сыр ${pr[2]} · ${q[2]} = ${pr[2] * q[2]}. Всего ${tot}.`, table(['Товар', 'Цена, тг', 'Штук'], st.map((s, i) => [s, pr[i], q[i]]))); });
  rep(1, () => { const iv = ['0–10', '10–20', '20–30', '30–40']; const a = [ri(3, 9), ri(8, 16), ri(6, 12), ri(2, 7)]; const r = a[1] + a[2];
    return add('Гистограмма', 'На гистограмме показано, сколько школьников набрали баллы в каждом из интервалов (интервал «10–20» включает только 10…19). Сколько школьников набрали от 10 до 29 баллов?', r, [sum(a), a[1], a[2] + a[3], r + 2], `Нужны два столбца: ${a[1]} + ${a[2]} = ${r}.`, bars(iv, a, 'Число школьников')); });
  rep(1, () => { const m = ['Янв', 'Фев', 'Март', 'Апр', 'Май']; const a = uniq(5, 5, 30); const mx = m[a.indexOf(Math.max(...a))];
    return add('Полигон частот', 'На полигоне показано число солнечных дней по месяцам. В каком месяце солнечных дней было больше всего?', mx, m.filter((x) => x !== mx).slice(0, 4), `Самая высокая точка полигона ${Math.max(...a)}, это ${mx}.`, polygon(m, a, 'Солнечных дней')); });
  rep(1, () => { const m = ['2020', '2021', '2022', '2023', '2024']; const a = uniq(5, 20, 80); const d = Math.abs(a[3] - a[4]);
    return add('Полигон частот', 'Полигон показывает число жителей посёлка (в сотнях) по годам. На сколько сотен изменилась численность с 2023 к 2024 году (по модулю)?', d, [a[4], a[3], d + 10, Math.abs(a[0] - a[4])], `|${a[4]} − ${a[3]}| = ${d}.`, polygon(m, a, 'Жителей, сотен')); });
  // --- круги Эйлера
  rep(1, () => { const a = ri(4, 12), ab = ri(2, 8), b = ri(3, 11), out = ri(2, 9); const tot = a + ab + b + out;
    return add('Круги Эйлера', `На рисунке показаны ученики класса, которые ходят на футбол и на шахматы. Числа показывают, сколько учеников в каждой части; число в правом нижнем углу — те, кто не ходит ни туда, ни туда. Сколько всего учеников в классе?`, tot, [a + ab + b, tot - out + ab, a + b + out, tot + ab], `Складываем все части: ${a} + ${ab} + ${b} + ${out} = ${tot}.`, venn(a, ab, b, out, 'Футбол', 'Шахматы')); });
  rep(1, () => { const a = ri(4, 12), ab = ri(2, 8), b = ri(3, 11); const ans = a + ab;
    return add('Круги Эйлера', `На рисунке показано, сколько школьников занимается плаванием, теннисом и обоими видами сразу. Сколько школьников занимается плаванием (всего)?`, ans, [a, a + ab + b, ab, b + ab], `Плаванием занимаются и те, кто только плавает, и те, кто занимается обоими: ${a} + ${ab} = ${ans}.`, venn(a, ab, b, null, 'Плавание', 'Теннис')); });
  rep(1, () => { const A = ri(14, 24), B = ri(10, 20), both = ri(3, 8), tot = ri(30, 40); const none = tot - (A + B - both); if (none < 1 || A + B - both > tot) return false;
    return add('Множества', `В классе ${tot} человек. ${A} из них читают фантастику, ${B} читают детективы, а ${both} читают и то и другое. Сколько человек не читают ни фантастику, ни детективы?`, none, [tot - A - B, tot - A - B + 2 * both, A + B - both, none + both], `Хотя бы что-то читают ${A} + ${B} − ${both} = ${A + B - both}. Не читают ни то, ни другое ${tot} − ${A + B - both} = ${none}.`); });
  rep(1, () => { const tot = ri(25, 40), A = ri(15, 22), B = ri(12, 20); const both = A + B - tot; if (both < 2 || both > Math.min(A, B) - 1) return false;
    return add('Множества', `Все ${tot} человек в классе ходят хотя бы в один кружок: ${A} в робототехнику, ${B} в рисование. Сколько человек ходит в оба кружка?`, both, [tot - A, A + B, both + 2, Math.abs(A - B)], `Сумма ${A} + ${B} = ${A + B} считает тех, кто в обоих кружках, дважды. Лишнее ${A + B} − ${tot} = ${both} человек.`); });
  // --- комбинаторика: правило произведения
  rep(1, () => { const a = ri(3, 6), b = ri(2, 5), c = ri(2, 4); const cnt = (() => { let k = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let l = 0; l < c; l++) k++; return k; })();
    return add('Комбинаторика', `В кафе можно выбрать ${a} вида супа, ${b} вида второго блюда и ${c} вида напитка. Сколько разных обедов из трёх блюд можно составить?`, cnt, [a + b + c, a * b, cnt + a, cnt - c], `Выборы независимы, поэтому перемножаем: ${a} · ${b} · ${c} = ${cnt}.`); });
  rep(1, () => { const t = ri(4, 7), s = ri(3, 5); let k = 0; for (let i = 0; i < t; i++) for (let j = 0; j < s; j++) k++;
    return add('Комбинаторика', `Мадина выбирает наряд из одной футболки и одной юбки. Футболок у неё ${t}, юбок ${s}. Сколько разных нарядов можно составить?`, k, [t + s, t * s - t, k + s, t * s + 1], `${t} · ${s} = ${k}.`); });
  rep(1, () => { const x = ri(2, 4), y = ri(2, 4), z = ri(2, 3); const cnt = x * y * z;
    return add('Комбинаторика', `Из города A в город B ведут ${x} дороги, из B в C ведут ${y} дороги, а из C в D ${z}. Сколькими способами можно проехать из A в D через B и C?`, cnt, [x + y + z, x * y, cnt + x, cnt - 1], `На каждом участке выбираем независимо: ${x} · ${y} · ${z} = ${cnt}.`); });
  // --- перестановки
  rep(1, () => { const n = ri(3, 5); const cnt = perms(Array.from({ length: n }, (_, i) => i)).length; same(cnt, fact(n), 'perm');
    return add('Перестановки', `${n} друзей встали в очередь за билетами. Сколькими способами они могут выстроиться?`, cnt, [n * n, n * 2, cnt + n, cnt - n], `Первым может быть любой из ${n}, вторым любой из ${n - 1}, и так далее: ${Array.from({ length: n }, (_, i) => n - i).join(' · ')} = ${cnt}.`); });
  rep(1, () => { const w = pick(['ВЕТЕР', 'МАК', 'ДОМ', 'РОТ']); const cnt = new Set(perms([...w]).map((p) => p.join(''))).size;
    return add('Перестановки', `Сколько разных слов (в том числе бессмысленных) можно получить, переставляя буквы слова «${w}»?`, cnt, [w.length, w.length * 2, cnt + 2, fact(w.length) - 1], `В слове ${w.length} разных буквы, значит ${w.length}! = ${cnt}.`); });
  // --- размещения
  rep(1, () => { const dg = pick([[1, 2, 3, 4], [2, 4, 6, 8], [3, 5, 7, 9]]); let k = 0; for (const a of dg) for (const b of dg) if (a !== b) k++;
    return add('Размещения', `Сколько существует двузначных чисел, записанных разными цифрами из набора ${dg.join(', ')}?`, k, [dg.length * dg.length, dg.length * 2, k - 2, k + 4], `Цифра десятков: 4 способа, единиц: 3 способа (повторять нельзя). 4 · 3 = ${k}.`); });
  rep(1, () => { const n = ri(5, 7); let k = 0; for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) if (a !== b) for (let c = 1; c <= n; c++) if (c !== a && c !== b) k++;
    return add('Размещения', `Из ${n} кандидатов выбирают председателя, его заместителя и секретаря (разные люди). Сколькими способами это можно сделать?`, k, [n * 3, n * (n - 1), k + n, fact(n)], `Председатель: ${n} способов, заместитель: ${n - 1}, секретарь: ${n - 2}. ${n} · ${n - 1} · ${n - 2} = ${k}.`); });
  rep(1, () => { const n = ri(2, 3), L = 3; const dg = Array.from({ length: n + 1 }, (_, i) => i + 1); let k = 0; for (const a of dg) for (const b of dg) for (const c of dg) k++;
    return add('С повторениями', `Сколько трёхзначных чисел можно составить из цифр ${dg.join(', ')}, если цифры могут повторяться?`, k, [dg.length * 3, dg.length * (dg.length - 1) * (dg.length - 2), k - 1, k + dg.length], `На каждое из 3 мест выбираем любую из ${dg.length} цифр: ${dg.length}³ = ${k}.`); });
  // --- сочетания
  rep(1, () => { const n = ri(5, 9); let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) k++;
    return add('Сочетания', `${n} друзей встретились, и каждый пожал руку каждому из остальных по одному разу. Сколько всего рукопожатий?`, k, [n * (n - 1), n, k + n, k - 1], `Каждая пара считается один раз: ${n} · ${n - 1} : 2 = ${k}.`); });
  rep(1, () => { const n = ri(6, 8); let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let l = j + 1; l < n; l++) k++;
    return add('Сочетания', `Из ${n} учеников нужно выбрать троих для участия в олимпиаде (порядок не важен). Сколькими способами это можно сделать?`, k, [n * (n - 1) * (n - 2), k * 2, n * 3, k - n], `Если порядок важен, получилось бы ${n} · ${n - 1} · ${n - 2} = ${n * (n - 1) * (n - 2)}. Одну и ту же тройку мы посчитали 3! = 6 раз, значит ${n * (n - 1) * (n - 2)} : 6 = ${k}.`); });
  rep(1, () => { const n = ri(5, 8); let k = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) k++;
    return add('Сочетания', `Сколько диагоналей и сторон вместе (то есть отрезков, соединяющих пары вершин) у выпуклого ${n}-угольника?`, k, [n * (n - 3) / 2, n, n * (n - 1), k + n], `Любые две вершины дают отрезок: ${n} · ${n - 1} : 2 = ${k}.`); });
  // --- вероятность
  rep(1, () => { const r = ri(3, 6), bl = ri(2, 7), g = ri(2, 6); const tot = r + bl + g; if (frac(bl, tot).includes('1/1')) return false;
    return add('Вероятность', `В мешке ${r} красных, ${bl} синих и ${g} зелёных шаров, одинаковых на ощупь. Наугад достают один шар. Какова вероятность, что он синий?`, frac(bl, tot), [frac(tot - bl, tot), frac(bl, r + g), frac(1, 3), frac(r, tot)], `Всего шаров ${tot}, синих ${bl}. Вероятность ${bl}/${tot}${frac(bl, tot) !== `${bl}/${tot}` ? ` = ${frac(bl, tot)}` : ''}.`); });
  rep(1, () => { const n = pick([20, 25, 30, 40]), k = pick([5, 6, 8, 10]); if (n % k) return false;
    return add('Вероятность', `В лотерее ${n} билетов, из них ${k} выигрышных. Покупают один билет. Какова вероятность выигрыша?`, frac(k, n), [frac(n - k, n), frac(k, n - k), frac(1, k), frac(k, n * 2)], `Благоприятных исходов ${k}, всех ${n}. Вероятность ${frac(k, n)}.`); });
  rep(1, () => { const k = pick([3, 4, 5, 6]);
    return add('Вероятность', `Игральный кубик бросают один раз. Какова вероятность, что выпадет число очков, большее ${k - 2}?`, frac(6 - (k - 2), 6), [frac(k - 2, 6), frac(1, 6), frac(1, 2), frac(7 - k, 7)], `Подходят числа ${k - 1}…6, это ${6 - (k - 2)} исхода из 6.`); });
  rep(1, () => { const k = pick([3, 5, 7, 8, 9]); let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === k) c++;
    return add('Вероятность', `Дважды бросают игральный кубик. Какова вероятность, что сумма выпавших очков равна ${k}?`, frac(c, 36), [frac(1, 6), frac(1, 12), frac(c, 6), frac(c + 1, 36)], `Всего исходов 36. Сумма ${k} получается в ${c} случаях. Вероятность ${frac(c, 36)}.`); });
  rep(1, () => { const k = pick([2, 5, 8, 10]); let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a * b > 20 + k) c++; if (!c) return false;
    return add('Вероятность', `Два кубика бросают одновременно. Какова вероятность, что произведение очков больше ${20 + k}?`, frac(c, 36), [frac(c, 6), frac(1, 36), frac(c + 1, 36), frac(36 - c, 36)], `Перебираем 36 пар: подходит ${c}. Вероятность ${frac(c, 36)}.`); });
  rep(1, () => { const heads = pick([2, 3]); const n = heads === 2 ? 3 : 4; let c = 0; for (let m = 0; m < 2 ** n; m++) if (m.toString(2).split('1').length - 1 === heads) c++;
    return add('Вероятность', `Монету бросают ${n} раза. Какова вероятность, что орёл выпадет ровно ${heads} раза?`, frac(c, 2 ** n), [frac(1, 2 ** n), frac(1, 2), frac(heads, n), frac(c + 1, 2 ** n)], `Всего исходов ${2 ** n}, подходящих ${c}. Вероятность ${frac(c, 2 ** n)}.`); });
  rep(1, () => { const p = pick([0.1, 0.2, 0.3, 0.25, 0.4]);
    return add('Противоположное событие', `Вероятность того, что сегодня пойдёт дождь, равна ${dec(p)}. Какова вероятность, что дождя не будет?`, dec(1 - p), [dec(p), dec(1 + p), dec(p / 2), dec(1 - p - 0.1)], `События «дождь» и «нет дождя» противоположны: 1 − ${dec(p)} = ${dec(1 - p)}.`); });
  rep(1, () => { const n = ri(20, 30), d = ri(1, 4) + 1;
    return add('Противоположное событие', `В коробке ${n} карандашей, из них ${d} сломаны. Наугад берут один карандаш. Какова вероятность, что он целый?`, frac(n - d, n), [frac(d, n), frac(n - d, d), frac(1, n), frac(n - d, n + d)], `Целых ${n - d} из ${n}, вероятность ${frac(n - d, n)}.`); });
  rep(1, () => { const p1 = pick([0.5, 0.6, 0.7, 0.8]), p2 = pick([0.4, 0.5, 0.9]); const pr = Math.round(p1 * p2 * 1000) / 1000;
    return add('Независимые события', `Первый стрелок попадает в цель с вероятностью ${dec(p1)}, второй с вероятностью ${dec(p2)}. Каждый стреляет один раз. Какова вероятность, что попадут оба?`, dec(pr), [dec(p1 + p2), dec((p1 + p2) / 2), dec(Math.round((1 - p1) * (1 - p2) * 1000) / 1000), dec(Math.min(p1, p2))], `События независимы, вероятности перемножаются: ${dec(p1)} · ${dec(p2)} = ${dec(pr)}.`); });
  rep(1, () => { const p1 = pick([0.9, 0.8, 0.7]), p2 = pick([0.9, 0.8, 0.6]); const pr = Math.round((1 - (1 - p1) * (1 - p2)) * 1000) / 1000;
    return add('Независимые события', `Вероятность того, что первый лифт исправен, равна ${dec(p1)}, а второй ${dec(p2)}. Какова вероятность, что хотя бы один лифт исправен?`, dec(pr), [dec(Math.round(p1 * p2 * 1000) / 1000), dec(p1 + p2), dec(Math.round((1 - p1) * (1 - p2) * 1000) / 1000), dec(Math.max(p1, p2))], `Противоположное событие «оба сломаны»: ${dec(Math.round((1 - p1) * 1000) / 1000)} · ${dec(Math.round((1 - p2) * 1000) / 1000)} = ${dec(Math.round((1 - p1) * (1 - p2) * 1000) / 1000)}. Тогда 1 − это = ${dec(pr)}.`); });
  // --- частота и ожидание
  rep(1, () => { const n = pick([50, 100, 200, 250, 500]), k = pick([2, 3, 4, 5, 8, 10]); const f = k / n;
    return add('Частота', `Из ${n} проверенных лампочек ${k} оказались бракованными. Найдите относительную частоту брака.`, dec(f), [dec(k / (n - k)), dec(n / k), dec(f * 10), dec(f / 2)], `${k} : ${n} = ${dec(f)}.`); });
  rep(1, () => { const n = pick([20, 40, 50, 80, 100]), p = pick([0.1, 0.2, 0.25, 0.5]); const e = n * p; if (!Number.isInteger(e)) return false;
    return add('Ожидаемое число', `Вероятность того, что случайно выбранная деталь бракованная, равна ${dec(p)}. Сколько бракованных деталей в среднем будет среди ${n} деталей?`, e, [n - e, n * (1 - p) === e ? e + 5 : n * (1 - p), e + 5, e * 2], `${n} · ${dec(p)} = ${e}.`); });
  rep(1, () => { const n = pick([60, 120, 180, 240]);
    return add('Ожидаемое число', `Игральный кубик бросили ${n} раз. Сколько раз в среднем должна выпасть шестёрка?`, n / 6, [n / 3, n / 2, n - n / 6, n / 12], `Вероятность шестёрки 1/6, значит ожидаем ${n} : 6 = ${n / 6} раз.`); });
  rep(1, () => { const n = pick([10, 12, 15, 20]), k = pick([3, 4, 5]); let c = 0; for (let i = 1; i <= n; i++) if (i % k === 0) c++; if (!c) return false;
    return add('Вероятность', `Из карточек с числами от 1 до ${n} наугад берут одну. Какова вероятность, что число на ней кратно ${k}?`, frac(c, n), [frac(k, n), frac(c, n - c), frac(1, k + 1), frac(c + 1, n)], `Кратны ${k}: ${Array.from({ length: n }, (_, i) => i + 1).filter((v) => v % k === 0).join(', ')}, всего ${c} из ${n}. Вероятность ${frac(c, n)}.`); });
  // --- ещё шесть разных заданий
  rep(1, () => { const n = ri(4, 6); const names = ['Айя', 'Бек', 'Дана', 'Ерлан', 'Жанар', 'Зере'].slice(0, n); let k = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) k++;
    return add('Размещения', `${n} друзей (${names.join(', ')}) обмениваются открытками: каждый отправляет каждому из остальных по одной открытке. Сколько всего открыток отправлено?`, k, [k / 2, n * n, n * 2, k + n], `Каждый отправляет ${n - 1} открыток, а друзей ${n}: ${n} · ${n - 1} = ${k}. (Здесь А→Б и Б→А разные открытки, в отличие от рукопожатий.)`); });
  rep(1, () => { const a = ri(3, 6), b = ri(2, 5); const cnt = a * b * 2;
    return add('Комбинаторика', `В меню ${a} вида пиццы и ${b} вида сока. Можно взять набор из пиццы и сока, а ещё на выбор десерт или ничего (2 варианта: «с десертом» или «без»). Сколько разных вариантов заказа?`, cnt, [a * b, a + b + 2, cnt + a, a * b * 3], `Пицца ${a} · сок ${b} · десерт 2 = ${cnt}.`); });
  rep(1, () => { const tot = ri(30, 45), a = ri(18, 26), b = ri(15, 24); const only = a + b - tot; if (only < 3 || only > 12) return false; const onlyA = a - only;
    return add('Множества', `В классе ${tot} человек, и каждый изучает хотя бы один язык. Английский изучают ${a} человек, немецкий ${b}. Сколько человек изучают только английский?`, onlyA, [a, tot - b + only, a - b, onlyA + 2], `Изучают оба языка ${a} + ${b} − ${tot} = ${only}. Только английский: ${a} − ${only} = ${onlyA}.`); });
  rep(1, () => { const w = ri(3, 6), g = ri(2, 5); const tot = w + g; const p = frac(w * (w - 1), tot * (tot - 1)); if (tot < 5) return false;
    return add('Вероятность', `В мешке ${w} белых и ${g} чёрных шаров. Не глядя вынимают два шара подряд (первый не возвращают). Какова вероятность, что оба шара белые?`, p, [frac(w, tot), frac(w * w, tot * tot), frac(w * (w - 1), tot * tot), frac(2 * w, tot * (tot - 1))], `Первый белый: ${w}/${tot}. Второй белый: ${w - 1}/${tot - 1}. Перемножаем: ${p}.`); });
  rep(1, () => { const n = ri(5, 9); const cnt = 2 ** n;
    return add('Комбинаторика', `Для каждой из ${n} лампочек гирлянды можно выбрать: включена или выключена. Сколько существует разных состояний гирлянды?`, cnt, [n * 2, n * n, cnt - 1, cnt + 2], `У каждой лампочки 2 состояния, лампочек ${n}, значит 2^${n} = ${cnt}.`); });
  rep(1, () => { const nums = uniq(10, 1, 50).slice(0, 10); const k = pick([2, 3, 5]); const good = nums.filter((v) => v % k === 0).length; if (good === 0 || good === 10) return false;
    return add('Вероятность', `На десяти карточках записаны числа ${nums.join(', ')}. Из них наугад выбирают одну. Какова вероятность, что число делится на ${k}?`, frac(good, 10), [frac(10 - good, 10), frac(good, 9), frac(1, k), frac(good + 1, 10)], `Делятся на ${k}: ${nums.filter((v) => v % k === 0).join(', ')}, всего ${good} из 10. Вероятность ${frac(good, 10)}.`); });
});
