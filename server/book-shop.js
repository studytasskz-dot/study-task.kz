// Продажа пособия «10 из 10: Математическая грамотность. ЕНТ 2027».
// Заказ на сайте (/posobie) → счёт в QutPay (Kaspi Pay: ссылка или счёт на телефон) → webhook invoice.paid → бот присылает PDF и открывает кабинет с тестами.
// Запасной путь без API: кнопка «Я оплатил» → администратор подтверждает в боте.
// Заказы лежат в общем хранилище бота (store.shop), как и участники пособия.
import crypto from 'node:crypto';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
/* Два пособия: lit — «10 из 10: Математическая грамотность» (по умолчанию, старые заказы без поля book), prof — «Профильная математика». Цены: BOOK_PRICE и BOOK_PRICE_PROF (₸). */
export const BOOK_PRICE = Number(process.env.BOOK_PRICE) || 1990;
export const BOOK_PRICE_PROF = Number(process.env.BOOK_PRICE_PROF) || 2990;
const PDF_PATH = process.env.BOOK_PDF_PATH || path.join(ROOT, 'private', 'StudyTask_posobie_matgramotnost_ENT_2027.pdf');
const PDF_PATH_PROF = process.env.BOOK_PDF_PATH_PROF || path.join(ROOT, 'private', 'StudyTask_posobie_profilnaya_matematika.pdf');
const PDF_NAME = 'Пособие_Мат_грамотность.pdf';
const PRODUCTS = {
  lit: { id: 'lit', price: BOOK_PRICE, title: '«10 из 10: Математическая грамотность. ЕНТ 2027»', short: '10 из 10', file: PDF_NAME, cabinet: '/book-app', meta: 'pdf', fid: 'pdfFileId', sig: 'pdfSig', page: 3, last: false },
  prof: { id: 'prof', price: BOOK_PRICE_PROF, title: '«Профильная математика. ЕНТ 2027»', short: 'Профильная математика', file: 'Пособие_Математика.pdf', cabinet: '/book-app?b=prof', meta: 'pdfProf', fid: 'pdfFileIdProf', sig: 'pdfSigProf', page: 4, last: true },
};
const prodOf = (x) => PRODUCTS[typeof x === 'string' ? x : x?.book] || PRODUCTS.lit;
const BOT_USERNAME = (process.env.BOT_USERNAME || 'studytaskkzbot').replace(/^@/, '');
const WHATSAPP = process.env.WHATSAPP_NUMBER || '77000373431';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sha = (s) => crypto.createHash('sha256').update(String(s)).digest();
const same = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));
const normPhone = (v) => { let d = String(v || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = `7${d.slice(1)}`; if (d.length === 10) d = `7${d}`; return /^7\d{10}$/.test(d) ? d : ''; };
const fmtPhone = (d) => `+7 ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}`;

const rawPdf = express.raw({ type: ['application/pdf', 'application/octet-stream'], limit: '55mb' });

export function createBookShop({ getShop, getBook, save, say, tgCall, tgUpload, notifyAdmins, isAdminTg, publicUrl, requireAdmin, recordAudit, pdfPath = PDF_PATH, pdfPathProf = PDF_PATH_PROF, fetchImpl = fetch, storage = null }) {
  const cabinetUrl = (P) => `${publicUrl}${P.cabinet}`;
  const cabinetMarkup = (P) => ({ inline_keyboard: [[{ text: 'Перейти в кабинет', web_app: { url: cabinetUrl(P) } }]] });
  const pathOf = (P) => (P.id === 'prof' ? pdfPathProf : pdfPath);
  const reply = (chatId, text, extra = {}) => tgCall('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...extra });
  const orders = () => (getShop().orders ||= {});
  const byToken = (t) => Object.values(orders()).find((o) => o.token === t) || null;
  const byCode = (c) => Object.values(orders()).find((o) => o.code === String(c)) || null;
  const botUrl = (o) => `https://t.me/${BOT_USERNAME}?start=buy_${o.token}`;
  const qut = () => ({ key: process.env.QUTPAY_API_KEY || '', secret: process.env.QUTPAY_WEBHOOK_SECRET || '', base: (process.env.QUTPAY_BASE_URL || 'https://api.qut.kz/api/v1').replace(/\/+$/, '') });
  const view = (o) => ({ book: prodOf(o).id, bookTitle: prodOf(o).title, token: o.token, code: o.code, amount: o.amount, name: o.name, phone: fmtPhone(o.phone), status: o.status, delivered: Boolean(o.deliveredAt), claimedPaid: Boolean(o.paidClaimAt), autoPay: Boolean(qut().key), botUrl: botUrl(o), whatsapp: WHATSAPP });
  const newCode = () => { for (let i = 0; i < 100; i += 1) { const c = String(crypto.randomInt(100000, 1000000)); if (!byCode(c)) return c; } throw new Error('code'); };
  const stamp = () => new Date().toISOString();

  /* ───── файл пособия ───── */
  /* Загруженный в админке файл (storage) важнее файла из репозитория (private/…pdf). Подпись файла меняется при замене, и Telegram-кэш file_id сбрасывается. */
  async function loadPdf(book = 'lit') {
    const P = prodOf(book); const meta = getShop()[P.meta];
    if (meta && storage) { try { const buffer = await storage.read(meta); if (buffer?.length) return { buffer, sig: `u:${meta.at}:${meta.size}`, source: 'uploaded', meta }; } catch (error) { console.warn('book pdf storage:', error.message); } }
    const st = await fs.stat(pathOf(P));
    /* Подпись по содержимому, а не по дате файла: при каждом деплое Render дата файла новая, и кэш Telegram (file_id) сбрасывался бы, а PDF на 20+ МБ загружался в Telegram заново. */
    const memo = (loadPdf.memo ||= new Map()); const mk = `${pathOf(P)}:${st.size}:${Math.round(st.mtimeMs)}`;
    let digest = memo.get(mk);
    if (!digest) { digest = crypto.createHash('sha1').update(await fs.readFile(pathOf(P))).digest('hex').slice(0, 16); memo.set(mk, digest); }
    return { buffer: null, sig: `d:${st.size}:${digest}`, source: 'default', meta: { name: path.basename(pathOf(P)), size: st.size, at: new Date(st.mtimeMs).toISOString() } };
  }
  async function sendPdf(tgId, caption, book = 'lit') {
    const P = prodOf(book); const shop = getShop(); const file = await loadPdf(P.id);
    if (shop[P.fid] && shop[P.sig] === file.sig) {
      try { await tgCall('sendDocument', { chat_id: tgId, document: shop[P.fid], caption, parse_mode: 'HTML' }); return; }
      catch (error) { console.warn('book pdf file_id:', error.message); }
    }
    const buf = file.buffer || await fs.readFile(pathOf(P));
    const data = await tgUpload('sendDocument', { chat_id: String(tgId), caption, parse_mode: 'HTML' }, 'document', new Blob([buf], { type: 'application/pdf' }), P.file);
    shop[P.fid] = data?.document?.file_id || ''; shop[P.sig] = file.sig; await save();
  }

  /* ───── выдача: PDF + участник пособия (кабинет с тестами) ───── */
  async function deliver(o) {
    const tgId = o.tgId; if (!tgId) return false;
    const book = getBook();
    if (!book[tgId]) book[tgId] = { name: o.name, awaitingName: false, results: {}, keys: {}, at: stamp() };
    const P = prodOf(o);
    const p = book[tgId]; if (!p.name) p.name = o.name; p.awaitingName = false; p.order = o.id;
    if (P.last) { p.last = P.id; (p.books ||= {})[P.id] ||= { results: {}, keys: {} }; }
    await save();
    try {
      await sendPdf(tgId, `📘 <b>${P.title}</b>\nВаше пособие, ${esc(o.name)}. Сохраните файл, он останется в этом чате.`, P.id);
    } catch (error) {
      console.error('Book deliver failed:', error.message);
      void Promise.resolve(notifyAdmins?.(`⚠️ <b>Пособие не отправлено</b>: заказ №${o.code}, ${esc(o.name)}. Ошибка: ${esc(error.message)}. Повторите: админ-панель, заказы пособия, «Выдать снова».`, false)).catch(() => {});
      await reply(tgId, 'Оплата подтверждена ✅ Файл пособия готовится, пришлём его в этот чат в ближайшее время. Если не придёт, напишите нам в WhatsApp.').catch(() => {});
      return false;
    }
    o.deliveredAt = stamp(); o.deliveries = (o.deliveries || 0) + 1; await save();
    await reply(tgId, `Спасибо за покупку! 🎉\n\nПосле каждой темы есть <b>тест из 10 вопросов</b> в Telegram-кабинете. Нажмите кнопку ниже: тест каждой темы открывается кодом из пособия (буквы верных ответов к заданиям «Тренируемся»), а со второго теста нужно ещё набрать 8 из 10 в предыдущем. Подробности на странице ${P.page} пособия.`, { reply_markup: cabinetMarkup(P) }).catch(() => {});
    void Promise.resolve(tgCall('setChatMenuButton', { chat_id: tgId, menu_button: { type: 'web_app', text: 'Кабинет', web_app: { url: cabinetUrl(P) } } })).catch(() => {});
    return true;
  }

  /* ───── подтверждение / отклонение ───── */
  async function confirm(o, by) {
    if (o.status !== 'paid') { o.status = 'paid'; o.paidAt = stamp(); o.confirmedBy = by; await save(); }
    const delivered = o.tgId ? await deliver(o) : false;
    return { order: o, delivered };
  }
  async function reject(o, by) { if (o.status === 'paid') return false; o.status = 'rejected'; o.rejectedBy = by; await save(); if (o.tgId) await reply(o.tgId, 'Оплату заказа не удалось подтвердить. Если вы оплатили, напишите нам в WhatsApp, и мы всё проверим.').catch(() => {}); return true; }
  const adminButtons = (o) => ({ inline_keyboard: [[{ text: '✅ Оплата пришла', callback_data: `shop:ok:${o.id}` }, { text: '✖ Не оплачено', callback_data: `shop:no:${o.id}` }]] });
  const orderLine = (o) => `№${o.code} · ${esc(o.name)} · ${fmtPhone(o.phone)} · ${o.amount} ₸${prodOf(o).id === 'prof' ? ' · профильная математика' : ''}`;

  /* нажатие кнопок админом в боте */
  async function handleCallback(cb) {
    const data = String(cb?.data || ''); const m = /^shop:(ok|no):([0-9a-f]{10})$/.exec(data);
    if (!m) return false;
    const from = String(cb.from?.id || '');
    if (!isAdminTg(from)) { await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Только для администратора', show_alert: true }).catch(() => {}); return true; }
    const o = orders()[m[2]];
    if (!o) { await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text: 'Заказ не найден' }).catch(() => {}); return true; }
    let text;
    if (m[1] === 'ok') { const r = await confirm(o, `admin:${from}`); text = r.delivered ? 'Подтверждено, пособие отправлено ✅' : o.tgId ? 'Подтверждено, но файл не отправился ⚠️' : 'Подтверждено. Покупатель получит пособие, как только откроет бота по ссылке ✅'; }
    else text = (await reject(o, `admin:${from}`)) ? 'Отмечено: не оплачено' : 'Заказ уже оплачен';
    await tgCall('answerCallbackQuery', { callback_query_id: cb.id, text }).catch(() => {});
    if (cb.message) await tgCall('editMessageText', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, parse_mode: 'HTML', text: `${m[1] === 'ok' ? '✅' : '✖'} Заказ ${orderLine(o)}\n${text}` }).catch(() => {});
    return true;
  }

  /* /start buy_<token>: покупатель открыл бота по ссылке со страницы заказа */
  async function claim(chatId, tgId, token) {
    const o = byToken(token);
    if (!o) { await reply(chatId, 'Эта ссылка недействительна. Откройте страницу пособия на сайте и оформите заказ заново.'); return true; }
    if (o.tgId && o.tgId !== tgId) { await reply(chatId, 'Этот заказ уже привязан к другому Telegram. Напишите нам в WhatsApp, поможем.'); return true; }
    if (!o.tgId) { o.tgId = tgId; await save(); }
    if (o.status === 'paid') { await deliver(o); return true; }
    if (o.status === 'rejected') { await reply(chatId, 'Оплата этого заказа не подтверждена. Если вы оплатили, напишите нам в WhatsApp.'); return true; }
    await reply(chatId, `Заказ <b>№${o.code}</b> принят ✅\nКак только оплата подтвердится, пособие придёт сюда автоматически. Обычно это занимает несколько минут.`);
    return true;
  }
  const isClaim = (text) => /^\/start(@\w+)?\s+buy_[A-Za-z0-9_-]{8,64}$/.test(String(text || '').trim());
  const claimToken = (text) => String(text).trim().replace(/^\/start(@\w+)?\s+buy_/, '');

  /* ───── QutPay ───── */
  async function qutCall(method, urlPath, body, headers = {}) {
    const q = qut(); if (!q.key) { const e = new Error('not_configured'); e.code = 'not_configured'; throw e; }
    const response = await fetchImpl(`${q.base}${urlPath}`, { method, headers: { 'X-API-Key': q.key, 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { const e = new Error(data.message || data.error || `QutPay ${response.status}`); e.code = data.error || String(response.status); e.status = response.status; throw e; }
    return data;
  }
  /* ошибки, о которых должен знать администратор (кассу надо переподключить, закончился тариф) */
  const adminErrors = new Set(['unauthorized', 'insufficient_scope', 'kaspi_session_not_configured', 'kaspi_session_expired', 'tariff_limit_reached', 'tariff_inactive', 'kaspi_error']);
  let lastAlert = 0;
  const alertAdmins = (code, message) => { if (!adminErrors.has(code) || Date.now() - lastAlert < 30 * 60 * 1000) return; lastAlert = Date.now(); void Promise.resolve(notifyAdmins?.(`⚠️ <b>QutPay: ошибка оплаты пособия</b>\n<code>${esc(code)}</code>: ${esc(message)}\nПокупатели не могут оплатить. Проверьте кассу Kaspi и тариф в кабинете qut.kz.`, false)).catch(() => {}); };

  async function createInvoice(o, kind) {
    const fresh = o.invoice && o.invoice.kind === kind && o.invoice.status === 'pending' && Date.now() - Date.parse(o.invoice.at) < 2 * 60 * 1000;
    if (fresh) return o.invoice;
    o.invoiceSeq = (o.invoiceSeq || 0) + 1;
    const back = `${publicUrl}${prodOf(o).id === 'prof' ? '/posobie-profil' : '/posobie'}?order=${o.token}`;
    const body = { amount: o.amount, externalOrderId: o.id, description: `Пособие ${prodOf(o).title}`, metadata: { orderId: o.id, code: o.code }, customer: { name: o.name, phone: o.phone }, successUrl: back, failUrl: `${back}&failed=1`, kind };
    const inv = await qutCall('POST', '/invoices', body, { 'Idempotency-Key': `${o.id}:${kind}:${o.invoiceSeq}` });
    o.invoice = { id: inv.id, kind, status: inv.status || 'pending', payUrl: inv.payUrl || '', expiresAt: inv.expiresAt || '', at: stamp() };
    await save();
    return o.invoice;
  }
  const findByInvoice = (inv) => orders()[String(inv?.externalOrderId || inv?.metadata?.orderId || '')] || Object.values(orders()).find((o) => o.invoice?.id && o.invoice.id === inv?.id) || null;

  /* webhook QutPay: подпись HMAC-SHA256 от «timestamp.rawBody», допуск по времени 5 минут */
  const verifyWebhook = (raw, headers, secret) => {
    const ts = String(headers['x-webhook-timestamp'] ?? ''); const sig = String(headers['x-webhook-signature'] ?? '');
    if (!secret || !sig.startsWith('sha256=') || !/^\d+$/.test(ts)) return false;
    const expected = crypto.createHmac('sha256', secret).update(`${ts}.${raw.toString('utf8')}`).digest('hex'); const got = sig.slice(7);
    if (expected.length !== got.length) return false;
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(got)) && Math.abs(Math.floor(Date.now() / 1000) - Number(ts)) <= 300;
  };

  /* ───── HTTP ───── */
  const hits = new Map(); // ip -> время обращений
  const limited = (ip, max, ms) => { const now = Date.now(); const list = (hits.get(ip) || []).filter((t) => now - t < ms); if (list.length >= max) { hits.set(ip, list); return true; } list.push(now); hits.set(ip, list); return false; };

  function registerRoutes(app) {
    const nostore = (res) => res.set('Cache-Control', 'no-store');
    app.get('/api/book/shop/info', (_req, res) => res.json({ price: BOOK_PRICE, prices: { lit: BOOK_PRICE, prof: BOOK_PRICE_PROF }, currency: '₸', autoPay: Boolean(qut().key) }));

    app.post('/api/book/shop/order', async (req, res) => {
      nostore(res);
      try {
        if (req.body?.website) return res.status(400).json({ error: 'Ошибка.' }); // ловушка для ботов
        const name = String(req.body?.name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
        const phone = normPhone(req.body?.phone);
        const P = prodOf(String(req.body?.book || 'lit'));
        if (name.length < 2) return res.status(400).json({ error: 'Напишите имя (не меньше двух букв).' });
        if (!phone) return res.status(400).json({ error: 'Укажите номер телефона в формате +7 7XX XXX XX XX.' });
        if (limited(`o:${req.ip}`, 8, 60 * 60 * 1000)) return res.status(429).json({ error: 'Слишком много заказов. Попробуйте позже или напишите нам в WhatsApp.' });
        /* тот же телефон, неоплаченный заказ за последние 24 часа: возвращаем его, а не плодим дубли */
        let o = Object.values(orders()).find((x) => x.phone === phone && prodOf(x).id === P.id && x.status === 'pending' && Date.now() - Date.parse(x.createdAt) < 24 * 3600 * 1000);
        if (o) { o.name = name; } else {
          o = { id: crypto.randomBytes(5).toString('hex'), token: crypto.randomBytes(16).toString('base64url'), code: newCode(), name, phone, amount: P.price, book: P.id, status: 'pending', createdAt: stamp() };
          orders()[o.id] = o;
          void Promise.resolve(notifyAdmins?.(`🛒 <b>Новый заказ пособия</b>\n${orderLine(o)}`, false)).catch(() => {});
        }
        await save();
        return res.json(view(o));
      } catch (error) { console.error('Book order:', error); return res.status(500).json({ error: 'Не удалось создать заказ. Попробуйте ещё раз.' }); }
    });

    /* статус заказа; ?check=1: если счёт ждёт оплаты, спрашиваем у QutPay напрямую (страховка на случай потерянного webhook) */
    app.get('/api/book/shop/order/:token', async (req, res) => {
      nostore(res);
      const o = byToken(String(req.params.token || ''));
      if (!o) return res.status(404).json({ error: 'Заказ не найден.' });
      if (req.query.check && o.status === 'pending' && o.invoice?.id && qut().key && !limited(`c:${o.id}`, 1, 5000)) {
        try {
          const inv = await qutCall('GET', `/invoices/${encodeURIComponent(o.invoice.id)}?live=1`);
          if (inv.status === 'paid' && Number(inv.amount) === o.amount) { await confirm(o, `qutpay:${inv.id}`); }
          else if (inv.status && inv.status !== o.invoice.status) { o.invoice.status = inv.status; await save(); }
        } catch (error) { console.warn('QutPay check:', error.message); }
      }
      return res.json(view(o));
    });

    /* «Оплатить»: создаём счёт в QutPay. kind: link (страница оплаты, QR/ссылка Kaspi) или phone (счёт приходит в приложение Kaspi.kz) */
    app.post('/api/book/shop/order/:token/pay', async (req, res) => {
      nostore(res);
      const o = byToken(String(req.params.token || ''));
      if (!o) return res.status(404).json({ error: 'Заказ не найден.' });
      if (o.status === 'paid') return res.json({ ...view(o), paid: true });
      if (!qut().key) return res.status(503).json({ error: 'Автоматическая оплата пока недоступна. Нажмите «Я оплатил» после перевода или напишите нам в WhatsApp.', manual: true });
      if (limited(`p:${req.ip}`, 20, 60 * 60 * 1000)) return res.status(429).json({ error: 'Слишком много попыток. Попробуйте позже.' });
      const kind = req.body?.kind === 'phone' ? 'phone' : 'qr';
      try {
        const inv = await createInvoice(o, kind);
        return res.json({ ...view(o), kind, payUrl: kind === 'qr' ? inv.payUrl : '', pushed: kind === 'phone' });
      } catch (error) {
        console.error('QutPay invoice:', error.code, error.message); alertAdmins(error.code, error.message);
        const msg = error.code === 'invalid_phone' || error.code === 'phone_required' ? 'Проверьте номер телефона для счёта Kaspi.' : 'Оплата временно недоступна. Попробуйте через пару минут или напишите нам в WhatsApp.';
        return res.status(error.code === 'invalid_phone' ? 400 : 502).json({ error: msg });
      }
    });

    /* запасной путь: «Я оплатил» → администратору кнопки подтверждения */
    app.post('/api/book/shop/order/:token/paid', async (req, res) => {
      nostore(res);
      const o = byToken(String(req.params.token || ''));
      if (!o) return res.status(404).json({ error: 'Заказ не найден.' });
      if (o.status !== 'paid') {
        if (o.paidClaimAt && Date.now() - Date.parse(o.paidClaimAt) < 5 * 60 * 1000) return res.json(view(o));
        o.paidClaimAt = stamp(); if (o.status === 'rejected') o.status = 'pending'; await save();
        void Promise.resolve(notifyAdmins?.(`💳 <b>Покупатель нажал «Я оплатил»</b>\n${orderLine(o)}\nПроверьте поступление в Kaspi Pay или кабинете QutPay.`, false, adminButtons(o))).catch(() => {});
      }
      return res.json(view(o));
    });

    /* webhook QutPay (адрес в кабинете qut.kz: https://<сайт>/api/book/shop/qutpay, секрет в QUTPAY_WEBHOOK_SECRET) */
    app.post('/api/book/shop/qutpay', async (req, res) => {
      const raw = req.rawBody;
      if (!raw || !verifyWebhook(raw, req.headers, qut().secret)) return res.status(401).json({ error: 'bad_signature' });
      const event = String(req.body?.event || ''); const inv = req.body?.invoice || {};
      if (event === 'webhook.test') return res.json({ ok: true });
      const o = findByInvoice(inv);
      if (!o) { console.warn('QutPay webhook: заказ не найден', inv.id); return res.json({ ok: true, ignored: true }); }
      const dedupe = `${event}:${inv.id}`; o.events = o.events || [];
      if (o.events.includes(dedupe)) return res.json({ ok: true, duplicate: true });
      o.events.push(dedupe); if (o.events.length > 30) o.events.shift();
      if (event === 'invoice.paid') {
        if (Number(inv.amount) !== o.amount) {
          o.events.pop(); /* не считаем обработанным: верное уведомление всё ещё должно пройти */
          await save();
          void Promise.resolve(notifyAdmins?.(`⚠️ <b>QutPay: сумма не совпала</b>\n${orderLine(o)}\nПришло ${esc(inv.amount)} ₸. Заказ не подтверждён, проверьте вручную.`, false, adminButtons(o))).catch(() => {});
          return res.json({ ok: true, amountMismatch: true });
        }
        const was = o.status; o.status = 'paid'; o.paidAt = o.paidAt || stamp(); o.confirmedBy = o.confirmedBy || `qutpay:${inv.id}`; o.receiptUrl = inv.receiptUrl || ''; if (o.invoice) o.invoice.status = 'paid'; await save();
        res.json({ ok: true }); // отвечаем сразу: отправка файла может занять несколько секунд
        try {
          const r = await confirm(o, o.confirmedBy);
          void Promise.resolve(notifyAdmins?.(`✅ <b>Оплата пособия получена</b>\n${orderLine(o)}\n${r.delivered ? 'Пособие отправлено.' : o.tgId ? 'Файл не отправился, смотрите предыдущее сообщение.' : 'Покупатель получит пособие, когда откроет бота по ссылке.'}${was === 'rejected' ? '\n(заказ был отмечен как неоплаченный)' : ''}`, false)).catch(() => {});
        } catch (error) { console.error('QutPay deliver:', error); }
        return undefined;
      }
      if (['invoice.failed', 'invoice.expired', 'invoice.cancelled'].includes(event)) { if (o.invoice && o.invoice.id === inv.id) o.invoice.status = String(inv.status || event.slice(8)); await save(); }
      if (event === 'invoice.refunded' || event === 'invoice.partially_refunded') void Promise.resolve(notifyAdmins?.(`↩️ <b>QutPay: возврат по пособию</b>\n${orderLine(o)}\nДоступ ученика остаётся, закройте его вручную при необходимости.`, false)).catch(() => {});
      await save();
      return res.json({ ok: true });
    });

    /* админ: файл пособия (замена и скачивание) */
    app.get('/api/admin/book-file', requireAdmin, async (req, res) => {
      try { const f = await loadPdf(String(req.query.book || 'lit')); return res.json({ source: f.source, name: f.meta.name, size: f.meta.size, updatedAt: f.meta.at, by: f.meta.by || '', canUpload: Boolean(storage), maxMb: 50 }); }
      catch (error) { return res.json({ source: 'missing', name: '', size: 0, updatedAt: '', by: '', canUpload: Boolean(storage), maxMb: 50, error: 'Файл пособия не найден. Загрузите PDF.' }); }
    });
    app.get('/api/admin/book-file/download', requireAdmin, async (req, res) => {
      try { const P = prodOf(String(req.query.book || 'lit')); const f = await loadPdf(P.id); const buf = f.buffer || await fs.readFile(pathOf(P)); res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="${P.id}.pdf"; filename*=UTF-8''${encodeURIComponent(P.file)}`, 'Cache-Control': 'no-store' }); return res.send(buf); }
      catch { return res.status(404).json({ error: 'Файл не найден.' }); }
    });
    app.post('/api/admin/book-file', requireAdmin, rawPdf, async (req, res) => {
      try {
        if (!storage) return res.status(501).json({ error: 'Хранилище файлов не настроено.' });
        const buf = req.body;
        if (!Buffer.isBuffer(buf) || !buf.length) return res.status(400).json({ error: 'Выберите PDF-файл.' });
        if (buf.subarray(0, 5).toString('ascii') !== '%PDF-') return res.status(400).json({ error: 'Это не PDF-файл.' });
        if (buf.length > 50 * 1024 * 1024) return res.status(400).json({ error: 'Файл больше 50 МБ: Telegram не отправит его боту.' });
        let name = 'posobie.pdf'; try { name = decodeURIComponent(String(req.get('x-file-name') || name)).split(/[\/]/).pop().slice(0, 120); } catch { /* имя по умолчанию */ }
        const where = await storage.write(buf);
        const P = prodOf(String(req.query.book || 'lit')); const shop = getShop(); shop[P.meta] = { where, name, size: buf.length, at: stamp(), by: String(req.adminSession?.sub || '') }; shop[P.fid] = ''; shop[P.sig] = '';
        await save(); await recordAudit?.(req.adminSession?.sub, 'Заменён файл пособия', name);
        return res.json({ ok: true, name, size: buf.length, updatedAt: shop.pdf.at });
      } catch (error) { console.error('Book file upload:', error); return res.status(500).json({ error: 'Не удалось сохранить файл. Попробуйте ещё раз.' }); }
    });

    /* админ: список и ручные действия */
    app.get('/api/admin/book-orders', requireAdmin, (_req, res) => {
      const list = Object.values(orders()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((o) => ({ book: prodOf(o).id, id: o.id, code: o.code, name: o.name, phone: fmtPhone(o.phone), amount: o.amount, status: o.status, createdAt: o.createdAt, paidAt: o.paidAt || '', delivered: Boolean(o.deliveredAt), telegram: Boolean(o.tgId), claimedPaid: Boolean(o.paidClaimAt), invoiceStatus: o.invoice?.status || '', receiptUrl: o.receiptUrl || '', how: String(o.confirmedBy || '').startsWith('qutpay') ? 'QutPay' : o.confirmedBy ? 'вручную' : '' }));
      const paid = list.filter((o) => o.status === 'paid');
      res.json({ price: BOOK_PRICE, prices: { lit: BOOK_PRICE, prof: BOOK_PRICE_PROF }, total: paid.reduce((s, o) => s + o.amount, 0), paidCount: paid.length, autoPay: Boolean(qut().key), sandbox: qut().key.startsWith('qp_test_'), orders: list });
    });
    for (const action of ['confirm', 'reject', 'resend', 'simulate']) {
      app.post(`/api/admin/book-orders/:id/${action}`, requireAdmin, async (req, res) => {
        const o = orders()[String(req.params.id)];
        if (!o) return res.status(404).json({ error: 'Заказ не найден.' });
        const by = `admin:${req.adminSession?.sub || ''}`;
        if (action === 'confirm') { const r = await confirm(o, by); await recordAudit?.(req.adminSession?.sub, 'Подтверждена оплата пособия', o.code); return res.json({ ok: true, delivered: r.delivered, waitingForTelegram: !o.tgId }); }
        if (action === 'reject') { const ok = await reject(o, by); return res.json({ ok }); }
        if (action === 'simulate') { /* песочница QutPay: имитация оплаты, чтобы проверить всю цепочку без денег */
          if (!qut().key.startsWith('qp_test_')) return res.status(400).json({ error: 'Доступно только с тестовым ключом qp_test_.' });
          if (!o.invoice?.id) return res.status(400).json({ error: 'Сначала нажмите «Оплатить» на странице заказа.' });
          try { await qutCall('POST', `/invoices/${encodeURIComponent(o.invoice.id)}/simulate`, { status: 'paid' }); return res.json({ ok: true }); }
          catch (error) { return res.status(502).json({ error: error.message }); }
        }
        if (o.status !== 'paid') return res.status(400).json({ error: 'Заказ не оплачен.' });
        if (!o.tgId) return res.status(400).json({ error: 'Покупатель ещё не открыл бота по ссылке.' });
        return res.json({ ok: await deliver(o) });
      });
    }
  }

  return { registerRoutes, handleCallback, claim, isClaim, claimToken };
}
