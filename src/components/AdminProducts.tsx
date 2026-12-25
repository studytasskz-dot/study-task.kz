import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, Download, ExternalLink, LoaderCircle, RotateCw, Search, Send, Upload, XCircle } from 'lucide-react';

/* Вкладка «Продукты» в админ-панели. Два пособия: «10 из 10: Математическая грамотность» и «Профильная математика».
   Здесь можно заменить PDF-файл (его получают новые покупатели) и посмотреть все оплаты. */
type Order = { book?: 'lit' | 'prof'; id: string; code: string; name: string; phone: string; amount: number; status: 'pending' | 'paid' | 'rejected'; createdAt: string; paidAt: string; delivered: boolean; telegram: boolean; claimedPaid: boolean; invoiceStatus: string; receiptUrl: string; how: string };
type Orders = { price: number; prices?: { lit: number; prof: number }; total: number; paidCount: number; autoPay: boolean; sandbox: boolean; orders: Order[] };
type FileInfo = { source: 'uploaded' | 'default' | 'missing'; name: string; size: number; updatedAt: string; by: string; canUpload: boolean; maxMb: number; error?: string };

const fmtDate = (iso: string) => (iso ? new Date(iso).toLocaleString('ru-RU', { timeZone: 'Asia/Almaty', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');
const fmtMoney = (n: number) => `${n.toLocaleString('ru-RU').replace(/ /g, ' ')} ₸`;
const fmtSize = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} МБ` : `${Math.round(n / 1024)} КБ`);
const FILTERS = [['all', 'Все'], ['paid', 'Оплачены'], ['pending', 'Ждут оплаты'], ['rejected', 'Отклонены']] as const;
const BADGE: Record<string, string> = { paid: 'bg-emerald-100 text-emerald-700', pending: 'bg-amber-100 text-amber-700', rejected: 'bg-rose-100 text-rose-700' };
const LABEL: Record<string, string> = { paid: 'Оплачен', pending: 'Ждёт оплаты', rejected: 'Отклонён' };

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { credentials: 'same-origin', ...init });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((data as { error?: string }).error || 'Ошибка запроса.');
  return data as T;
}

function BookProduct({ onBack }: { onBack: () => void }) {
  const [data, setData] = useState<Orders | null>(null); const [file, setFile] = useState<FileInfo | null>(null);
  const [loading, setLoading] = useState(false); const [msg, setMsg] = useState(''); const [err, setErr] = useState('');
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>('all'); const [q, setQ] = useState('');
  const [busy, setBusy] = useState(''); const input = useRef<HTMLInputElement>(null);
  const [book, setBook] = useState<'lit' | 'prof'>('lit');

  const load = useCallback(async () => {
    setLoading(true); setErr('');
    try { const [o, f] = await Promise.all([call<Orders>('/api/admin/book-orders'), call<FileInfo>(`/api/admin/book-file?book=${book}`)]); setData(o); setFile(f); }
    catch (e) { setErr((e as Error).message); } finally { setLoading(false); }
  }, [book]);
  useEffect(() => { void load(); }, [load]);

  const upload = async (f: File | undefined) => {
    if (!f) return; setErr(''); setMsg('');
    if (!/\.pdf$/i.test(f.name)) { setErr('Выберите файл в формате PDF.'); return; }
    if (!window.confirm(`Заменить пособие файлом «${f.name}» (${fmtSize(f.size)})? Новые покупатели получат уже его.`)) return;
    setBusy('upload');
    try { await call(`/api/admin/book-file?book=${book}`, { method: 'POST', headers: { 'Content-Type': 'application/pdf', 'x-file-name': encodeURIComponent(f.name) }, body: f }); setMsg('Файл заменён. Следующие покупатели получат новую версию.'); await load(); }
    catch (e) { setErr((e as Error).message); } finally { setBusy(''); if (input.current) input.current.value = ''; }
  };
  const act = async (o: Order, action: 'confirm' | 'reject' | 'resend' | 'simulate') => {
    const ask: Record<string, string> = { confirm: `Подтвердить оплату заказа №${o.code} (${o.name})? Покупатель получит пособие.`, reject: `Отметить заказ №${o.code} как неоплаченный?`, resend: `Отправить пособие ещё раз покупателю ${o.name}?`, simulate: 'Имитировать оплату в песочнице QutPay?' };
    if (!window.confirm(ask[action])) return;
    setBusy(`${action}:${o.id}`); setErr(''); setMsg('');
    try { const r = await call<{ delivered?: boolean; waitingForTelegram?: boolean }>(`/api/admin/book-orders/${o.id}/${action}`, { method: 'POST' }); setMsg(action === 'confirm' ? (r.delivered ? 'Оплата подтверждена, пособие отправлено.' : r.waitingForTelegram ? 'Оплата подтверждена. Пособие придёт, когда покупатель откроет бота по ссылке.' : 'Оплата подтверждена, но файл не отправился. Нажмите «Выдать снова».') : action === 'simulate' ? 'Оплата имитирована. Через несколько секунд заказ станет оплаченным.' : 'Готово.'); await load(); if (action === 'simulate') window.setTimeout(() => void load(), 4000); }
    catch (e) { setErr((e as Error).message); } finally { setBusy(''); }
  };

  const rows = useMemo(() => (data?.orders || []).filter((o) => (filter === 'all' || o.status === filter) && (!q.trim() || `${o.name} ${o.phone} ${o.code}`.toLowerCase().includes(q.trim().toLowerCase()))), [data, filter, q]);
  const pending = data ? data.orders.filter((o) => o.status === 'pending').length : 0;
  const stat = (label: string, value: string, tone = 'text-primary') => (<div className="rounded-2xl border border-border bg-white p-4 shadow-sm"><p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p><p className={`mt-1 font-display text-2xl font-extrabold ${tone}`}>{value}</p></div>);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-bold text-muted hover:bg-primary-light"><ArrowLeft className="h-4 w-4" /> Все продукты</button>
        <div className="flex items-center gap-2">
          <a href="/posobie" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-bold text-primary hover:bg-primary-light"><ExternalLink className="h-4 w-4" /> Матграмотность</a>
          <a href="/posobie-profil" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-bold text-primary hover:bg-primary-light"><ExternalLink className="h-4 w-4" /> Профильная математика</a>
          <button type="button" onClick={() => void load()} disabled={loading} className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2 text-sm font-bold text-muted hover:bg-primary-light disabled:opacity-60">{loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <RotateCw className="h-4 w-4" />} Обновить</button>
        </div>
      </div>

      {err && <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{err}</p>}
      {msg && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">{msg}</p>}

      {data && (<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stat('Выручка', fmtMoney(data.total), 'text-emerald-600')}{stat('Оплачено', String(data.paidCount))}{stat('Ждут оплаты', String(pending), 'text-amber-600')}{stat('Цена', data.prices ? `${fmtMoney(data.prices.lit)} / ${fmtMoney(data.prices.prof)}` : fmtMoney(data.price))}
      </div>)}

      {data && !data.autoPay && <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">Автоматическая оплата (QutPay) не подключена: не задан QUTPAY_API_KEY. Сейчас оплаты подтверждаются вручную кнопкой «Подтвердить».</p>}
      {data?.sandbox && <p className="rounded-xl bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-800">Тестовый режим QutPay (ключ qp_test_): деньги не списываются. Для проверки цепочки используйте «Имитировать оплату».</p>}

      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-display text-lg font-extrabold">Файл пособия</h3><div className="flex gap-1">{([['lit', 'Математическая грамотность'], ['prof', 'Профильная математика']] as const).map(([k, l]) => (<button key={k} type="button" onClick={() => setBook(k)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${book === k ? 'bg-primary text-white' : 'bg-primary-light text-muted hover:text-primary'}`}>{l}</button>))}</div></div>
        {file && (<div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 text-sm">
            {file.source === 'missing' ? <p className="font-bold text-rose-700">{file.error}</p> : (<>
              <p className="truncate font-bold text-ink">{file.name}</p>
              <p className="mt-0.5 text-muted">{fmtSize(file.size)} · {file.source === 'uploaded' ? `загружен ${fmtDate(file.updatedAt)}` : 'версия из репозитория сайта (private/)'}</p></>)}
            <p className="mt-1 text-xs text-muted">Этот файл бот отправляет покупателям после оплаты. До {file.maxMb} МБ, только PDF.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={`/api/admin/book-file/download?book=${book}`} className="flex items-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary-light"><Download className="h-4 w-4" /> Скачать</a>
            {file.canUpload && (<>
              <input ref={input} type="file" accept="application/pdf,.pdf" className="hidden" onChange={(e) => void upload(e.target.files?.[0])} />
              <button type="button" disabled={busy === 'upload'} onClick={() => input.current?.click()} className="clay-btn flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60">{busy === 'upload' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Заменить файл</button>
            </>)}
          </div>
        </div>)}
        <p className="mt-3 text-xs text-muted">Уже отправленные пособия у покупателей не меняются: заменённый файл получат только новые покупатели или те, кому вы нажмёте «Выдать снова».</p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-extrabold">Все оплаты и заказы</h3>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative"><Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Имя, телефон, №" className="h-10 rounded-xl border border-border bg-white pl-9 pr-3 text-sm outline-none focus:border-primary" /></div>
            <div className="flex gap-1">{FILTERS.map(([k, l]) => (<button key={k} type="button" onClick={() => setFilter(k)} className={`rounded-full px-3 py-1.5 text-xs font-bold ${filter === k ? 'bg-primary text-white' : 'bg-primary-light text-muted hover:text-primary'}`}>{l}</button>))}</div>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[880px] border-collapse text-left text-sm">
            <thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-3 py-3">Дата</th><th className="px-3 py-3">№</th><th className="px-3 py-3">Покупатель</th><th className="px-3 py-3">Сумма</th><th className="px-3 py-3">Статус</th><th className="px-3 py-3">Пособие</th><th className="px-3 py-3 text-right">Действия</th></tr></thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id} className="border-t border-border align-top">
                  <td className="whitespace-nowrap px-3 py-3 text-muted">{fmtDate(o.paidAt || o.createdAt)}</td>
                  <td className="px-3 py-3 font-bold">{o.code}</td>
                  <td className="px-3 py-3"><p className="font-bold text-ink">{o.name}</p><p className="text-xs text-muted">{o.phone}</p><p className="text-xs font-bold text-primary">{o.book === 'prof' ? 'Профильная математика' : 'Математическая грамотность'}</p></td>
                  <td className="whitespace-nowrap px-3 py-3 font-bold">{fmtMoney(o.amount)}</td>
                  <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${BADGE[o.status]}`}>{LABEL[o.status]}</span>{o.status === 'paid' && o.how && <p className="mt-1 text-xs text-muted">{o.how}</p>}{o.status === 'pending' && o.claimedPaid && <p className="mt-1 text-xs font-bold text-amber-700">нажал «Я оплатил»</p>}{o.status === 'pending' && o.invoiceStatus && <p className="mt-1 text-xs text-muted">счёт: {o.invoiceStatus}</p>}</td>
                  <td className="px-3 py-3 text-xs">{o.status !== 'paid' ? <span className="text-muted">-</span> : o.delivered ? <span className="flex items-center gap-1 font-bold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> отправлено</span> : o.telegram ? <span className="flex items-center gap-1 font-bold text-rose-700"><XCircle className="h-4 w-4" /> не отправилось</span> : <span className="font-bold text-amber-700">ждёт открытия бота</span>}</td>
                  <td className="px-3 py-3"><div className="flex flex-wrap justify-end gap-1.5">
                    {o.status !== 'paid' && <button type="button" disabled={Boolean(busy)} onClick={() => void act(o, 'confirm')} className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60">Подтвердить</button>}
                    {o.status === 'pending' && <button type="button" disabled={Boolean(busy)} onClick={() => void act(o, 'reject')} className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-bold text-muted hover:bg-primary-light disabled:opacity-60">Не оплачено</button>}
                    {o.status === 'paid' && o.telegram && <button type="button" disabled={Boolean(busy)} onClick={() => void act(o, 'resend')} className="flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs font-bold text-primary hover:bg-primary-light disabled:opacity-60"><Send className="h-3.5 w-3.5" /> Выдать снова</button>}
                    {data?.sandbox && o.status === 'pending' && o.invoiceStatus && <button type="button" disabled={Boolean(busy)} onClick={() => void act(o, 'simulate')} className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-100 disabled:opacity-60">Имитировать оплату</button>}
                    {o.receiptUrl && <a href={o.receiptUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-bold text-primary hover:bg-primary-light">Чек</a>}
                  </div></td>
                </tr>))}
              {!rows.length && <tr><td colSpan={7} className="px-3 py-10 text-center text-sm text-muted">{loading ? 'Загрузка…' : data?.orders.length ? 'Ничего не найдено.' : 'Заказов пока нет.'}</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function AdminProducts() {
  const [product, setProduct] = useState<'menu' | 'book'>('menu');
  if (product === 'book') return <BookProduct onBack={() => setProduct('menu')} />;
  return (
    <section className="space-y-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div><h3 className="font-display text-xl font-extrabold">Продукты</h3><p className="mt-1 text-sm text-muted">Платные материалы центра: файлы, оплаты и выдача покупателям.</p></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => setProduct('book')} className="group flex items-center gap-4 rounded-2xl border-2 border-border bg-primary-light/40 p-4 text-left transition hover:border-primary hover:bg-primary-light">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white"><BookOpen className="h-6 w-6" /></span>
          <span className="min-w-0 flex-1"><span className="block font-display text-base font-extrabold text-ink">Пособия ЕНТ 2027 (2 шт.)</span><span className="block text-sm text-muted">Файлы, оплаты, выдача покупателям</span></span>
          <ChevronRight className="h-5 w-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
        </button>
      </div>
    </section>
  );
}
