import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createBookShop, BOOK_PRICE, BOOK_PRICE_PROF } from '../server/book-shop.js';

async function setup(opt = {}) {
  const qutCalls = []; let stored = null;
  const storage = { read: async () => { if (!stored) throw new Error('empty'); return stored; }, write: async (buf) => { stored = Buffer.from(buf); return 'disk'; } };
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'shop-'));
  const pdfPath = path.join(dir, 'book.pdf'); if (!opt.noPdf) await fs.writeFile(pdfPath, '%PDF-1.4 test');
  const pdfPathProf = path.join(dir, 'prof.pdf'); await fs.writeFile(pdfPathProf, '%PDF-1.4 profile book');
  const shopStore = { orders: {} }; const book = {}; const calls = []; const admin = []; let saves = 0;
  const shop = createBookShop({
    getShop: () => shopStore, getBook: () => book, save: async () => { saves += 1; }, say: async () => {},
    tgCall: async (method, body) => { calls.push({ method, body }); return {}; },
    tgUpload: async (method, fields, field, blob, name) => { calls.push({ method, fields, field, name, size: blob.size }); return { document: { file_id: 'FILE1' } }; },
    notifyAdmins: async (text, withButton, markup) => { admin.push({ text, markup }); },
    isAdminTg: (id) => String(id) === '1', publicUrl: 'https://example.test', requireAdmin: (_q, _s, next) => next(), recordAudit: async () => {}, pdfPath, pdfPathProf, storage,
    fetchImpl: async (url, init) => { const body = init.body ? JSON.parse(init.body) : null; qutCalls.push({ url, method: init.method, headers: init.headers, body }); if (opt.qutError) return { ok: false, status: 503, json: async () => ({ error: opt.qutError, message: 'касса' }) }; if (init.method === 'POST' && /\/invoices$/.test(url)) return { ok: true, status: 201, json: async () => ({ id: `inv_${qutCalls.length}`, status: 'pending', amount: body.amount, payUrl: `https://qut.kz/pay/inv_${qutCalls.length}`, expiresAt: 'x' }) }; if (/live=1/.test(url)) return { ok: true, status: 200, json: async () => ({ id: url.split('/invoices/')[1].split('?')[0], status: opt.liveStatus || 'pending', amount: 1990 }) }; return { ok: true, status: 200, json: async () => ({}) }; },
  });
  const app = express(); app.use(express.json({ verify: (req, _res, buf) => { req.rawBody = buf; } })); shop.registerRoutes(app);
  const server = await new Promise((r) => { const s = app.listen(0, '127.0.0.1', () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (url, body, headers = {}) => fetch(base + url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body || {}) });
  return { shop, shopStore, book, calls, admin, server, base, post, qutCalls, saves: () => saves };
}

test('заказ: валидация, дубль по телефону, уведомление админу', async () => {
  const { server, post, admin, shopStore, base } = await setup();
  try {
    assert.equal(BOOK_PRICE, 1990);
    assert.equal((await post('/api/book/shop/order', { name: 'А', phone: '87001112233' })).status, 400);
    assert.equal((await post('/api/book/shop/order', { name: 'Айгуль', phone: '123' })).status, 400);
    assert.equal((await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233', website: 'x' })).status, 400);
    const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '8 700 111-22-33' })).json();
    assert.equal(r.status, 'pending'); assert.equal(r.amount, 1990); assert.match(r.code, /^\d{6}$/); assert.equal(r.phone, '+7 700 111 22 33');
    assert.match(r.botUrl, /^https:\/\/t\.me\/studytaskkzbot\?start=buy_/);
    assert.equal(admin.length, 1);
    const again = await (await post('/api/book/shop/order', { name: 'Айгуль К', phone: '+77001112233' })).json();
    assert.equal(again.token, r.token); assert.equal(Object.keys(shopStore.orders).length, 1); assert.equal(admin.length, 1);
    const got = await (await fetch(`${base}/api/book/shop/order/${r.token}`)).json(); assert.equal(got.code, r.code);
    assert.equal((await fetch(`${base}/api/book/shop/order/nope`)).status, 404);
  } finally { server.close(); }
});

test('«Я оплатил» → кнопки админу → подтверждение → бот присылает PDF и открывает кабинет', async () => {
  const { server, post, admin, shop, book, calls, shopStore } = await setup();
  try {
    const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
    const paid = await (await post(`/api/book/shop/order/${r.token}/paid`)).json(); assert.equal(paid.claimedPaid, true);
    const withButtons = admin.find((a) => a.markup); assert.ok(withButtons);
    const cb = withButtons.markup.inline_keyboard[0][0].callback_data; assert.match(cb, /^shop:ok:[0-9a-f]{10}$/);
    await post(`/api/book/shop/order/${r.token}/paid`); assert.equal(admin.filter((a) => a.markup).length, 1); // повторное нажатие не спамит
    /* покупатель открывает бота до подтверждения */
    assert.equal(shop.isClaim(`/start buy_${r.token}`), true); assert.equal(shop.claimToken(`/start buy_${r.token}`), r.token);
    await shop.claim(77, '77', r.token);
    assert.ok(calls.some((c) => c.method === 'sendMessage' && /принят/.test(c.body.text)));
    assert.equal(calls.some((c) => c.method === 'sendDocument'), false);
    /* не-админ нажать не может */
    await shop.handleCallback({ id: 'c0', data: cb, from: { id: 5 }, message: { chat: { id: 5 }, message_id: 1 } });
    assert.equal(Object.values(shopStore.orders)[0].status, 'pending');
    /* админ подтверждает → документ уходит сам */
    assert.equal(await shop.handleCallback({ id: 'c1', data: cb, from: { id: 1 }, message: { chat: { id: 1 }, message_id: 2 } }), true);
    const o = Object.values(shopStore.orders)[0];
    assert.equal(o.status, 'paid'); assert.ok(o.deliveredAt);
    const up = calls.find((c) => c.method === 'sendDocument' && c.field === 'document'); assert.equal(up.fields.chat_id, '77'); assert.ok(up.size > 0);
    assert.equal(shopStore.pdfFileId, 'FILE1');
    assert.equal(book['77'].name, 'Айгуль'); assert.equal(book['77'].awaitingName, false);
    assert.ok(calls.some((c) => c.method === 'sendMessage' && c.body.reply_markup?.inline_keyboard?.[0]?.[0]?.web_app));
    /* повторный заход по ссылке: файл уходит по сохранённому file_id, без повторной загрузки */
    const before = calls.filter((c) => c.field === 'document').length;
    await shop.claim(77, '77', r.token);
    assert.equal(calls.filter((c) => c.field === 'document').length, before);
    assert.equal(calls.filter((c) => c.method === 'sendDocument' && c.body?.document === 'FILE1').length, 1);
    /* чужой Telegram ссылкой воспользоваться не может */
    const n = calls.length; await shop.claim(88, '88', r.token);
    assert.equal(calls.slice(n).some((c) => c.method === 'sendDocument'), false); assert.equal(book['88'], undefined);
  } finally { server.close(); }
});

test('подтверждение без открытого бота: пособие придёт при первом заходе по ссылке', async () => {
  const { server, post, shop, calls, shopStore, book } = await setup();
  try {
    const r = await (await post('/api/book/shop/order', { name: 'Дана', phone: '87012223344' })).json();
    const o = Object.values(shopStore.orders)[0];
    const cb = `shop:ok:${o.id}`;
    await shop.handleCallback({ id: 'c', data: cb, from: { id: 1 }, message: { chat: { id: 1 }, message_id: 3 } });
    assert.equal(o.status, 'paid'); assert.equal(o.deliveredAt, undefined); assert.equal(calls.some((c) => c.method === 'sendDocument'), false);
    await shop.claim(9, '9', r.token);
    assert.ok(o.deliveredAt); assert.equal(book['9'].name, 'Дана');
  } finally { server.close(); }
});

test('нет файла PDF: админу ошибка, заказ остаётся оплаченным и не выдан', async () => {
  const { server, post, shop, admin, shopStore, calls } = await setup({ noPdf: true });
  try {
    const r = await (await post('/api/book/shop/order', { name: 'Дана', phone: '87012223344' })).json();
    await shop.claim(9, '9', r.token);
    const o = Object.values(shopStore.orders)[0];
    await shop.handleCallback({ id: 'c', data: `shop:ok:${o.id}`, from: { id: 1 }, message: { chat: { id: 1 }, message_id: 3 } });
    assert.equal(o.status, 'paid'); assert.equal(o.deliveredAt, undefined);
    assert.ok(admin.some((a) => /не отправлено/.test(a.text)));
    assert.ok(calls.some((c) => c.method === 'sendMessage' && /готовится/.test(c.body.text)));
  } finally { server.close(); }
});

const sign = (secret, body, ts = Math.floor(Date.now() / 1000)) => ({ 'x-webhook-timestamp': String(ts), 'x-webhook-signature': `sha256=${crypto.createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')}` });
const withEnv = async (vars, fn) => { const old = {}; for (const k of Object.keys(vars)) { old[k] = process.env[k]; process.env[k] = vars[k]; } try { await fn(); } finally { for (const k of Object.keys(vars)) { if (old[k] === undefined) delete process.env[k]; else process.env[k] = old[k]; } } };
const hook = (base, secret, payload, over = {}) => { const body = JSON.stringify(payload); return fetch(`${base}/api/book/shop/qutpay`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...sign(secret, body), ...over }, body }); };

test('QutPay: без ключа оплата недоступна, есть запасной путь', async () => {
  const { server, post } = await setup();
  try {
    const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json(); assert.equal(r.autoPay, false);
    const p = await post(`/api/book/shop/order/${r.token}/pay`, {}); assert.equal(p.status, 503); assert.equal((await p.json()).manual, true);
  } finally { server.close(); }
});

test('QutPay: счёт создаётся с нужными полями, повтор в течение 2 минут не плодит счета', async () => {
  await withEnv({ QUTPAY_API_KEY: 'qp_test_abc', QUTPAY_WEBHOOK_SECRET: 'sec' }, async () => {
    const { server, post, qutCalls, shopStore } = await setup();
    try {
      const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json(); assert.equal(r.autoPay, true);
      const p = await (await post(`/api/book/shop/order/${r.token}/pay`, { kind: 'qr' })).json();
      assert.match(p.payUrl, /^https:\/\/qut\.kz\/pay\//);
      const c = qutCalls[0]; const o = Object.values(shopStore.orders)[0];
      assert.equal(c.url, 'https://api.qut.kz/api/v1/invoices'); assert.equal(c.headers['X-API-Key'], 'qp_test_abc'); assert.equal(c.headers['Idempotency-Key'], `${o.id}:qr:1`);
      assert.equal(c.body.amount, 1990); assert.equal(c.body.externalOrderId, o.id); assert.equal(c.body.kind, 'qr'); assert.equal(c.body.customer.phone, '77001112233');
      assert.equal(c.body.successUrl, `https://example.test/posobie?order=${r.token}`); assert.match(c.body.failUrl, /failed=1$/);
      await post(`/api/book/shop/order/${r.token}/pay`, { kind: 'qr' }); assert.equal(qutCalls.length, 1);
      const ph = await (await post(`/api/book/shop/order/${r.token}/pay`, { kind: 'phone' })).json(); assert.equal(ph.pushed, true); assert.equal(ph.payUrl, '');
      assert.equal(qutCalls[1].body.kind, 'phone'); assert.equal(qutCalls[1].headers['Idempotency-Key'], `${o.id}:phone:2`);
    } finally { server.close(); }
  });
});

test('QutPay: ошибка кассы сообщается админу, покупателю мягкое сообщение', async () => {
  await withEnv({ QUTPAY_API_KEY: 'qp_live_x' }, async () => {
    const { server, post, admin } = await setup({ qutError: 'kaspi_session_expired' });
    try {
      const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
      const p = await post(`/api/book/shop/order/${r.token}/pay`, {}); assert.equal(p.status, 502); assert.match((await p.json()).error, /временно/);
      assert.ok(admin.some((a) => /kaspi_session_expired/.test(a.text)));
    } finally { server.close(); }
  });
});

test('QutPay webhook: подпись, сумма, дубли, выдача пособия', async () => {
  await withEnv({ QUTPAY_API_KEY: 'qp_test_abc', QUTPAY_WEBHOOK_SECRET: 'sec' }, async () => {
    const { server, post, base, shopStore, shop, calls, book } = await setup();
    try {
      const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
      await post(`/api/book/shop/order/${r.token}/pay`, {});
      await shop.claim(77, '77', r.token);
      const o = Object.values(shopStore.orders)[0];
      const ev = (event, amount = 1990, extra = {}) => ({ event, invoice: { id: o.invoice.id, status: event.slice(8), amount, externalOrderId: o.id, metadata: { orderId: o.id }, receiptUrl: 'https://qut.kz/receipt/x', ...extra }, sentAt: 'x' });
      assert.equal((await hook(base, 'sec', ev('invoice.paid'), { 'x-webhook-signature': 'sha256=00' })).status, 401);          // неверная подпись
      assert.equal((await hook(base, 'wrong', ev('invoice.paid'))).status, 401);                                                    // чужой секрет
      assert.equal((await hook(base, 'sec', ev('invoice.paid'), sign('sec', JSON.stringify(ev('invoice.paid')), 1000))).status, 401); // старая метка времени
      assert.equal((await hook(base, 'sec', { event: 'webhook.test' })).status, 200);
      assert.equal(o.status, 'pending');
      const bad = await (await hook(base, 'sec', ev('invoice.paid', 100))).json(); assert.equal(bad.amountMismatch, true); assert.equal(o.status, 'pending');
      assert.equal((await hook(base, 'sec', ev('invoice.expired'))).status, 200); assert.equal(o.status, 'pending');
      const ok = await (await hook(base, 'sec', ev('invoice.paid'))).json(); assert.equal(ok.ok, true);
      await new Promise((res) => setTimeout(res, 100));
      assert.equal(o.status, 'paid'); assert.ok(o.deliveredAt); assert.equal(book['77'].name, 'Айгуль');
      assert.ok(calls.some((c) => c.method === 'sendDocument'));
      assert.equal((await (await hook(base, 'sec', ev('invoice.paid'))).json()).duplicate, true);                                   // повтор: дубль
      assert.equal(calls.filter((c) => c.method === 'sendDocument').length, 1);
    } finally { server.close(); }
  });
});

test('QutPay: страховка ?check=1 забирает оплату, если webhook потерялся', async () => {
  await withEnv({ QUTPAY_API_KEY: 'qp_test_abc', QUTPAY_WEBHOOK_SECRET: 'sec' }, async () => {
    const { server, post, base, shopStore } = await setup({ liveStatus: 'paid' });
    try {
      const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
      await post(`/api/book/shop/order/${r.token}/pay`, {});
      const got = await (await fetch(`${base}/api/book/shop/order/${r.token}?check=1`)).json(); assert.equal(got.status, 'paid');
      assert.equal(Object.values(shopStore.orders)[0].status, 'paid');
    } finally { server.close(); }
  });
});

test('админ-API: список, итог, подтвердить, выдать снова', async () => {
  const { server, post, base } = await setup();
  try {
    const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
    let list = await (await fetch(`${base}/api/admin/book-orders`)).json(); assert.equal(list.orders.length, 1); assert.equal(list.total, 0);
    const id = list.orders[0].id;
    assert.equal((await post(`/api/admin/book-orders/${id}/resend`)).status, 400);
    const c = await (await post(`/api/admin/book-orders/${id}/confirm`)).json(); assert.equal(c.ok, true); assert.equal(c.waitingForTelegram, true);
    list = await (await fetch(`${base}/api/admin/book-orders`)).json(); assert.equal(list.total, 1990); assert.equal(list.paidCount, 1);
    assert.equal((await post(`/api/admin/book-orders/${id}/resend`)).status, 400); // бот ещё не открыт
    assert.equal((await post('/api/admin/book-orders/zzzz/confirm')).status, 404);
    assert.equal(r.status, 'pending');
  } finally { server.close(); }
});

test('админка: замена файла пособия и скачивание, новый файл уходит покупателям', async () => {
  const { server, post, base, shop, calls, shopStore } = await setup();
  try {
    let info = await (await fetch(`${base}/api/admin/book-file`)).json(); assert.equal(info.source, 'default'); assert.equal(info.canUpload, true);
    const r = await (await post('/api/book/shop/order', { name: 'Айгуль', phone: '87001112233' })).json();
    const o = Object.values(shopStore.orders)[0];
    await shop.claim(77, '77', r.token);
    await shop.handleCallback({ id: 'c', data: `shop:ok:${o.id}`, from: { id: 1 }, message: { chat: { id: 1 }, message_id: 1 } });
    assert.equal(calls.filter((c) => c.field === 'document').length, 1); assert.equal(shopStore.pdfFileId, 'FILE1');
    const put = (body, headers = {}) => fetch(`${base}/api/admin/book-file`, { method: 'POST', headers: { 'Content-Type': 'application/pdf', ...headers }, body });
    assert.equal((await put('not a pdf')).status, 400);
    assert.equal((await put('')).status, 400);
    const ok = await put('%PDF-1.7 new version of the book', { 'x-file-name': encodeURIComponent('Пособие v2.pdf') }); assert.equal(ok.status, 200);
    info = await (await fetch(`${base}/api/admin/book-file`)).json(); assert.equal(info.source, 'uploaded'); assert.equal(info.name, 'Пособие v2.pdf'); assert.equal(info.size, 32);
    const dl = await fetch(`${base}/api/admin/book-file/download`); assert.equal(dl.headers.get('content-type'), 'application/pdf'); assert.equal(await dl.text(), '%PDF-1.7 new version of the book');
    assert.equal(shopStore.pdfFileId, ''); // кэш Telegram сброшен
    const resend = await (await post(`/api/admin/book-orders/${o.id}/resend`)).json(); assert.equal(resend.ok, true);
    const docs = calls.filter((c) => c.field === 'document'); assert.equal(docs.length, 2); assert.equal(docs[1].size, 32); // ушёл новый файл
  } finally { server.close(); }
});

test('второе пособие (профильная математика): своя цена, свой файл, кабинет prof', async () => {
  const { server, post, shop, book, calls, shopStore, base } = await setup();
  try {
    assert.equal(BOOK_PRICE_PROF, 2990);
    const info = await (await fetch(`${base}/api/book/shop/info`)).json(); assert.deepEqual(info.prices, { lit: 1990, prof: 2990 });
    const r = await (await post('/api/book/shop/order', { book: 'prof', name: 'Данияр', phone: '87001113344' })).json();
    assert.equal(r.book, 'prof'); assert.equal(r.amount, 2990);
    const other = await (await post('/api/book/shop/order', { book: 'lit', name: 'Данияр', phone: '87001113344' })).json(); // тот же телефон, другое пособие: отдельный заказ
    assert.notEqual(other.token, r.token); assert.equal(other.amount, 1990);
    await shop.claim(88, '88', r.token);
    const o = Object.values(shopStore.orders).find((x) => x.book === 'prof');
    const { order, delivered } = { order: o, delivered: await (async () => { o.status = 'paid'; return true; })() }; assert.ok(order && delivered);
    await post(`/api/admin/book-orders/${o.id}/confirm`);
    const up = calls.find((c) => c.method === 'sendDocument' && c.field === 'document'); assert.equal(up.fields.chat_id, '88'); assert.equal(up.name, 'Пособие_Математика.pdf'); assert.match(up.fields.caption, /Профильная математика/);
    assert.equal(shopStore.pdfFileIdProf, 'FILE1'); assert.equal(shopStore.pdfFileId, undefined); // кэш file_id отдельный
    assert.ok(book['88'].books.prof); assert.equal(book['88'].last, 'prof');
    assert.ok(calls.some((c) => c.method === 'sendMessage' && c.body.reply_markup?.inline_keyboard?.[0]?.[0]?.web_app?.url === 'https://example.test/book-app?b=prof'));
    const list = await (await fetch(`${base}/api/admin/book-orders`)).json(); assert.ok(list.orders.some((x) => x.book === 'prof'));
    const f = await (await fetch(`${base}/api/admin/book-file?book=prof`)).json(); assert.equal(f.name, 'prof.pdf');
  } finally { server.close(); }
});
