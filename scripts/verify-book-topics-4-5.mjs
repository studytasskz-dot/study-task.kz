// Независимая проверка банков тем 4 и 5: пересчёт ответов по тексту и по значениям в SVG.
import fs from 'node:fs';
const load = (n) => JSON.parse(fs.readFileSync(new URL(`../server/book-bank/topic-0${n}.json`, import.meta.url), 'utf8'));
const num = (s) => Number(String(s).replace('−', '-').replace(',', '.'));
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
const nums = (svg) => texts(svg).filter((t) => /^\d{1,3}$/.test(t)).map(Number);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const med = (a) => { const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
let bad = [], ok = 0, skipped = 0;
const check = (q, exp) => { const got = typeof exp === 'number' ? num(q.answer) : q.answer; if (typeof exp === 'number' ? Math.abs(got - exp) < 1e-9 : got === exp) ok++; else bad.push([q.id, q.answer, exp]); };
for (const n of [4, 5]) for (const q of load(n).questions) {
  const t = q.text, f = q.figure || '';
  if (new Set([q.answer, ...q.wrong]).size !== 5) bad.push([q.id, 'дубли в вариантах']);
  if (/[a-zA-Z]\.\d|\d\.\d/.test(q.answer + q.wrong.join(''))) bad.push([q.id, 'точка вместо запятой']);
  if (/раз\(а\)|\bундефайн|NaN|undefined/.test(JSON.stringify(q))) bad.push([q.id, 'мусор в тексте']);
  let m;
  if (q.id[1] === '4') {
    if (f && /Размер/.test(f)) { const v = nums(f); const sizes = v.slice(0, 5), cnt = v.slice(5); check(q, sizes[cnt.indexOf(Math.max(...cnt))]); }
    else if (f && /приседан|Ученик/.test(f)) { const v = texts(f).filter((x) => /^\d+$/.test(x)).map(Number); check(q, mean(v)); }
    else if (f && /очков/.test(f)) check(q, med(nums(f)));
    else if (f && /Страниц|посетител|Посетител/.test(f)) check(q, mean(nums(f)));
    else if (f && /Макулатура/.test(f)) { const v = nums(f); check(q, Math.max(...v) - Math.min(...v)); }
    else if ((m = t.match(/^Найдите среднее арифметическое чисел ([\d,; ]+)\.$/))) check(q, mean(m[1].includes(';') ? m[1].split('; ').map(num) : m[1].split(', ').map(Number)));
    else if ((m = t.match(/^Найдите медиану ряда: ([\d, ]+)\.$/))) check(q, med(m[1].split(', ').map(Number)));
    else if ((m = t.match(/^Найдите медиану шести чисел: ([\d, ]+)\.$/))) check(q, med(m[1].split(', ').map(Number)));
    else if ((m = t.match(/^Найдите размах ряда: ([\d, ]+)\.$/))) { const v = m[1].split(', ').map(Number); check(q, Math.max(...v) - Math.min(...v)); }
    else if ((m = t.match(/^Найдите моду ряда: ([\d, ]+)\.$/))) { const v = m[1].split(', ').map(Number); const c = {}; v.forEach((x) => (c[x] = (c[x] || 0) + 1)); check(q, Number(Object.keys(c).sort((a, b) => c[b] - c[a])[0])); }
    else if ((m = t.match(/размеров: ([\d, ]+)\. Какой/))) { const v = m[1].split(', ').map(Number); const c = {}; v.forEach((x) => (c[x] = (c[x] || 0) + 1)); check(q, Number(Object.keys(c).sort((a, b) => c[b] - c[a])[0])); }
    else if ((m = t.match(/Рост пяти баскетболистов в сантиметрах: ([\d, ]+)\./))) check(q, med(m[1].split(', ').map(Number)));
    else if ((m = t.match(/дистанцию за ([\d, ]+) секунд/))) check(q, med(m[1].split(', ').map(Number)));
    else if ((m = t.match(/четыре дня подряд была ([\d°, ]+)\./i))) check(q, mean(m[1].replace(/°/g, '').split(', ').map(Number)));
    else if ((m = t.match(/Шесть учеников решили столько задач: ([\d, ]+)\./))) check(q, mean(m[1].split(', ').map(Number)));
    else if ((m = t.match(/Результаты трёх прыжков в длину \(дм\): ([\d, ]+)\./))) { const v = m[1].split(', ').map(Number); check(q, Math.max(...v) - Math.min(...v)); }
    else if ((m = t.match(/^Среднее арифметическое пяти чисел равно (\d+)\. Четыре из них: ([\d, ]+)\./))) check(q, Number(m[1]) * 5 - m[2].split(', ').map(Number).reduce((a, b) => a + b));
    else if ((m = t.match(/^Среднее арифметическое двух чисел равно (\d+)\. Одно из них (\d+)\./))) check(q, 2 * m[1] - m[2]);
    else if ((m = t.match(/^Среднее арифметическое (\d) чисел равно (\d+)\. Чему равна сумма/))) check(q, m[1] * m[2]);
    else if ((m = t.match(/всех натуральных чисел от 1 до (\d+)/))) check(q, (1 + Number(m[1])) / 2);
    else if ((m = t.match(/Среднее арифметическое четырёх чисел равно (\d+)\. К ним добавили число (\d+)\./))) check(q, (m[1] * 4 + Number(m[2])) / 5);
    else if ((m = t.match(/Среднее арифметическое шести чисел равно (\d+)\. Одно из чисел, равное (\d+), вычеркнули/))) check(q, (m[1] * 6 - m[2]) / 5);
    else if ((m = t.match(/Средний возраст пяти игроков команды (\d+) лет\. Из команды ушёл игрок, которому (\d+)/))) check(q, (m[1] * 5 - m[2]) / 4);
    else if ((m = t.match(/(\d+) девочек, их средний рост (\d+) см, и (\d+) мальчиков, их средний рост (\d+)/))) check(q, (m[1] * m[2] + m[3] * m[4]) / (+m[1] + +m[3]));
    else if ((m = t.match(/(\d) спортсмена со средним весом (\d+) кг, в другой (\d) спортсмена со средним весом (\d+)/))) check(q, (m[1] * m[2] + m[3] * m[4]) / (+m[1] + +m[3]));
    else if ((m = t.match(/оценки ([\d, ]+)\. Какую оценку/))) check(q, 20 - m[1].split(', ').map(Number).reduce((a, b) => a + b));
    else if ((m = t.match(/«5» — (\d+) шт\., «4» — (\d+) шт\., «3» — (\d+) шт/))) check(q, (5 * m[1] + 4 * m[2] + 3 * m[3]) / (+m[1] + +m[2] + +m[3]));
    else if ((m = t.match(/из A в B со скоростью (\d+) км\/ч, а обратно .* (\d+) км\/ч/))) check(q, 2 / (1 / m[1] + 1 / m[2]));
    else if ((m = t.match(/ехал (\d+) км со скоростью (\d+) км\/ч, а потом ещё \d+ км со скоростью (\d+)/))) check(q, 2 * m[1] / (m[1] / m[2] + m[1] / m[3]));
    else if ((m = t.match(/Температура|Ночью температура опускалась до (−?\d+)°C, днём поднималась до (\d+)°C/))) { if (m[1]) check(q, Number(m[2]) - num(m[1])); }
    else if ((m = t.match(/Пять чисел идут с одинаковым шагом/))) check(q, 0);
    else if ((m = t.match(/Баллы пяти участников олимпиады: ([\d, ]+)\./))) { const v = m[1].split(', ').map(Number); check(q, med(v) - (Math.max(...v) - Math.min(...v))); }
    else if ((m = t.match(/Четыре дня подряд на заводе делали по (\d+) станков в день, а в пятый день сделали (\d+)/))) check(q, (4 * m[1] + +m[2]) / 5);
    else if ((m = t.match(/мода равна 4, а среднее арифметическое равно ([\d,]+)\. Найдите x/))) check(q, num(m[1]) * 5 - 16);
    else { skipped++; console.log('НЕ РАЗОБРАНО', q.id, t.slice(0, 90)); }
  } else {
    if (f && /Размеров|Класс/.test(f) && /четырёх классах/.test(t)) { const v = texts(f).filter((x) => /^\d+$/.test(x)).map(Number); check(q, v.reduce((a, b) => a + b)); }
    else if (f && /Товар/.test(f)) { const tx = texts(f); const i = tx.indexOf('Хлеб'); const r = [0, 1, 2].map((k) => Number(tx[i + 3 * k + 1]) * Number(tx[i + 3 * k + 2])); check(q, r.reduce((a, b) => a + b)); }
    else if (f && /Число школьников/.test(f)) { const v = nums(f); check(q, v[1] + v[2]); }
    else if (f && /Солнечных/.test(f)) { const tx = texts(f); const lab = tx.filter((x) => /^[А-Яа-я]+$/.test(x) && x !== 'Солнечных' && x !== 'дней'); const v = tx.filter((x) => /^\d+$/.test(x)).map(Number); check(q, lab[v.indexOf(Math.max(...v))]); }
    else if (f && /Жителей/.test(f)) { const v = nums(f); check(q, Math.abs(v[4] - v[3])); }
    else if (f && /Футбол/.test(f)) { const v = nums(f); check(q, v[0] + v[1] + v[2] + v[3]); }
    else if (f && /Плавание/.test(f)) { const v = nums(f); check(q, v[0] + v[1]); }
    else if ((m = t.match(/(\d+) человек\. (\d+) из них читают фантастику, (\d+) читают детективы, а (\d+) читают/))) check(q, m[1] - (+m[2] + +m[3] - m[4]));
    else if ((m = t.match(/Все (\d+) человек в классе .* (\d+) в робототехнику, (\d+) в рисование/))) check(q, +m[2] + +m[3] - m[1]);
    else if ((m = t.match(/(\d+) человек, и каждый изучает .* Английский изучают (\d+) человек, немецкий (\d+)\./))) check(q, m[2] - (+m[2] + +m[3] - m[1]));
    else if ((m = t.match(/(\d+) вида супа, (\d+) вида второго блюда и (\d+) вида напитка/))) check(q, m[1] * m[2] * m[3]);
    else if ((m = t.match(/(\d+) вида пиццы и (\d+) вида сока/))) check(q, m[1] * m[2] * 2);
    else if ((m = t.match(/Футболок у неё (\d+), юбок (\d+)/))) check(q, m[1] * m[2]);
    else if ((m = t.match(/ведут (\d+) дороги, из B в C ведут (\d+) дороги, а из C в D (\d+)/))) check(q, m[1] * m[2] * m[3]);
    else if ((m = t.match(/^(\d) друзей встали в очередь/))) check(q, [1, 1, 2, 6, 24, 120][m[1]]);
    else if ((m = t.match(/слова «(\S+)»/))) { const w = m[1]; const f_ = (k) => (k <= 1 ? 1 : k * f_(k - 1)); const c = {}; [...w].forEach((x) => (c[x] = (c[x] || 0) + 1)); check(q, Object.values(c).reduce((a, b) => a / f_(b), f_(w.length))); }
    else if ((m = t.match(/из набора ([\d, ]+)\?/))) { const d = m[1].split(', ').length; check(q, d * (d - 1)); }
    else if ((m = t.match(/Из (\d) кандидатов/))) check(q, m[1] * (m[1] - 1) * (m[1] - 2));
    else if ((m = t.match(/из цифр ([\d, ]+), если цифры могут повторяться/))) check(q, m[1].split(', ').length ** 3);
    else if ((m = t.match(/^(\d) друзей встретились/))) check(q, m[1] * (m[1] - 1) / 2);
    else if ((m = t.match(/^Из (\d) учеников нужно выбрать троих/))) check(q, m[1] * (m[1] - 1) * (m[1] - 2) / 6);
    else if ((m = t.match(/выпуклого (\d)-угольника/))) check(q, m[1] * (m[1] - 1) / 2);
    else if ((m = t.match(/^(\d) друзей \(.*обмениваются открытками/))) check(q, m[1] * (m[1] - 1));
    else if ((m = t.match(/Для каждой из (\d) лампочек/))) check(q, 2 ** m[1]);
    else if ((m = t.match(/Монету бросают (\d) раза.* ровно (\d) раза/))) { const C = (n, k) => (k === 0 ? 1 : (n * C(n - 1, k - 1)) / k); const g = (a, b) => (b ? g(b, a % b) : a); const c = C(+m[1], +m[2]), d = 2 ** m[1]; check(q, `${c / g(c, d)}/${d / g(c, d)}`); }
    else if ((m = t.match(/кубик бросили (\d+) раз/))) check(q, m[1] / 6);
    else if ((m = t.match(/детали бракованная, равна ([\d,]+)\. .* среди (\d+) деталей/))) check(q, num(m[1]) * m[2]);
    else if ((m = t.match(/сегодня пойдёт дождь, равна ([\d,]+)/))) check(q, 1 - num(m[1]));
    else if ((m = t.match(/Из (\d+) проверенных лампочек (\d+)/))) check(q, m[2] / m[1]);
    else if ((m = t.match(/первый лифт исправен, равна ([\d,]+), а второй ([\d,]+)/))) check(q, 1 - (1 - num(m[1])) * (1 - num(m[2])));
    else if ((m = t.match(/Первый стрелок попадает в цель с вероятностью ([\d,]+), второй с вероятностью ([\d,]+)/))) check(q, num(m[1]) * num(m[2]));
    else { skipped++; console.log('НЕ РАЗОБРАНО', q.id, t.slice(0, 90)); }
  }
}
console.log('проверено', ok, 'ошибок', bad.length, 'не разобрано (проверяются отдельно)', skipped);
if (bad.length) console.log(JSON.stringify(bad));
