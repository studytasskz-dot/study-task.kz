// Генератор банка из 100 заданий для темы 01 пособия «Логические задания с числовыми значениями».
// Ответы считаются кодом, а не вручную. Запуск: node scripts/gen-book-topic1.mjs  → server/book-bank/topic-01.json
import fs from 'node:fs';

let seed = 20270101;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const sub = (n) => String(n).split('').map((c) => '₀₁₂₃₄₅₆₇₈₉'[+c]).join('');
const sup = (n) => String(n).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const fmt = (n) => String(n).replace('-', '−');
const out = []; const seen = new Set();
function add(kind, text, answer, extras, why) {
  if (seen.has(text)) return false;
  const digit = kind.startsWith('Последняя цифра');
  const wrong = [];
  for (const e of [...extras, ...[1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 4, -4, 6, -6, 7, -7].map((d) => answer + d)]) {
    if (e !== answer && !wrong.includes(e) && Number.isFinite(e) && (answer < 0 || (digit ? e >= 0 && e <= 9 : answer === 0 ? e >= 0 : e >= 1))) wrong.push(e);
    if (wrong.length === 4) break;
  }
  if (wrong.length < 4) return false;
  seen.add(text); out.push({ kind, text, answer: fmt(answer), wrong: wrong.map(fmt), why: why.replace(/-(?=\d)/g, '−') });
  return true;
}
const target = (kind, n, make) => { let c = 0, guard = 0; while (c < n && guard++ < 5000) if (make()) c++; if (c < n) throw new Error(`${kind}: ${c}/${n}`); };

/* A. Новая операция */
const OPS = [
  ['a·b − b', (a, b) => a * b - b, (a, b) => `${a}·${b} − ${b} = ${a * b} − ${b}`],
  ['2a + 3b', (a, b) => 2 * a + 3 * b, (a, b) => `2·${a} + 3·${b} = ${2 * a} + ${3 * b}`],
  ['a² − b', (a, b) => a * a - b, (a, b) => `${a}² − ${b} = ${a * a} − ${b}`],
  ['3a − 2b', (a, b) => 3 * a - 2 * b, (a, b) => `3·${a} − 2·${b} = ${3 * a} − ${2 * b}`],
  ['a² + b²', (a, b) => a * a + b * b, (a, b) => `${a}² + ${b}² = ${a * a} + ${b * b}`],
  ['(a + b)·b', (a, b) => (a + b) * b, (a, b) => `(${a} + ${b})·${b} = ${a + b}·${b}`],
  ['a·b + a', (a, b) => a * b + a, (a, b) => `${a}·${b} + ${a} = ${a * b} + ${a}`],
  ['2a² − 3b²', (a, b) => 2 * a * a - 3 * b * b, (a, b) => `2·${a}² − 3·${b}² = ${2 * a * a} − ${3 * b * b}`],
  ['a·(b − a)', (a, b) => a * (b - a), (a, b) => `${a}·(${b} − ${a}) = ${a}·${b - a}`],
  ['(a − b)² + a', (a, b) => (a - b) ** 2 + a, (a, b) => `(${a} − ${b})² + ${a} = ${(a - b) ** 2} + ${a}`],
  ['a² − b² + 1', (a, b) => a * a - b * b + 1, (a, b) => `${a}² − ${b}² + 1 = ${a * a} − ${b * b} + 1`],
  ['4a − b·a', (a, b) => 4 * a - b * a, (a, b) => `4·${a} − ${b}·${a} = ${4 * a} − ${b * a}`],
];
const SYM = ['⊕', '∘', '⊗', '★', '∗', '♦'];
target('A', 22, () => {
  const [f, fn, step] = pick(OPS); const a = ri(2, 9), b = ri(2, 9), s = pick(SYM);
  const v = fn(a, b); if (v < 0 && rnd() < 0.7) return false;
  return add('Новая операция', `Найдите значение выражения ${a} ${s} ${b}, если a ${s} b = ${f}.`, v, [fn(b, a), fn(a, b) + a, fn(a, b) - b], `Подставляем a = ${a}, b = ${b}: ${step(a, b)} = ${v}.`);
});
target('A2', 4, () => {
  const k = ri(2, 5), m = ri(2, 6), b = ri(2, 9), s = pick(SYM), a = ri(2, 9);
  const v = k * a + m * b;
  return add('Новая операция', `Известно, что x ${s} y = ${k}x + ${m}y. Найдите y, если ${a} ${s} y = ${v}.`, b, [Math.floor(v / m), v - a, a], `${k}·${a} + ${m}y = ${v}, откуда ${m}y = ${v - k * a}, y = ${b}.`);
});

/* B. Ряды */
const SERIES = [
  () => { const s = ri(2, 15), d = ri(3, 9); const t = [0, 1, 2, 3, 4].map((i) => s + d * i); return [`${t.join(', ')}, …`, s + 5 * d, [s + 4 * d + 1, s + 6 * d], `Каждое число больше предыдущего на ${d}: ${t[4]} + ${d} = ${s + 5 * d}.`]; },
  () => { const s = ri(1, 4), q = pick([2, 3, 4]); const t = [0, 1, 2, 3].map((i) => s * q ** i); return [`${t.join(', ')}, …`, s * q ** 4, [t[3] + q, t[3] * 2], `Каждое число умножаем на ${q}: ${t[3]} · ${q} = ${s * q ** 4}.`]; },
  () => { const s = ri(2, 9), d = ri(2, 5); const t = [s]; let step = d; for (let i = 0; i < 3; i++) { t.push(t[i] + step); step *= 2; } return [`${t.join(', ')}, …`, t[3] + step, [t[3] + step / 2, t[3] + step - 1], `Разности: ${t[1] - t[0]}, ${t[2] - t[1]}, ${t[3] - t[2]}, каждая вдвое больше. Следующая ${step}, ответ ${t[3] + step}.`]; },
  () => { const s = ri(1, 6); const t = [s]; for (let i = 1; i <= 4; i++) t.push(t[i - 1] + i); return [`${t.join(', ')}, …`, t[4] + 5, [t[4] + 4, t[4] + 6], `Разности 1, 2, 3, 4, дальше 5: ${t[4]} + 5 = ${t[4] + 5}.`]; },
  () => { const k = ri(1, 5); const t = [1, 2, 3, 4, 5].map((n) => n * n + k); return [`${t.join(', ')}, …`, 36 + k, [t[4] + 7, t[4] + 9], `Каждое число равно n² + ${k}. Шестое: 36 + ${k} = ${36 + k}.`]; },
  () => { const s = ri(2, 6); const t = [s]; for (let i = 1; i < 6; i++) t.push(i % 2 ? t[i - 1] * 2 : t[i - 1] + 1); return [`${t.slice(0, 6).join(', ')}, …`, t[5] + 1, [t[5] * 2, t[5] + 2, t[5] * 2 + 1], `Правило по очереди: ×2, +1, ×2, +1… Последний шаг был ×2 (${t[4]} → ${t[5]}), значит дальше +1: ${t[5]} + 1 = ${t[5] + 1}.`]; },
  () => { const a = ri(1, 5), b = ri(10, 40), da = ri(1, 3), db = ri(5, 15); const t = [a, b, a + da, b + db, a + 2 * da, b + 2 * db]; return [`${t.join(', ')}, …`, a + 3 * da, [b + 3 * db, a + 2 * da + 1], `Числа через одно образуют два ряда. В первом (${a}, ${a + da}, ${a + 2 * da}) прибавляем ${da}, следующее ${a + 3 * da}.`]; },
  () => { const s = ri(2, 9), d = ri(3, 8); const t = [s, s + d, s + 2 * d, s + 3 * d]; return [`${t[0]}, ?, ${t[2]}, ${t[3]}`, s + d, [s + d + 1, s + d - 1], `Разность ${d}: пропущенное число ${s} + ${d} = ${s + d}. (Вопрос: чему равно «?».)`]; },
  () => { const c = ri(2, 5), e = ri(-3, 4), m = ri(8, 15); return [`aₙ = ${c}n ${e < 0 ? '−' : '+'} ${Math.abs(e) || 1}`, c * m + (e || 1), [c * (m - 1) + (e || 1), c * m], `a${m} = ${c}·${m} ${e < 0 ? '−' : '+'} ${Math.abs(e) || 1} = ${c * m + (e || 1)}.`]; },
];
target('B', 24, () => {
  const idx = Math.floor(rnd() * SERIES.length); const [row, ans, ex, why] = SERIES[idx]();
  if (idx === 8) return add('Закономерность', `Последовательность задана формулой ${row}. Найдите a${sub(Number(why.match(/^a(\d+)/)[1]))}.`, ans, ex, why);
  if (idx === 7) return add('Закономерность', `Найдите число, которое стоит вместо «?»: ${row}.`, ans, ex, why.replace(' (Вопрос: чему равно «?».)', ''));
  return add('Закономерность', `Найдите следующее число: ${row}`, ans, ex, why);
});

/* C. Последняя цифра */
const cycle = (b) => { const c = []; let x = b % 10; do { c.push(x); x = (x * b) % 10; } while (x !== c[0]); return c; };
target('C', 15, () => {
  const b = pick([2, 3, 4, 7, 8, 9, 12, 13, 17, 19]), e = ri(11, 98);
  const c = cycle(b), L = c.length; const v = c[(e - 1) % L];
  return add('Последняя цифра степени', `Какой цифрой заканчивается число ${b}${sup(e)}?`, v, [...c.filter((x) => x !== v), (v + 1) % 10, (v + 3) % 10], `Последние цифры степеней числа ${b % 10} ходят по кругу: ${c.join(', ')} (длина цикла ${L}). ${e} : ${L} даёт остаток ${e % L}, поэтому ${e % L === 0 ? `берём последнюю цифру цикла: ${v}` : `берём цифру на месте ${e % L}: ${v}`}.`);
});
target('C2', 3, () => {
  const n = [ri(11, 39), ri(11, 39), ri(11, 39)]; const v = (n[0] * n[1] * n[2]) % 10;
  return add('Последняя цифра', `Какой цифрой заканчивается произведение ${n.join(' · ')}?`, v, [(n[0] + n[1] + n[2]) % 10, (v + 2) % 10, (v + 5) % 10], `Перемножаем последние цифры: ${n[0] % 10}·${n[1] % 10}·${n[2] % 10} заканчивается на ${v}.`);
});

/* D. Условия с числами */
const pairs = [];
for (let k = 4; k <= 9; k++) for (let m = 2; m < k; m++) for (let n = 5; n <= 20; n += 5) { const x = (n * (m - 1)) / (k - m); if (Number.isInteger(x) && x >= 3 && x <= 14) pairs.push([k, m, n, x]); }
target('D', 6, () => {
  const [k, m, n, x] = pick(pairs); const word = (z) => (z === 2 ? 'вдвое' : z === 3 ? 'втрое' : `в ${z} раз`);
  return add('Условие с числами', `Отец в ${k} раз старше сына, а через ${n} лет будет старше ${word(m)}. Сколько лет сыну?`, x, [x + 5, n - x, x * 2], `Сыну x лет, отцу ${k}x. Через ${n} лет: ${k}x + ${n} = ${m}(x + ${n}), откуда ${k - m}x = ${n * (m - 1)}, x = ${x}.`);
});
target('D2', 4, () => {
  const s = ri(5, 14), k = ri(3, 6); const sum = s * (k + 1);
  return add('Условие с числами', `Сумма возрастов отца и сына ${sum} лет, отец старше сына в ${k} раз(а). Сколько лет отцу?`, s * k, [s, sum - s * k + 1, s * (k - 1)], `Сын x, отец ${k}x, вместе ${k + 1}x = ${sum}, x = ${s}. Отцу ${k}·${s} = ${s * k}.`);
});
target('D3', 2, () => {
  const x = ri(5, 30), a = ri(2, 6), b = ri(3, 20); const c = x * a + b;
  return add('Условие с числами', `Задуманное число умножили на ${a}, прибавили ${b} и получили ${c}. Какое число задумали?`, x, [(c - b) / a + 1, c - b, c / a], `Идём обратно: ${c} − ${b} = ${c - b}, затем ${c - b} : ${a} = ${x}.`);
});

/* E. Подсчёт цифр и чисел */
const count = (N, d) => { let c = 0; for (let i = 1; i <= N; i++) c += String(i).split(String(d)).length - 1; return c; };
target('E', 4, () => {
  const N = pick([30, 40, 50, 60, 70, 99, 100]), d = ri(1, 9);
  return add('Подсчёт цифр', `Сколько раз цифра ${d} встречается в записи всех чисел от 1 до ${N}?`, count(N, d), [count(N, d) + 1, count(N, d) - 1, Math.floor(N / 10)], `Считаем цифру ${d} отдельно на месте единиц и десятков и складываем: получается ${count(N, d)}.`);
});
target('E2', 3, () => {
  const N = ri(15, 120); let digits = 0; for (let i = 1; i <= N; i++) digits += String(i).length;
  return add('Подсчёт цифр', `Сколько цифр нужно, чтобы выписать подряд все натуральные числа от 1 до ${N}?`, digits, [N, digits - 9, digits + 9], `Однозначных 9 (9 цифр)${N > 9 ? `, дальше числа от 10 до ${Math.min(N, 99)}: по 2 цифры${N > 99 ? ', от 100 по 3 цифры' : ''}. Всего ${digits}.` : '.'}`);
});
target('E3', 3, () => {
  const N = pick([30, 50, 100]), d = ri(1, 9); let c = 0; for (let i = 1; i <= N; i++) if (String(i).includes(String(d))) c++;
  return add('Подсчёт чисел', `Сколько чисел от 1 до ${N} содержат в записи цифру ${d}?`, c, [c + 1, c - 1, count(N, d)], `Перебираем числа и отбираем те, где встречается цифра ${d}. Таких ${c}.`);
});

/* F. Числовая логика */
target('F1', 2, () => {
  const a = ri(10, 40), b = ri(3, 9); if (a <= b) return false; const S = a + b, D = a - b;
  return add('Числовая логика', `Сумма двух чисел ${S}, их разность ${D}. Найдите их произведение.`, a * b, [a, S * D, (S + D)], `Большее (${S} + ${D}) : 2 = ${a}, меньшее ${b}, произведение ${a * b}.`);
});
target('F2', 3, () => {
  const N = ri(40, 200), k = ri(3, 9);
  return add('Числовая логика', `Сколько натуральных чисел от 1 до ${N} делятся на ${k}?`, Math.floor(N / k), [Math.floor(N / k) + 1, Math.ceil(N / k) + 1, N - k], `${N} : ${k} = ${(N / k).toFixed(2).replace(/\.?0+$/, '')}, целая часть ${Math.floor(N / k)}.`);
});
target('F3', 2, () => {
  const s = ri(5, 17); let n = 0; for (let i = 10; i < 100; i++) if (Math.floor(i / 10) + (i % 10) === s) { n = i; break; }
  return add('Числовая логика', `Найдите наименьшее двузначное число, сумма цифр которого равна ${s}.`, n, [n + 9, +String(n).split('').reverse().join(''), n - 9], `Цифра десятков должна быть как можно меньше: берём ${Math.floor(n / 10)} и ${n % 10}, получаем ${n}.`);
});
target('F4', 3, () => {
  const s = ri(5, 17); let n = 0; for (let i = 99; i >= 10; i--) if (Math.floor(i / 10) + (i % 10) === s) { n = i; break; }
  let cnt = 0; for (let i = 10; i < 100; i++) if (Math.floor(i / 10) + (i % 10) === s) cnt++;
  return add('Числовая логика', `Сколько существует двузначных чисел, у которых сумма цифр равна ${s}?`, cnt, [cnt + 1, cnt - 1, s], `Перебираем цифру десятков от 1 до 9: вторая цифра находится однозначно (она должна быть от 0 до 9). Подходящих чисел ${cnt}.`);
});

if (out.length !== 100) throw new Error(`Всего ${out.length}, нужно 100`);
const final = out.map((q, i) => ({ id: `t1-${String(i + 1).padStart(3, '0')}`, ...q }));
fs.mkdirSync(new URL('../server/book-bank/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../server/book-bank/topic-01.json', import.meta.url), JSON.stringify({ topic: 1, title: 'Логические задания с числовыми значениями', questions: final }, null, 1));
const kinds = {}; final.forEach((q) => { kinds[q.kind] = (kinds[q.kind] || 0) + 1; }); console.log(kinds);
