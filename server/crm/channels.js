/* Каналы переписки: Telegram (существующий бот), WhatsApp Cloud API, Instagram Messaging API.
   WhatsApp и Instagram включаются переменными окружения — пока их нет, вкладки в CRM показывают инструкцию. */
import crypto from 'node:crypto';
import { HttpError } from './util.js';

export function createChannels({ env = process.env, telegram, fetchImpl = (...args) => fetch(...args) }) {
  const version = env.META_GRAPH_VERSION || 'v21.0';
  const wa = { token: env.WHATSAPP_TOKEN || '', phoneId: env.WHATSAPP_PHONE_NUMBER_ID || '', verify: env.WHATSAPP_VERIFY_TOKEN || '' };
  const ig = { token: env.INSTAGRAM_TOKEN || '', host: env.INSTAGRAM_GRAPH_HOST || 'graph.facebook.com', verify: env.INSTAGRAM_VERIFY_TOKEN || env.WHATSAPP_VERIFY_TOKEN || '' };
  const appSecret = env.META_APP_SECRET || '';
  /* при входе через Instagram у приложения свой секрет — вебхуки подписаны им */
  const secrets = [appSecret, env.INSTAGRAM_APP_SECRET || ''].filter(Boolean);

  const status = () => ({
    telegram: Boolean(telegram?.enabled?.()),
    whatsapp: Boolean(wa.token && wa.phoneId && appSecret && wa.verify),
    instagram: Boolean(ig.token && secrets.length && ig.verify),
  });

  /* Подпись вебхука Meta: X-Hub-Signature-256 = sha256=HMAC(app_secret, raw body). Без секрета вебхук закрыт. */
  function verifySignature(rawBody, header) {
    if (!secrets.length || !rawBody || typeof header !== 'string' || !header.startsWith('sha256=')) return false;
    let given; try { given = Buffer.from(header.slice(7), 'hex'); } catch { return false; }
    return secrets.some((secret) => {
      const expected = crypto.createHmac('sha256', secret).update(rawBody).digest();
      return given.length === expected.length && crypto.timingSafeEqual(given, expected);
    });
  }
  const verifyChallenge = (query, expected) => (query['hub.mode'] === 'subscribe' && expected && query['hub.verify_token'] === expected ? String(query['hub.challenge'] ?? '') : null);

  async function graph(url, token, body) {
    const response = await fetchImpl(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new HttpError(502, `Meta: ${data?.error?.message || response.status}`);
    return data;
  }

  /* ───── входящие ───── */
  const waLabel = { image: 'Фото', video: 'Видео', audio: 'Аудио', voice: 'Голосовое', document: 'Документ', sticker: 'Стикер', location: 'Геопозиция', contacts: 'Контакт' };
  function parseWhatsApp(body) {
    const out = [];
    for (const entry of body?.entry || []) for (const change of entry.changes || []) {
      const value = change.value || {};
      const names = Object.fromEntries((value.contacts || []).map((c) => [c.wa_id, c.profile?.name || '']));
      for (const m of value.messages || []) {
        const media = m[m.type] || {};
        const text = m.type === 'text' ? m.text?.body || '' : media.caption || '';
        out.push({
          externalId: m.from, name: names[m.from] || '', phone: m.from, messageId: m.id,
          text, at: m.timestamp ? new Date(Number(m.timestamp) * 1000).toISOString() : undefined,
          attachments: m.type === 'text' ? [] : [{ type: m.type, label: waLabel[m.type] || m.type, mediaId: media.id || '' }],
        });
      }
      /* сообщения, отправленные из приложения WhatsApp Business на телефоне (режим сосуществования): поле smb_message_echoes */
      for (const m of value.message_echoes || []) {
        const media = m[m.type] || {};
        const text = m.type === 'text' ? m.text?.body || '' : media.caption || '';
        const to = String(m.to || '').replace(/\D/g, '');
        if (!to) continue;
        out.push({
          echo: true, externalId: to, name: '', phone: to, messageId: m.id,
          text, at: m.timestamp ? new Date(Number(m.timestamp) * 1000).toISOString() : undefined,
          attachments: m.type === 'text' || !m.type ? [] : [{ type: m.type, label: waLabel[m.type] || m.type, mediaId: media.id || '' }],
        });
      }
    }
    return out;
  }
  function parseInstagram(body) {
    const out = [];
    if (body?.object !== 'instagram') return out;
    for (const entry of body.entry || []) for (const ev of entry.messaging || []) {
      const m = ev.message; if (!m) continue;
      const echo = Boolean(m.is_echo);
      out.push({
        echo, externalId: String(echo ? ev.recipient?.id : ev.sender?.id || ''), messageId: m.mid, text: m.text || '',
        at: ev.timestamp ? new Date(Number(ev.timestamp)).toISOString() : undefined,
        attachments: (m.attachments || []).map((a) => ({ type: a.type, label: a.type === 'image' ? 'Фото' : a.type === 'video' ? 'Видео' : a.type === 'audio' ? 'Аудио' : 'Вложение', url: a.payload?.url || '' })),
      });
    }
    return out.filter((m) => m.externalId);
  }

  /* ───── отправка ───── */
  async function send(conv, text) {
    if (conv.channel === 'telegram') {
      if (!telegram?.enabled?.()) throw new HttpError(400, 'Telegram-бот не подключён (нет TELEGRAM_BOT_TOKEN).');
      try { return { externalId: String(await telegram.sendPlain(conv.externalId, text)) }; }
      catch (error) { throw new HttpError(502, `Telegram: ${error.message}`); }
    }
    if (conv.channel === 'whatsapp') {
      if (!status().whatsapp) throw new HttpError(400, 'WhatsApp не подключён: задайте WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_VERIFY_TOKEN и META_APP_SECRET.');
      const data = await graph(`https://graph.facebook.com/${version}/${wa.phoneId}/messages`, wa.token, { messaging_product: 'whatsapp', to: conv.externalId, type: 'text', text: { body: text, preview_url: true } });
      return { externalId: data?.messages?.[0]?.id || '' };
    }
    if (conv.channel === 'instagram') {
      if (!status().instagram) throw new HttpError(400, 'Instagram не подключён: задайте INSTAGRAM_TOKEN, INSTAGRAM_VERIFY_TOKEN и META_APP_SECRET (или INSTAGRAM_APP_SECRET).');
      const data = await graph(`https://${ig.host}/${version}/${env.INSTAGRAM_ACCOUNT_ID || 'me'}/messages`, ig.token, { recipient: { id: conv.externalId }, message: { text } });
      return { externalId: data?.message_id || '' };
    }
    throw new HttpError(400, 'Неизвестный канал.');
  }

  /* Файл клиенту в WhatsApp: сначала загружаем в Meta, потом отправляем документом/картинкой с подписью. */
  async function sendFile(conv, { buffer, mime, filename, caption }) {
    if (conv.channel !== 'whatsapp') throw new HttpError(400, 'Файлы пока отправляются только в WhatsApp.');
    if (!status().whatsapp) throw new HttpError(400, 'WhatsApp не подключён.');
    const form = new FormData();
    form.append('messaging_product', 'whatsapp');
    form.append('type', mime);
    form.append('file', new Blob([buffer], { type: mime }), filename);
    const up = await fetchImpl(`https://graph.facebook.com/${version}/${wa.phoneId}/media`, { method: 'POST', headers: { Authorization: `Bearer ${wa.token}` }, body: form });
    const upData = await up.json().catch(() => ({}));
    if (!up.ok || !upData.id) throw new HttpError(502, `Meta: ${upData?.error?.message || up.status}`);
    const image = /^image\/(jpeg|png)$/.test(mime);
    const payload = image ? { type: 'image', image: { id: upData.id, ...(caption ? { caption } : {}) } } : { type: 'document', document: { id: upData.id, filename, ...(caption ? { caption } : {}) } };
    const data = await graph(`https://graph.facebook.com/${version}/${wa.phoneId}/messages`, wa.token, { messaging_product: 'whatsapp', to: conv.externalId, ...payload });
    return { externalId: data?.messages?.[0]?.id || '', mediaId: upData.id };
  }

  /* Какие переменные заданы — для диагностики (значения не раскрываются). */
  const diagnose = () => ({
    WHATSAPP_TOKEN: Boolean(wa.token), WHATSAPP_PHONE_NUMBER_ID: wa.phoneId || false, WHATSAPP_VERIFY_TOKEN: Boolean(wa.verify), META_APP_SECRET: Boolean(appSecret),
    WHATSAPP_WABA_ID: env.WHATSAPP_WABA_ID || false,
    INSTAGRAM_TOKEN: Boolean(ig.token), graphVersion: version,
    webhookUrl: '/api/crm/webhooks/whatsapp',
  });
  const hasAppSecret = () => Boolean(appSecret);
  async function checkMeta() {
    const response = await fetchImpl(`https://graph.facebook.com/${version}/${wa.phoneId}?fields=display_phone_number,verified_name,quality_rating,code_verification_status`, { headers: { Authorization: `Bearer ${wa.token}` } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.error?.message || `HTTP ${response.status}`);
    return data;
  }

  /* WABA: список номеров и подписка приложения на аккаунт (без подписки сообщения на вебхук не идут). */
  const wabaId = env.WHATSAPP_WABA_ID || '';
  async function graphGet(path) {
    const response = await fetchImpl(`https://graph.facebook.com/${version}/${path}`, { headers: { Authorization: `Bearer ${wa.token}` } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.error?.message || `HTTP ${response.status}`);
    return data;
  }
  async function wabaInfo(id = wabaId) {
    if (!id) throw new Error('Не задан WHATSAPP_WABA_ID');
    const [numbers, apps] = await Promise.all([
      graphGet(`${id}/phone_numbers?fields=id,display_phone_number,verified_name,status,quality_rating`),
      graphGet(`${id}/subscribed_apps`),
    ]);
    return { wabaId: id, phoneNumbers: numbers.data || [], subscribedApps: (apps.data || []).map((a) => a.whatsapp_business_api_data?.name || a.name || a.id) };
  }
  async function subscribeWaba(id = wabaId) {
    if (!id) throw new Error('Не задан WHATSAPP_WABA_ID');
    return graph(`https://graph.facebook.com/${version}/${id}/subscribed_apps`, wa.token, {});
  }

  /* держим соединение с Meta «тёплым»: первая отправка не тратит время на TLS-рукопожатие */
  function warm() {
    if (!(wa.token && wa.phoneId)) return;
    const ping = () => { fetchImpl(`https://graph.facebook.com/${version}/${wa.phoneId}?fields=id`, { headers: { Authorization: `Bearer ${wa.token}` } }).then((r) => r.arrayBuffer()).catch(() => {}); };
    ping();
    setInterval(ping, 3 * 60 * 1000).unref?.();
  }

  /* Instagram: кто такой аккаунт для токена и подписан ли он на вебхук messages */
  const igId = env.INSTAGRAM_ACCOUNT_ID || '';
  async function igGet(path) {
    const response = await fetchImpl(`https://${ig.host}/${version}/${path}`, { headers: { Authorization: `Bearer ${ig.token}` } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.error?.message || `HTTP ${response.status}`);
    return data;
  }
  const igInfo = async () => ({
    account: await igGet(`${igId || 'me'}?fields=id,username,name`),
    subscribedApps: await igGet(`${igId || 'me'}/subscribed_apps`).catch((error) => ({ error: error.message })),
  });
  const igSubscribe = () => graph(`https://${ig.host}/${version}/${igId || 'me'}/subscribed_apps?subscribed_fields=messages`, ig.token, {});
  const igDiagnose = () => ({ INSTAGRAM_TOKEN: Boolean(ig.token), INSTAGRAM_ACCOUNT_ID: igId || false, INSTAGRAM_VERIFY_TOKEN: Boolean(ig.verify), secrets: secrets.length, host: ig.host, webhookUrl: '/api/crm/webhooks/instagram' });

  /* Голосовые и другие вложения WhatsApp: Graph отдаёт временную ссылку, скачивать нужно с токеном. */
  async function waMedia(mediaId) {
    if (!wa.token) throw new HttpError(503, 'WhatsApp не подключён.');
    if (!/^\d{5,40}$/.test(String(mediaId))) throw new HttpError(400, 'Некорректный идентификатор файла.');
    const meta = await graphGet(`${mediaId}`);
    if (!meta?.url) throw new HttpError(404, 'Файл недоступен — возможно, срок хранения в Meta истёк.');
    const upstream = await fetchImpl(meta.url, { headers: { Authorization: `Bearer ${wa.token}` } });
    if (!upstream.ok || !upstream.body) throw new HttpError(502, 'Meta не отдала файл.');
    return { upstream, mime: meta.mime_type || upstream.headers.get('content-type') || 'application/octet-stream' };
  }
  /* Аватар собеседника в Instagram (WhatsApp Cloud API фото профиля не отдаёт). */
  async function igProfilePic(igsid) {
    if (!ig.token || !/^\d{5,40}$/.test(String(igsid))) return '';
    const data = await igGet(`${igsid}?fields=profile_pic`).catch(() => null);
    return data?.profile_pic || '';
  }

  return { waMedia, igProfilePic, igInfo, igSubscribe, igDiagnose, warm, wabaInfo, subscribeWaba, diagnose, hasAppSecret, checkMeta, status, verifySignature, verifyChallenge, parseWhatsApp, parseInstagram, send, sendFile, waVerify: wa.verify, igVerify: ig.verify };
}
