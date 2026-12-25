// STID (персональный цифровой код ученика) + привязка Telegram + бот (webhook) + вход в Mini App по подписи Telegram.
import { createBookBot, BOOK_CODE } from './book-bot.js';
import { createBookShop } from './book-shop.js';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const STID_LENGTH = 6; // сколько цифр в коде

export function createTelegramIdentity({ getSupabase, dataDir, getAccounts, refreshAccounts, setUserSessionCookie, clearUserSessionCookie, setAdminSessionCookie, requireAdmin, recordAudit }) {
  const token = process.env.TELEGRAM_BOT_TOKEN || '';
  const publicUrl = (process.env.PUBLIC_URL || 'https://study-task.kz').replace(/\/+$/, '');
  const webhookSecret = process.env.TELEGRAM_WEBHOOK_SECRET || (token ? crypto.createHash('sha256').update(`${token}:study-task-webhook`).digest('hex').slice(0, 40) : '');
  const storePath = path.join(dataDir, 'identity-links.json');
  const STORE_KEY = 'identity_links';
  let store = { stids: {}, telegram: {}, accountTg: {}, exited: {}, admins: {}, adminCode: '', adminTeacherId: '', book: {}, shop: { orders: {} } };
  const DEFAULT_ADMIN_CODE = process.env.ADMIN_TG_CODE || '6564563';
  const getAdminCode = () => store.adminCode || DEFAULT_ADMIN_CODE;
  let saveChain = Promise.resolve();

  /* ───── хранилище ───── */
  async function load() {
    const supabase = getSupabase();
    let raw = null;
    try {
      if (supabase) {
        const r = await supabase.from('app_settings').select('value').eq('key', STORE_KEY).maybeSingle();
        if (!r.error && r.data?.value) raw = typeof r.data.value === 'string' ? JSON.parse(r.data.value) : r.data.value;
      } else {
        raw = JSON.parse(await fs.readFile(storePath, 'utf8'));
      }
    } catch { /* пусто — создадим */ }
    if (raw && typeof raw === 'object') store = { stids: raw.stids || {}, telegram: raw.telegram || {}, accountTg: raw.accountTg || {}, exited: raw.exited || {}, admins: raw.admins || {}, adminTeacherId: typeof raw.adminTeacherId === 'string' ? raw.adminTeacherId : '', adminCode: typeof raw.adminCode === 'string' ? raw.adminCode : '', book: raw.book && typeof raw.book === 'object' ? raw.book : {}, shop: raw.shop && typeof raw.shop === 'object' ? { orders: {}, ...raw.shop } : { orders: {} } };
  }
  function save() {
    const snapshot = JSON.stringify(store);
    saveChain = saveChain.then(async () => {
      const supabase = getSupabase();
      if (supabase) {
        const r = await supabase.from('app_settings').upsert({ key: STORE_KEY, value: snapshot }, { onConflict: 'key' });
        if (r.error) throw new Error(`Не удалось сохранить STID в Supabase: ${r.error.message}`);
      } else {
        await fs.mkdir(dataDir, { recursive: true });
        const tmp = `${storePath}.tmp`;
        await fs.writeFile(tmp, snapshot, { mode: 0o600 });
        await fs.rename(tmp, storePath);
      }
    }).catch((error) => { console.error('STID save failed:', error.message); });
    return saveChain;
  }

  /* ───── STID ───── */
  const used = () => new Set(Object.values(store.stids));
  function newStid() {
    const taken = used();
    const min = 10 ** (STID_LENGTH - 1), max = 10 ** STID_LENGTH;
    for (let i = 0; i < 1000; i += 1) {
      const code = String(crypto.randomInt(min, max));
      if (!taken.has(code)) return code;
    }
    throw new Error('Не удалось сгенерировать уникальный STID.');
  }
  const stidOf = (accountId) => store.stids[accountId] || '';
  const isLinked = (accountId) => Boolean(store.accountTg[accountId]);
  async function ensureStid(accountId) {
    if (!store.stids[accountId]) { store.stids[accountId] = newStid(); await save(); }
    return store.stids[accountId];
  }
  async function ensureAll() {
    const students = getAccounts().filter((a) => a.role === 'student' || a.role === 'parent'); // STID есть у учеников и родителей
    const ids = new Set(students.map((a) => a.id));
    let changed = false;
    for (const a of students) if (!store.stids[a.id]) { store.stids[a.id] = newStid(); changed = true; }
    for (const id of Object.keys(store.stids)) if (!ids.has(id) && getAccounts().length) { delete store.stids[id]; if (store.accountTg[id]) { delete store.telegram[store.accountTg[id]]; delete store.accountTg[id]; } changed = true; }
    if (changed) await save();
  }
  const accountByStid = (code) => {
    const id = Object.keys(store.stids).find((k) => store.stids[k] === code);
    return id ? getAccounts().find((a) => a.id === id && (a.role === 'student' || a.role === 'parent') && a.status !== 'withdrawn') : null;
  };
  async function unlink(accountId) {
    const tg = store.accountTg[accountId];
    if (!tg) return false;
    delete store.accountTg[accountId];
    if (store.telegram[tg] === accountId) delete store.telegram[tg];
    await save();
    return true;
  }
  async function link(tgId, account) {
    const id = String(tgId);
    const current = store.accountTg[account.id];
    if (current && current !== id) return 'taken';
    const previous = store.telegram[id];
    if (previous && previous !== account.id) delete store.accountTg[previous];
    store.telegram[id] = account.id;
    store.accountTg[account.id] = id;
    delete store.exited[id];
    await save();
    return 'ok';
  }

  /* ───── Telegram API ───── */
  async function tgCall(method, body) {
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    if (!data.ok) throw new Error(`Telegram ${method}: ${data.description || response.status}`);
    return data.result;
  }
  /* отправка файла (multipart): возвращает result Telegram */
  async function tgUpload(method, fields, fileField, blob, filename) {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) form.append(k, String(v));
    form.append(fileField, blob, filename);
    const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body: form });
    const data = await response.json().catch(() => ({}));
    if (!data.ok) throw new Error(`Telegram ${method}: ${data.description || response.status}`);
    return data.result;
  }
  const webAppUrl = `${publicUrl}/tg`;
  const openButton = (text = 'Открыть кабинет') => ({ inline_keyboard: [[{ text, web_app: { url: webAppUrl } }]] });
  const adminWebAppUrl = `${publicUrl}/tg/admin`;
  const openAdminButton = (text = 'Открыть админ-панель') => ({ inline_keyboard: [[{ text, web_app: { url: adminWebAppUrl } }]] });
  /* CRM: журнал переписки. Хуки подключаются снизу через setCrmHooks; администраторов в журнал не пишем. */
  let crmHooks = null;
  const say = async (chatId, text, extra = {}) => {
    const result = await tgCall('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, ...extra });
    if (crmHooks && !store.admins[String(chatId)] && !store.book[String(chatId)]) void Promise.resolve(crmHooks.outgoing(chatId, text)).catch((error) => console.warn('CRM telegram out:', error.message));
    return result;
  };
  const book = createBookBot({ tgCall, say, getBook: () => store.book, save, notifyAdmins: (text, withButton) => notifyAdmins(text, withButton), publicUrl, verifyInitData: (d) => verifyInitData(d) });
  /* файл пособия, загруженный в админке: Supabase Storage (бакет products), иначе диск DATA_DIR */
  const bookStorage = {
    async read(meta) {
      if (meta.where === 'supabase') { const sb = getSupabase(); if (sb) { const d = await sb.storage.from('products').download('posobie.pdf'); if (!d.error && d.data) return Buffer.from(await d.data.arrayBuffer()); } }
      return fs.readFile(path.join(dataDir, 'products', 'posobie.pdf'));
    },
    async write(buf) {
      const sb = getSupabase();
      if (sb) {
        try {
          await sb.storage.createBucket('products', { public: false }); /* если бакет уже есть, вернётся ошибка: это нормально */
          const up = await sb.storage.from('products').upload('posobie.pdf', buf, { contentType: 'application/pdf', upsert: true });
          if (!up.error) return 'supabase';
          console.warn('book pdf supabase:', up.error.message);
        } catch (error) { console.warn('book pdf supabase:', error.message); }
      }
      const dir = path.join(dataDir, 'products'); await fs.mkdir(dir, { recursive: true });
      const tmp = path.join(dir, 'posobie.pdf.tmp'); await fs.writeFile(tmp, buf, { mode: 0o600 }); await fs.rename(tmp, path.join(dir, 'posobie.pdf'));
      return 'disk';
    },
  };
  const shop = createBookShop({ getShop: () => (store.shop ||= { orders: {} }), getBook: () => store.book, save, say, tgCall, tgUpload, notifyAdmins: (text, withButton, markup) => notifyAdmins(text, withButton, markup), isAdminTg: (id) => Boolean(store.admins[String(id)]), publicUrl, requireAdmin, recordAudit, storage: bookStorage });
  const sendPlain = async (chatId, text) => (await tgCall('sendMessage', { chat_id: chatId, text, disable_web_page_preview: true })).message_id;
  const fileUrl = async (fileId) => `https://api.telegram.org/file/bot${token}/${(await tgCall('getFile', { file_id: fileId })).file_path}`;
  /* Аватар пользователя: последнее фото профиля (бот видит его, если пользователь не скрыл настройками приватности). */
  const profilePhotoUrl = async (userId) => {
    const result = await tgCall('getUserProfilePhotos', { user_id: Number(userId), limit: 1 });
    const sizes = result?.photos?.[0];
    if (!sizes?.length) return '';
    const pick = sizes.find((p) => p.width >= 160) || sizes[sizes.length - 1];
    return fileUrl(pick.file_id);
  };


  /* ───── приветственное видео для /start ───── */
  const WELCOME_VIDEO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'bot_images', 'welcome.mp4');
  const fileIdPath = path.join(dataDir, 'welcome-video-file-id.json');
  let welcomeFileId = null;
  let welcomeLoaded = false;
  const welcomeCaption = `Привет! 👋 Это <b>StudyTask</b> — математический центр для 1–11 классов.\n\n📚 Живые уроки с учителем, тесты и домашка по фото\n⭐ Звёзды, рейтинг и призы\n\nЧтобы начать, отправьте сюда <b>свой код</b> (${STID_LENGTH} цифр) — ученика или родителя. Его выдаёт администратор. Мы привяжем кабинет к вашему Telegram, и входить заново не придётся.`;
  async function sendWelcome(chatId) {
    try {
      if (!welcomeLoaded) {
        welcomeLoaded = true;
        try { welcomeFileId = JSON.parse(await fs.readFile(fileIdPath, 'utf8')).fileId || null; } catch { /* нет сохранённого file_id */ }
      }
      const base = { chat_id: chatId, caption: welcomeCaption, parse_mode: 'HTML', supports_streaming: true, width: 540, height: 960, duration: 27 };
      let result;
      if (welcomeFileId) {
        try { result = await tgCall('sendVideo', { ...base, video: welcomeFileId }); } catch (error) { console.warn('welcome file_id:', error.message); welcomeFileId = null; }
      }
      if (!result) {
        const form = new FormData();
        for (const [k, v] of Object.entries(base)) form.append(k, String(v));
        form.append('video', new Blob([await fs.readFile(WELCOME_VIDEO)], { type: 'video/mp4' }), 'welcome.mp4');
        const response = await fetch(`https://api.telegram.org/bot${token}/sendVideo`, { method: 'POST', body: form });
        const data = await response.json().catch(() => ({}));
        if (!data.ok) throw new Error(data.description || response.status);
        result = data.result;
        welcomeFileId = result?.video?.file_id || null;
        if (welcomeFileId) { try { await fs.mkdir(dataDir, { recursive: true }); await fs.writeFile(fileIdPath, JSON.stringify({ fileId: welcomeFileId })); } catch { /* не критично */ } }
      }
      return true;
    } catch (error) {
      console.warn('welcome video:', error.message);
      return false;
    }
  }

  /* ───── защита от подбора кода ───── */
  const failsByTg = new Map();
  let globalFails = [];
  const recent = (list, ms) => list.filter((t) => Date.now() - t < ms);
  function blocked(tgId) {
    const mine = recent(failsByTg.get(tgId) || [], 15 * 60 * 1000);
    failsByTg.set(tgId, mine);
    globalFails = recent(globalFails, 60 * 60 * 1000);
    return mine.length >= 5 || globalFails.length >= 150;
  }
  function registerFail(tgId) { failsByTg.set(tgId, [...(failsByTg.get(tgId) || []), Date.now()]); globalFails.push(Date.now()); }

  const RESET_CODE = process.env.BOT_RESET_CODE || '612838712876'; /* секретный код полного сброса авторизации */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  async function handleMessage(message) {
    if (!message || message.chat?.type !== 'private' || !message.from || message.from.is_bot) return;
    const chatId = message.chat.id;
    const tgId = String(message.from.id);
    const text = String(message.text || '').trim();
    await refreshAccounts();
    const linkedId = store.telegram[tgId];
    const linkedAccount = linkedId ? getAccounts().find((a) => a.id === linkedId && a.status !== 'withdrawn') : null;
    /* Секретный код полного сброса: удаляет в этом Telegram всё — привязку аккаунта ученика, доступ администратора и участника пособия (имя, результаты, коды).
       Сообщение с кодом удаляется из чата, в CRM не попадает, ответ в CRM не пишется. */
    if (text.replace(/[\s-]/g, '') === RESET_CODE) {
      if (linkedId) { delete store.accountTg[linkedId]; }
      delete store.telegram[tgId]; delete store.admins[tgId]; delete store.book[tgId];
      store.exited[tgId] = true; failsByTg.delete(tgId);
      await save();
      try { await tgCall('deleteMessage', { chat_id: chatId, message_id: message.message_id }); } catch { /* не критично */ }
      try { await tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'default' } }); } catch { /* не критично */ }
      try { await tgCall('sendMessage', { chat_id: chatId, text: 'Готово: вся информация об авторизации в этом Telegram удалена (аккаунт ученика, доступ администратора, кабинет пособия). Чтобы начать заново, отправьте нужный код.', reply_markup: { remove_keyboard: true } }); } catch (error) { console.warn(error.message); }
      return;
    }
    /* Покупка пособия: /start buy_<токен заказа> со страницы оплаты. */
    if (shop.isClaim(text)) { await shop.claim(chatId, tgId, shop.claimToken(text)); return; }
    /* Пособие «10 из 10»: код 6767, имя и тесты. Переписку с участниками в CRM не пишем. */
    const isAdminTg = Boolean(store.admins[tgId]);
    /* Код администратора важнее кабинета пособия: участник пособия тоже может стать администратором. */
    const compactText = text.replace(/[\s-]/g, '');
    const isAdminCodeAttempt = /^\d{7,12}$/.test(compactText) && compactText.length === getAdminCode().length;
    if (book.isBookCode(text) || (store.book[tgId] && !isAdminCodeAttempt && (!isAdminTg || store.book[tgId].awaitingName))) {
      if (await book.handleMessage(message, tgId, { linked: Boolean(linkedAccount) })) return;
    }
    /* CRM: входящее сообщение попадает в Inbox. Коды (STID, код администратора) — секреты, их не сохраняем. */
    if (crmHooks && !store.admins[tgId]) {
      const withoutLabel = text.replace(/stid/ig, '');
      const looksLikeSecret = /^[\s\d\-–—:]+$/.test(withoutLabel) && withoutLabel.replace(/\D/g, '').length >= 5;
      if (!looksLikeSecret) void Promise.resolve(crmHooks.incoming(message, linkedAccount)).catch((error) => console.warn('CRM telegram in:', error.message));
    }
    // /restart — бот начинает с нуля: выход из аккаунта + приветствие с видео и просьбой прислать код
    if (/^\/restart(@\w+)?$/i.test(text)) {
      if (linkedId) { delete store.accountTg[linkedId]; delete store.telegram[tgId]; }
      delete store.admins[tgId];
      store.exited[tgId] = true;
      failsByTg.delete(tgId);
      await save();
      try { await tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'default' } }); } catch { /* не критично */ }
      if (await sendWelcome(chatId)) return;
      return say(chatId, `Привет! 👋 Это бот <b>StudyTask</b> — математический центр для 1–11 классов.\n\nОтправьте <b>код ученика (STID)</b> — ${STID_LENGTH} цифр. Его выдал администратор.`, { reply_markup: { remove_keyboard: true } });
    }
    // /exit — выход из аккаунта: снимаем привязку Telegram, при следующем открытии мини-приложения сессия сбрасывается
    if (/^\/exit(@\w+)?$/i.test(text)) {
      if (linkedId) { delete store.accountTg[linkedId]; delete store.telegram[tgId]; }
      delete store.admins[tgId];
      store.exited[tgId] = true;
      await save();
      try { await tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'default' } }); } catch { /* не критично */ }
      return say(chatId, 'Вы вышли из аккаунта. 👋\nЧтобы войти снова, отправьте код ученика (STID).', { reply_markup: { remove_keyboard: true } });
    }
    const compact = text.replace(/[\s-]/g, '');
    // код администратора: отправка его боту открывает доступ к админ-панели в Telegram
    if (/^\d{7,12}$/.test(compact) && compact.length === getAdminCode().length) {
      if (blocked(tgId)) return say(chatId, 'Слишком много неверных попыток. Попробуйте через 15 минут.');
      const expected = crypto.createHash('sha256').update(getAdminCode()).digest();
      const provided = crypto.createHash('sha256').update(compact).digest();
      if (!crypto.timingSafeEqual(expected, provided)) {
        registerFail(tgId);
        return say(chatId, 'Код не найден 🤔 Проверьте цифры и отправьте ещё раз.');
      }
      const name = [message.from.first_name, message.from.last_name].filter(Boolean).join(' ') || message.from.username || tgId;
      store.admins[tgId] = { at: new Date().toISOString(), name };
      delete store.exited[tgId];
      failsByTg.delete(tgId);
      await save();
      try { await tgCall('deleteMessage', { chat_id: chatId, message_id: message.message_id }); } catch { /* не критично */ }
      try { await tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'web_app', text: 'Админ', web_app: { url: adminWebAppUrl } } }); } catch (error) { console.warn(error.message); }
      if (recordAudit) { try { await recordAudit('telegram', 'Вход администратора через Telegram', name); } catch { /* не критично */ } }
      return say(chatId, `Готово, <b>${esc(name)}</b>! ✅\nВы вошли как <b>администратор</b>. Сюда будут приходить новые записи на пробный урок и новые прохождения теста.\nАдмин-панель открывается кнопкой ниже. Чтобы выйти — /exit.`, { reply_markup: openAdminButton() });
    }
    const digits = text.replace(/\D/g, '');
    const looksLikeCode = digits.length === STID_LENGTH && /^[\s\d\-–—:]+$/.test(text.replace(/stid/ig, ''));

    if (!looksLikeCode) {
      if (store.admins[tgId]) return say(chatId, 'Вы вошли как <b>администратор</b>. Админ-панель — по кнопке ниже 👇', { reply_markup: openAdminButton() });
      if (linkedAccount) {
        return say(chatId, text.startsWith('/start') ? `С возвращением, <b>${esc(linkedAccount.firstName)}</b>! 👋\nНажмите кнопку, чтобы открыть кабинет — входить заново не нужно.` : (linkedAccount.role === 'parent' ? 'Кабинет родителя — по кнопке ниже 👇\nЕсли нужно привязать другой аккаунт, отправьте его код.' : 'Кабинет ученика — по кнопке ниже 👇\nЕсли нужно привязать другого ученика, отправьте его код.'), { reply_markup: openButton() });
      }
      if (text.startsWith('/start') && await sendWelcome(chatId)) return;
      return say(chatId, `Привет! 👋 Это бот <b>StudyTask</b> — математический центр для 1–11 классов.\n\nОтправьте <b>код ученика (STID)</b> — ${STID_LENGTH} цифр. Его выдал администратор.`);
    }
    if (blocked(tgId)) return say(chatId, 'Слишком много неверных попыток. Попробуйте через 15 минут или напишите администратору.');
    const account = accountByStid(digits);
    if (!account) {
      registerFail(tgId);
      return say(chatId, 'Код не найден 🤔 Проверьте цифры и отправьте ещё раз. Если не получается — уточните код у администратора.');
    }
    const result = await link(tgId, account);
    if (result === 'taken') {
      registerFail(tgId);
      return say(chatId, 'Этот код уже привязан к другому Telegram-аккаунту. Попросите администратора сбросить привязку.');
    }
    try { await tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'web_app', text: 'Кабинет', web_app: { url: webAppUrl } } }); } catch (error) { console.warn(error.message); }
    return say(chatId, `Готово, <b>${esc(account.firstName)}</b>! ✅\nАккаунт привязан к этому Telegram. Теперь кабинет открывается в один клик — повторно входить не нужно.`, { reply_markup: openButton() });
  }

  /* отправка сообщения привязанному ученику (для напоминаний); true — доставлено */
  async function sendToAccount(accountId, text, opt = {}) {
    const tgId = store.accountTg[accountId];
    if (!token || !tgId) return false;
    try {
      await say(tgId, text, opt.button ? { reply_markup: openButton(opt.button) } : {});
      return true;
    } catch (error) { console.warn(`Telegram notify failed (${accountId}):`, error.message); return false; }
  }

  /* уведомление всем авторизованным администраторам; возвращает число доставленных */
  async function notifyAdmins(text, withButton = true, markup = null) {
    if (!token) return 0;
    let delivered = 0;
    for (const tgId of Object.keys(store.admins)) {
      try { await say(tgId, text, markup ? { reply_markup: markup } : withButton ? { reply_markup: openAdminButton() } : {}); delivered += 1; }
      catch (error) { console.warn(`Telegram admin notify failed (${tgId}):`, error.message); }
    }
    return delivered;
  }

  /* ───── проверка initData Mini App ───── */
  function verifyInitData(initData) {
    if (!token || typeof initData !== 'string' || initData.length > 4096) return null;
    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    if (!hash) return null;
    params.delete('hash');
    const dataCheck = [...params.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([k, v]) => `${k}=${v}`).join('\n');
    const secret = crypto.createHmac('sha256', 'WebAppData').update(token).digest();
    const calc = crypto.createHmac('sha256', secret).update(dataCheck).digest();
    let given; try { given = Buffer.from(hash, 'hex'); } catch { return null; }
    if (given.length !== calc.length || !crypto.timingSafeEqual(given, calc)) return null;
    const authDate = Number(params.get('auth_date'));
    if (!Number.isFinite(authDate) || Date.now() / 1000 - authDate > 24 * 3600) return null;
    try { return JSON.parse(params.get('user') || 'null'); } catch { return null; }
  }

  function register(app) {
    book.registerRoutes(app);
    shop.registerRoutes(app);
    app.post('/api/telegram/webhook', (req, res) => {
      if (!token || req.get('x-telegram-bot-api-secret-token') !== webhookSecret) return res.sendStatus(403);
      res.sendStatus(200);
      const update = req.body || {};
      if (update.callback_query) shop.handleCallback(update.callback_query).then((done) => (done ? true : book.handleCallback(update.callback_query))).catch((error) => console.error('Book callback:', error.message));
      else handleMessage(update.message).catch((error) => console.error('Telegram handler:', error.message));
    });

    app.post('/api/tg/auth', async (req, res) => {
      const user = verifyInitData(req.body?.initData);
      if (!user?.id) return res.status(401).json({ error: 'Не удалось подтвердить Telegram.' });
      await refreshAccounts();
      const accountId = store.telegram[String(user.id)];
      const account = accountId ? getAccounts().find((a) => a.id === accountId && (a.role === 'student' || a.role === 'parent') && a.status !== 'withdrawn') : null;
      if (!account) {
        if (store.exited[String(user.id)]) { delete store.exited[String(user.id)]; await save(); if (clearUserSessionCookie) clearUserSessionCookie(res); }
        return res.status(404).json({ linked: false });
      }
      setUserSessionCookie(res, account);
      return res.json({ ok: true, linked: true });
    });

    app.post('/api/tg/admin-auth', async (req, res) => {
      const user = verifyInitData(req.body?.initData);
      if (!user?.id) return res.status(401).json({ error: 'Не удалось подтвердить Telegram.' });
      if (!store.admins[String(user.id)]) return res.status(404).json({ linked: false });
      setAdminSessionCookie(res);
      /* если админ привязал аккаунт преподавателя — в Telegram он открывается без пароля */
      const teacher = store.adminTeacherId ? getAccounts().find((a) => a.id === store.adminTeacherId && a.role === 'teacher' && a.status !== 'withdrawn') : null;
      if (teacher) setUserSessionCookie(res, teacher);
      return res.json({ ok: true, linked: true });
    });

    app.get('/api/admin/book-results', requireAdmin, (_req, res) => res.json({ code: BOOK_CODE, participants: book.summary() }));

    app.get('/api/admin/telegram-admin', requireAdmin, (_req, res) => {
      res.json({ code: getAdminCode(), isDefault: !store.adminCode, admins: Object.entries(store.admins).map(([id, v]) => ({ id, name: v?.name || id, at: v?.at || '' })) });
    });
    app.put('/api/admin/telegram-admin/code', requireAdmin, async (req, res) => {
      const code = String(req.body?.code ?? '').replace(/[\s-]/g, '');
      if (!/^\d{7,12}$/.test(code)) return res.status(400).json({ error: 'Код — от 7 до 12 цифр.' });
      store.adminCode = code === DEFAULT_ADMIN_CODE ? '' : code;
      await save();
      if (recordAudit) await recordAudit(req.adminSession.sub, 'Изменён код входа администратора в Telegram');
      return res.json({ ok: true, code: getAdminCode() });
    });
    app.delete('/api/admin/telegram-admin/:tgId', requireAdmin, async (req, res) => {
      const tgId = String(req.params.tgId);
      if (!store.admins[tgId]) return res.status(404).json({ error: 'Администратор не найден.' });
      const adminName = store.admins[tgId]?.name || tgId;
      delete store.admins[tgId];
      await save();
      try { await tgCall('setChatMenuButton', { chat_id: tgId, menu_button: { type: 'default' } }); await say(tgId, 'Доступ администратора в Telegram отозван.'); } catch { /* не критично */ }
      if (recordAudit) await recordAudit(req.adminSession.sub, 'Отозван доступ администратора в Telegram', adminName);
      return res.json({ ok: true });
    });

    app.post('/api/admin/accounts/:id/telegram/unlink', requireAdmin, async (req, res) => {
      const done = await unlink(req.params.id);
      if (done && recordAudit) await recordAudit(req.adminSession.sub, 'Сброшена привязка Telegram', req.params.id);
      return res.json({ ok: true, unlinked: done });
    });
  }

  async function setupWebhook() {
    if (!token) { console.log('Telegram: TELEGRAM_BOT_TOKEN не задан — бот выключен (STID работает, привязка через бота — нет).'); return; }
    try {
      await tgCall('setWebhook', { url: `${publicUrl}/api/telegram/webhook`, secret_token: webhookSecret, allowed_updates: ['message', 'callback_query'], drop_pending_updates: false });
      await tgCall('setMyCommands', { commands: [{ command: 'start', description: 'Привязать аккаунт / открыть кабинет' }] });
      console.log(`Telegram: webhook установлен на ${publicUrl}/api/telegram/webhook`);
    } catch (error) { console.warn('Telegram setup failed:', error.message); }
  }

  const adminTeacherId = () => store.adminTeacherId || '';
  const setAdminTeacherId = async (id) => { store.adminTeacherId = id || ''; await save(); };
  return {
    adminTeacherId, setAdminTeacherId, load, ensureStid, ensureAll, stidOf, isLinked, register, setupWebhook, sendToAccount, notifyAdmins,
    enabled: () => Boolean(token), sendPlain, fileUrl, profilePhotoUrl, setCrmHooks: (hooks) => { crmHooks = hooks; },
  };
}
