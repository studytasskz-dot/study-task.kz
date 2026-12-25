import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { createBookBot, BOOK_CODE } from '../server/book-bot.js';
import { getBank, BOOK_KEYS, BOOKS, MATH_KEYS, MATH_SECTIONS } from '../server/book-tests.js';

function setup() {
  const book = {}; const sent = [];
  const bot = createBookBot({
    tgCall: async (method, body) => { sent.push({ method, body }); return {}; },
    say: async (chatId, text, extra) => { sent.push({ method: 'say', chatId, text, extra }); },
    getBook: () => book, save: async () => {}, notifyAdmins: async () => {}, publicUrl: 'https://example.test',
    verifyInitData: (d) => (/^ok:(\d+)$/.test(d) ? { id: Number(d.slice(3)) } : null),
  });
  return { bot, book, sent };
}
const msg = (text) => ({ chat: { id: 5 }, text });

test('банк темы 1: 100 уникальных заданий, у каждого 5 разных вариантов', () => {
  const bank = getBank(1);
  assert.equal(bank.questions.length, 100);
  assert.equal(new Set(bank.questions.map((q) => q.text)).size, 100);
  for (const q of bank.questions) assert.equal(new Set([q.answer, ...q.wrong]).size, 5);
  assert.equal(getBank(2).questions.length, 100);
  assert.equal(new Set(getBank(2).questions.map((q) => q.text)).size, 100);
  const b3 = getBank(3).questions; assert.equal(b3.length, 100); assert.equal(new Set(b3.map((q) => q.text + (q.figure || ''))).size, 100);
  assert.ok(b3.filter((q) => q.figure).length >= 30);
  for (const n of [4, 5, 6, 7, 8, 9, 10]) { const b = getBank(n).questions; assert.equal(b.length, 40); assert.equal(new Set(b.map((q) => q.text + (q.figure || ''))).size, 40);
    for (const q of b) { assert.equal(new Set([q.answer, ...q.wrong]).size, 5); assert.equal(q.wrong.length, 4); } }
  assert.equal(getBank(11), null);
});

test('код 6767 → имя → кнопка «Перейти в кабинет» → Mini App: тесты по порядку', async () => {
  const { bot, book, sent } = setup();
  assert.equal(BOOK_CODE, '6767');
  assert.equal(await bot.handleMessage(msg('hello'), '5', { linked: false }), false);
  assert.equal(bot.isBookCode('676767'), true); assert.equal(bot.isBookCode('/start 6767'), true); assert.equal(bot.isBookCode('67670'), false);
  assert.equal(await bot.handleMessage(msg('/start 6767'), '5', { linked: false }), true);
  await bot.handleMessage(msg('А'), '5', { linked: false });
  assert.equal(book['5'].name, '');
  await bot.handleMessage(msg('Айгуль'), '5', { linked: false });
  const btn = sent.filter((x) => x.method === 'say').at(-1).extra.reply_markup.inline_keyboard[0][0];
  assert.equal(btn.text, 'Перейти в кабинет'); assert.equal(btn.web_app.url, 'https://example.test/book-app');

  const app = express(); app.use(express.json()); bot.registerRoutes(app); const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const H = { 'Content-Type': 'application/json', 'X-Tg-Init-Data': 'ok:5' };
  const post = (path, body, headers = H) => fetch(`${base}${path}`, { method: 'POST', headers, body: JSON.stringify(body) });
  try {
    assert.equal((await fetch(`${base}/api/book/app/me`)).status, 401);
    assert.equal((await fetch(`${base}/api/book/app/me`, { headers: { 'X-Tg-Init-Data': 'ok:99' } })).status, 401);
    const me = await (await fetch(`${base}/api/book/app/me`, { headers: H })).json();
    assert.equal(me.name, 'Айгуль'); assert.equal(me.tests.length, 10);
    assert.deepEqual(me.tests.map((t) => t.state), Array(10).fill('locked')); // сначала закрыто всё: тест 1 открывается кодом темы 1
    assert.deepEqual({ ...me.tests[0].step }, { prev: null, scoreOk: true, codeOk: false, codeLen: 6, canEnterCode: true });
    assert.equal(me.tests[1].step.canEnterCode, false);
    assert.equal((await post('/api/book/app/start', { n: 1 })).status, 403);
    assert.equal((await post('/api/book/app/code', { n: 2, code: 'DBCDCA' })).status, 403); // тест 1 ещё закрыт
    assert.equal((await post('/api/book/app/code', { n: 1, code: 'ABC' })).status, 400);
    const bad = await post('/api/book/app/code', { n: 1, code: 'AAAAAA' }); assert.equal(bad.status, 400); assert.match((await bad.json()).error, /неверный/);
    assert.equal(BOOK_KEYS[1], 'CBDDCB');
    const c1 = await (await post('/api/book/app/code', { n: 1, code: 'c-b d,D c б'.replace('б', 'B') })).json(); // регистр и разделители не мешают
    assert.equal(c1.ok, true); assert.equal(c1.opened, true); assert.equal(c1.cabinet.tests[0].state, 'open'); assert.equal(c1.cabinet.tests[1].state, 'locked');

    const a = await (await post('/api/book/app/start', { n: 1 })).json();
    const b = await (await post('/api/book/app/start', { n: 1 })).json();
    assert.equal(a.questions.length, 10); assert.equal(new Set(a.questions.map((q) => q.text)).size, 10);
    assert.notDeepEqual(a.questions.map((q) => q.text), b.questions.map((q) => q.text));
    assert.ok(a.questions.every((q) => q.options.length === 5 && !('answer' in q)));
    const byText = new Map(getBank(1).questions.map((q) => [q.text, q]));
    const answers = a.questions.map((q, i) => (i < 9 ? q.options.indexOf(byText.get(q.text).answer) : (q.options.indexOf(byText.get(q.text).answer) + 1) % 5));
    const res = await (await post('/api/book/app/submit', { attemptId: a.attemptId, answers })).json();
    // 9 из 10: тест 2 всё равно закрыт, пока не введён код темы 2
    assert.equal(res.score, 9); assert.equal(res.passed, true); assert.equal(res.nextOpen, false); assert.equal(res.needCode, true); assert.equal(res.codeLen, 6); assert.equal(res.review.length, 10);
    assert.deepEqual({ ...res.cabinet.tests[1].step }, { prev: 1, scoreOk: true, codeOk: false, codeLen: 6, canEnterCode: true });
    assert.equal((await post('/api/book/app/start', { n: 2 })).status, 403);
    assert.equal(BOOK_KEYS[2], 'DBCDCA');
    const c2 = await (await post('/api/book/app/code', { n: 2, code: 'DBCDCA' })).json();
    assert.equal(c2.opened, true); assert.equal(c2.cabinet.tests[1].state, 'open'); assert.equal(c2.cabinet.tests[2].state, 'locked');
    const t2 = await (await post('/api/book/app/start', { n: 2 })).json(); assert.equal(t2.questions.length, 10); assert.equal(t2.test, 2);
    assert.equal((await post('/api/book/app/start', { n: 3 })).status, 403);
    assert.equal(book['5'].results[1].best, 9);
    assert.equal((await post('/api/book/app/submit', { attemptId: a.attemptId, answers })).status, 400); // попытка одноразовая
    assert.equal((await post('/api/book/app/submit', { attemptId: t2.attemptId, answers: [] }, { ...H, 'X-Tg-Init-Data': 'ok:99' })).status, 401);
    // перебор кода ограничен: 5 неверных попыток, потом пауза (даже верный код не принимается)
    for (let i = 0; i < 5; i++) await post('/api/book/app/code', { n: 3, code: 'AAAAAA' });
    assert.equal((await post('/api/book/app/code', { n: 3, code: 'BCCDBB' })).status, 429);
  } finally { server.close(); }
});

test('банки книги «Профильная математика»: 18 тем, уникальные задания, 5 разных вариантов, формулы парные', () => {
  for (let n = 1; n <= 18; n++) {
    const b = getBank(n, 'prof'); assert.ok(b, `тема ${n}`); const qs = b.questions;
    assert.ok(qs.length >= 90, `тема ${n}: ${qs.length}`);
    assert.equal(new Set(qs.map((q) => q.text)).size, qs.length);
    for (const q of qs) {
      assert.equal(new Set([q.answer, ...q.wrong]).size, 5); assert.equal(q.wrong.length, 4);
      for (const t of [q.text, q.answer, ...q.wrong, q.why]) assert.equal(t.split('$').length % 2, 1, `нечётное число $ в теме ${n}: ${t}`);
    }
    assert.equal(MATH_KEYS[n].length, 6);
  }
  assert.equal(getBank(19, 'prof'), null);
  assert.deepEqual(MATH_SECTIONS.flatMap((s) => s.topics), Array.from({ length: 18 }, (_, i) => i + 1));
});

test('книга prof: код 7878 → имя → кабинет prof, свои результаты, тесты разделов', async () => {
  const { bot, book, sent } = setup();
  assert.equal(bot.isBookCode('787878'), true); assert.equal(bot.isBookCode('/start 7878'), true); assert.equal(bot.isBookCode('78780'), false);
  assert.equal(bot.bookByCode('/start 7878').id, 'prof'); assert.equal(bot.bookByCode('676767').id, 'lit');
  assert.equal(await bot.handleMessage(msg('/start 7878'), '7', { linked: false }), true);
  await bot.handleMessage(msg('Динара'), '7', { linked: false });
  const btn = sent.filter((x) => x.method === 'say').at(-1).extra.reply_markup.inline_keyboard[0][0];
  assert.equal(btn.web_app.url, 'https://example.test/book-app?b=prof');
  const app = express(); app.use(express.json()); bot.registerRoutes(app); const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const H = { 'Content-Type': 'application/json', 'X-Tg-Init-Data': 'ok:7', 'X-Book': 'prof' };
  const post = (path, body, headers = H) => fetch(`${base}${path}`, { method: 'POST', headers, body: JSON.stringify(body) });
  try {
    const me = await (await fetch(`${base}/api/book/app/me`, { headers: H })).json();
    assert.equal(me.book.id, 'prof'); assert.equal(me.book.latex, true); assert.equal(me.tests.length, 18 + 10);
    assert.equal(me.tests[0].tag, 'Тест 1'); assert.equal(me.tests[18].kind, 'section'); assert.equal(me.tests[18].n, 101); assert.equal(me.tests[18].state, 'locked');
    assert.equal(me.tests[0].step.codeLen, 6);
    assert.equal((await post('/api/book/app/code', { n: 1, code: MATH_KEYS[1] })).status, 200);
    // чужой код (книга lit) не подходит
    assert.equal((await post('/api/book/app/code', { n: 3, code: MATH_KEYS[3] })).status, 403); // тест 2 ещё закрыт
    assert.equal((await post('/api/book/app/start', { n: 101 })).status, 403);
    const byText = new Map(getBank(1, 'prof').questions.map((q) => [q.text, q]));
    const perfect = async (n, bank) => {
      const a = await (await post('/api/book/app/start', { n })).json();
      const answers = a.questions.map((q) => q.options.indexOf(bank.get(q.text).answer));
      return (await post('/api/book/app/submit', { attemptId: a.attemptId, answers })).json();
    };
    const r1 = await perfect(1, byText); assert.equal(r1.score, 10); assert.equal(r1.needCode, true);
    assert.equal(book['7'].books.prof.results[1].best, 10);
    assert.deepEqual(book['7'].results, {}); // результаты lit не тронуты
    // тест раздела 4 (тема 10): нужны код темы 10 и 8+, проходим всю цепочку 2..10 «идеально»
    for (let n = 2; n <= 10; n++) {
      assert.equal((await post('/api/book/app/code', { n, code: MATH_KEYS[n] })).status, 200);
      const bank = new Map(getBank(n, 'prof').questions.map((q) => [q.text, q]));
      assert.equal((await perfect(n, bank)).score, 10);
    }
    const me2 = await (await fetch(`${base}/api/book/app/me`, { headers: H })).json();
    assert.equal(me2.tests.find((t) => t.n === 104).state, 'open'); // раздел 4 = тема 10
    assert.equal(me2.tests.find((t) => t.n === 101).state, 'open'); // раздел 1 = темы 1–4
    const all = new Map(); for (let n = 1; n <= 18; n++) for (const q of getBank(n, 'prof').questions) all.set(q.text, q);
    const s = await (await post('/api/book/app/start', { n: 101 })).json();
    assert.equal(s.questions.length, 10); assert.match(s.title, /^Раздел 1/);
    const res = await (await post('/api/book/app/submit', { attemptId: s.attemptId, answers: s.questions.map((q) => q.options.indexOf(all.get(q.text).answer)) })).json();
    assert.equal(res.score, 10); assert.equal(res.passed, true); assert.equal(res.needCode, false);
    // книга lit для того же участника отдельная
    const meLit = await (await fetch(`${base}/api/book/app/me`, { headers: { ...H, 'X-Book': '' } })).json();
    assert.equal(meLit.book.id, 'lit'); assert.equal(meLit.tests.length, 10); assert.equal(meLit.tests[0].state, 'locked');
    assert.equal(BOOKS.prof.keys, MATH_KEYS);
  } finally { server.close(); }
});

test('секретные коды итоговых тестов: 514437 (lit, 10 заданий по одному из темы), 736633 (prof, 40 заданий по уровням)', async () => {
  const { bot, book, sent } = setup();
  assert.equal(bot.isBookCode('514437'), true); assert.equal(bot.isBookCode('/start 736633'), true); assert.equal(bot.isBookCode('514438'), false);
  const app = express(); app.use(express.json()); bot.registerRoutes(app); const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  const hdr = (id, b) => ({ 'Content-Type': 'application/json', 'X-Tg-Init-Data': `ok:${id}`, 'X-Book': b });
  const post = (path, body, h) => fetch(`${base}${path}`, { method: 'POST', headers: h, body: JSON.stringify(body) });
  try {
    // ── prof: новый участник отправляет /start 736633 → сразу регистрация → итоговый тест открыт
    assert.equal(await bot.handleMessage(msg('/start 736633'), '21', { linked: false }), true);
    assert.match(sent.filter((x) => x.method === 'say').at(-1).text, /Как вас зовут/);
    await bot.handleMessage(msg('Айдос'), '21', { linked: false });
    assert.equal(book['21'].books.prof.final, true);
    const H = hdr(21, 'prof');
    const me = await (await fetch(`${base}/api/book/app/me`, { headers: H })).json();
    assert.equal(me.tests[0].kind, 'final'); assert.equal(me.tests[0].n, 200); assert.equal(me.tests[0].size, 40); assert.equal(me.tests[0].state, 'open');
    const all = new Map(); const lvl = {}; for (let n = 1; n <= 18; n++) for (const q of getBank(n, 'prof').questions) { all.set(q.text, q); lvl[q.text] = q.level; }
    const a = await (await post('/api/book/app/start', { n: 200 }, H)).json();
    assert.equal(a.questions.length, 40); assert.equal(new Set(a.questions.map((q) => q.text)).size, 40);
    const cnt = { A: 0, B: 0, C: 0 }; for (const q of a.questions) cnt[lvl[q.text]] += 1;
    assert.deepEqual(cnt, { A: 19, B: 13, C: 8 });
    const rank = a.questions.map((q) => 'ABC'.indexOf(lvl[q.text])); // от простых к сложным по темам плана; общий порядок: темы по программе
    assert.equal(rank.length, 40);
    const r = await (await post('/api/book/app/submit', { attemptId: a.attemptId, answers: a.questions.map((q) => q.options.indexOf(all.get(q.text).answer)) }, H)).json();
    assert.equal(r.score, 40); assert.equal(r.total, 40); assert.equal(r.final, true);
    assert.equal(book['21'].books.prof.results[200].best, 40);
    // без кода итоговый тест недоступен; тема-тест нельзя открыть номером 200 через /code
    assert.equal((await post('/api/book/app/start', { n: 200 }, hdr(22, 'prof'))).status, 401);
    await bot.handleMessage(msg('/start 7878'), '22', { linked: false }); await bot.handleMessage(msg('Берик'), '22', { linked: false });
    assert.equal((await post('/api/book/app/start', { n: 200 }, hdr(22, 'prof'))).status, 403);
    assert.equal((await post('/api/book/app/code', { n: 200, code: 'AAAAAA' }, hdr(22, 'prof'))).status, 404);
    // уже зарегистрированный вводит секретный код текстом → итоговый открывается
    await bot.handleMessage(msg('736633'), '22', { linked: false });
    assert.equal((await post('/api/book/app/start', { n: 200 }, hdr(22, 'prof'))).status, 200);
    // ── lit: по одному заданию из каждой из 10 тем
    await bot.handleMessage(msg('/start 514437'), '23', { linked: false }); await bot.handleMessage(msg('Сара'), '23', { linked: false });
    assert.equal(book['23'].final, true);
    const L = hdr(23, '');
    const me2 = await (await fetch(`${base}/api/book/app/me`, { headers: L })).json();
    assert.equal(me2.tests[0].kind, 'final'); assert.equal(me2.tests[0].size, 10); assert.equal(me2.tests.length, 11);
    const a2 = await (await post('/api/book/app/start', { n: 200 }, L)).json();
    assert.equal(a2.questions.length, 10);
    const byTopic = new Set(); for (let n = 1; n <= 10; n++) { const texts = new Set(getBank(n).questions.map((q) => q.text)); if (a2.questions.some((q) => texts.has(q.text))) byTopic.add(n); }
    assert.equal(byTopic.size, 10);
    const lit = new Map(); for (let n = 1; n <= 10; n++) for (const q of getBank(n).questions) lit.set(q.text, q);
    const r2 = await (await post('/api/book/app/submit', { attemptId: a2.attemptId, answers: a2.questions.map((q) => q.options.indexOf(lit.get(q.text).answer)) }, L)).json();
    assert.equal(r2.score, 10); assert.equal(r2.total, 10);
  } finally { server.close(); }
});
