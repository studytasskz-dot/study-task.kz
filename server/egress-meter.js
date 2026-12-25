/* Счётчик исходящего трафика сервера (то, что Render считает как «Service-Initiated» в лимите 5 ГБ).
   Подменяет глобальный fetch и считает размер того, что сервер отправляет наружу: по хосту и типу запроса.
   Ничего не меняет в самих запросах. Итог: строка в логах каждые 30 минут и GET /api/admin/egress (для админа).
   Секреты не сохраняются: токен бота в пути заменяется на «*», строки запроса отбрасываются. */
const stats = new Map(); // ключ → { n, bytes }
const startedAt = Date.now();

const sizeOf = (body) => {
  if (body == null) return 0;
  if (typeof body === 'string') return Buffer.byteLength(body);
  if (body instanceof ArrayBuffer) return body.byteLength;
  if (ArrayBuffer.isView(body)) return body.byteLength;
  if (typeof Blob !== 'undefined' && body instanceof Blob) return body.size;
  if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) return Buffer.byteLength(body.toString());
  if (typeof FormData !== 'undefined' && body instanceof FormData) {
    let total = 0;
    for (const [k, v] of body.entries()) total += k.length + (typeof v === 'string' ? Buffer.byteLength(v) : (v?.size || 0)) + 100;
    return total;
  }
  return 0; // потоки: размер заранее неизвестен
};

const labelOf = (rawUrl, method) => {
  try {
    const u = new URL(typeof rawUrl === 'string' ? rawUrl : rawUrl?.url || String(rawUrl));
    const parts = u.pathname.replace(/\/bot[^/]+/, '/bot*').split('/').filter(Boolean);
    const depth = u.hostname.includes('supabase') ? 4 : 2;
    return `${method} ${u.hostname}/${parts.slice(0, depth).join('/')}`;
  } catch { return `${method} ?`; }
};

export function installEgressMeter() {
  if (globalThis.__egressMeter) return;
  const original = globalThis.fetch;
  if (typeof original !== 'function') return;
  globalThis.__egressMeter = true;
  globalThis.fetch = function meteredFetch(input, init) {
    try {
      const method = String(init?.method || input?.method || 'GET').toUpperCase();
      const body = init?.body !== undefined ? init.body : undefined;
      const bytes = sizeOf(body) + 400; // + заголовки
      const key = labelOf(input, method);
      const row = stats.get(key) || { n: 0, bytes: 0 };
      row.n += 1; row.bytes += bytes; stats.set(key, row);
    } catch { /* счётчик не должен ломать запросы */ }
    return original.call(this, input, init);
  };
}

const mb = (b) => Math.round((b / 1048576) * 100) / 100;
export function egressReport(limit = 25) {
  const rows = [...stats.entries()].map(([key, v]) => ({ key, requests: v.n, mb: mb(v.bytes) })).sort((a, b) => b.mb - a.mb);
  const totalBytes = [...stats.values()].reduce((s, v) => s + v.bytes, 0);
  return { since: new Date(startedAt).toISOString(), totalMb: mb(totalBytes), top: rows.slice(0, limit), note: 'Считаются только исходящие запросы сервера через fetch (Supabase, Telegram, Meta и т. д.). Счётчик обнуляется при перезапуске.' };
}

export function startEgressLog(intervalMs = 30 * 60 * 1000) {
  const timer = setInterval(() => {
    const r = egressReport(6);
    if (!r.top.length) return;
    console.log(`[egress] с ${r.since}: ${r.totalMb} МБ; топ: ${r.top.map((x) => `${x.key} — ${x.mb} МБ (${x.requests})`).join(' | ')}`);
  }, intervalMs);
  timer.unref?.();
}
