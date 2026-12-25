import { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CalendarPlus, CheckCircle2, Pencil, RefreshCw, X } from 'lucide-react';

/* Админка → «Отменённые занятия»: все отмены, которые отметил преподаватель. Можно сменить причину (уважительная ↔ неуважительная)
   и назначить отработку. Красным отмечены неуважительные отмены, по которым занятие ещё не назначено. */
type Reason = { label: string; unexcused: boolean };
type Makeup = { id: string; date: string; hour: number; status: 'scheduled' | 'done' | 'cancelled'; attended: boolean | null };
type Item = { key: string; studentId: string; studentName: string; studentClass: string; teacherId: string; teacherName: string; date: string; time: string; reason: string; unexcused: boolean; onVacation: boolean; makeup: Makeup | null; urgent: boolean };
type Payload = { items: Item[]; urgent: number; reasons: Reason[] };

const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const WEEKDAYS = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const dateRu = (key: string) => { const d = new Date(`${key}T12:00:00+05:00`); return Number.isNaN(d.getTime()) ? key : `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${WEEKDAYS[d.getUTCDay()]}`; };
const todayKey = () => new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10);
const hourLabel = (hour: number) => `${String(hour).padStart(2, '0')}:00–${String(hour + 1).padStart(2, '0')}:00`;
const HOURS = Array.from({ length: 14 }, (_, i) => i + 8);

type Filter = 'all' | 'urgent' | 'unexcused' | 'excused';

export default function AdminCancelledLessons({ onCount }: { onCount?: (urgent: number) => void }) {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>('all');
  const [busy, setBusy] = useState('');
  const [editKey, setEditKey] = useState('');
  const [editReason, setEditReason] = useState('');
  const [assignKey, setAssignKey] = useState('');
  const [assignDate, setAssignDate] = useState('');
  const [assignHour, setAssignHour] = useState(16);

  const load = useCallback(async (fresh = false) => {
    try {
      const response = await fetch(`/api/admin/cancelled-lessons${fresh ? '?fresh=1' : ''}`, { credentials: 'same-origin' });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || 'Не удалось загрузить отменённые занятия.');
      setData(result as Payload); onCount?.((result as Payload).urgent); setError('');
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Не удалось загрузить отменённые занятия.'); }
    finally { setLoading(false); }
  }, [onCount]);
  useEffect(() => { void load(true); }, [load]);

  const call = async (key: string, url: string, init: RequestInit, done: string) => {
    setBusy(key); setError(''); setNotice('');
    try {
      const response = await fetch(url, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, ...init });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || 'Не удалось выполнить действие.');
      setNotice(done); setEditKey(''); setAssignKey('');
      await load(true);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Не удалось выполнить действие.'); }
    finally { setBusy(''); }
  };

  const items = data?.items || [];
  const counts = useMemo(() => ({ all: items.length, urgent: items.filter((i) => i.urgent).length, unexcused: items.filter((i) => i.unexcused).length, excused: items.filter((i) => !i.unexcused).length }), [items]);
  const shown = items.filter((i) => filter === 'all' || (filter === 'urgent' ? i.urgent : filter === 'unexcused' ? i.unexcused : !i.unexcused));
  const tabs: [Filter, string][] = [['all', 'Все'], ['urgent', 'Требуют внимания'], ['unexcused', 'Неуважительные'], ['excused', 'Уважительные']];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">{tabs.map(([id, label]) => <button key={id} type="button" onClick={() => setFilter(id)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${filter === id ? 'bg-primary text-white shadow' : 'bg-white text-slate-700 ring-1 ring-border hover:bg-primary-light'}`}>{label}<span className={`rounded-full px-2 py-0.5 text-xs ${id === 'urgent' && counts.urgent ? 'bg-rose-600 text-white' : filter === id ? 'bg-white/25 text-white' : 'bg-slate-100 text-slate-600'}`}>{counts[id]}</span></button>)}</div>
        <button type="button" onClick={() => { setLoading(true); void load(true); }} className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-bold text-primary ring-1 ring-border hover:bg-primary-light"><RefreshCw className="h-4 w-4" />Обновить</button>
      </div>
      <p className="text-sm text-muted">Последние 90 дней. Уважительная причина: занятие не списывается из оплаты. Неуважительная: занятие считается проведённым, его можно отработать отдельным занятием.</p>
      {error && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">{notice}</p>}
      {loading ? <p className="py-16 text-center text-sm text-muted">Загружаем список…</p> : shown.length ? (
        <ul className="space-y-3">{shown.map((item) => {
          const mk = item.makeup;
          return (
            <li key={item.key} className={`rounded-2xl border bg-white p-4 shadow-sm ${item.urgent ? 'border-rose-300 ring-1 ring-rose-200' : 'border-border'}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 font-bold">
                    {item.urgent && <span className="relative flex h-2.5 w-2.5" aria-label="Требует внимания"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-70" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-600" /></span>}
                    {item.studentName}
                    <span className="text-sm font-semibold text-muted">{item.studentClass || ''}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${item.unexcused ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>{item.unexcused ? 'Неуважительная' : 'Уважительная'}</span>
                    {item.onVacation && <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-600">На каникулах</span>}
                  </p>
                  <p className="mt-1 text-sm text-muted">{dateRu(item.date)}, {item.time}–{String(Number(item.time.slice(0, 2)) + 1).padStart(2, '0')}:00{item.teacherName ? ` · ${item.teacherName}` : ''}</p>
                  <p className="mt-1 text-sm"><span className="text-muted">Причина:</span> <span className="font-semibold">{item.reason || '—'}</span></p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => { setEditKey(editKey === item.key ? '' : item.key); setEditReason(item.reason); setAssignKey(''); }} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-700 ring-1 ring-border hover:bg-primary-light"><Pencil className="h-4 w-4" />Изменить причину</button>
                  <button type="button" disabled={busy === item.key} onClick={() => { if (window.confirm(`Списать занятие ${item.studentName} (${dateRu(item.date)}, ${item.time})? Оно будет засчитано как проведённое и уйдёт из списка.`)) void call(item.key, '/api/admin/cancelled-lessons/write-off', { method: 'POST', body: JSON.stringify({ studentId: item.studentId, date: item.date, time: item.time }) }, 'Занятие списано.'); }} className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50">Списать занятие</button>
                  {!mk || mk.status === 'cancelled' ? <button type="button" onClick={() => { setAssignKey(assignKey === item.key ? '' : item.key); setAssignDate(todayKey()); setAssignHour(16); setEditKey(''); }} className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-bold text-white shadow hover:bg-primary-dark"><CalendarPlus className="h-4 w-4" />Назначить занятие</button> : null}
                </div>
              </div>

              {mk && mk.status !== 'cancelled' && (
                <div className={`mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl p-3 text-sm ${mk.status === 'done' ? (mk.attended ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800') : 'bg-blue-50 text-blue-800'}`}>
                  <span className="inline-flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4" />{mk.status === 'done' ? (mk.attended ? 'Отработка проведена' : 'Отработка: ученика не было') : 'Отработка назначена'} · {dateRu(mk.date)}, {hourLabel(mk.hour)}</span>
                  {mk.status === 'scheduled' && <button type="button" disabled={busy === mk.id} onClick={() => void call(mk.id, `/api/admin/makeups/${mk.id}`, { method: 'DELETE' }, 'Назначение отменено.')} className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-rose-600 ring-1 ring-rose-200 hover:bg-rose-50"><X className="h-3.5 w-3.5" />Отменить назначение</button>}
                </div>
              )}

              {editKey === item.key && data && (
                <div className="mt-3 flex flex-wrap items-end gap-3 rounded-xl bg-primary-light p-3">
                  <label className="min-w-64 flex-1 text-sm font-semibold">Причина отмены
                    <select value={editReason} onChange={(e) => setEditReason(e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm">
                      {!data.reasons.some((r) => r.label === editReason) && <option value={editReason}>{editReason || 'Выберите причину'}</option>}
                      <optgroup label="Уважительные (не списывается)">{data.reasons.filter((r) => !r.unexcused).map((r) => <option key={r.label} value={r.label}>{r.label}</option>)}</optgroup>
                      <optgroup label="Неуважительные (списывается)">{data.reasons.filter((r) => r.unexcused).map((r) => <option key={r.label} value={r.label}>{r.label}</option>)}</optgroup>
                    </select>
                  </label>
                  <button type="button" disabled={busy === item.key || !data.reasons.some((r) => r.label === editReason)} onClick={() => void call(item.key, '/api/admin/cancelled-lessons/reason', { method: 'PUT', body: JSON.stringify({ studentId: item.studentId, date: item.date, time: item.time, reason: editReason }) }, 'Причина изменена.')} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">Сохранить</button>
                  <button type="button" onClick={() => setEditKey('')} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-600 ring-1 ring-border">Отмена</button>
                </div>
              )}

              {assignKey === item.key && (
                <div className="mt-3 flex flex-wrap items-end gap-3 rounded-xl bg-primary-light p-3">
                  <label className="text-sm font-semibold">Дата<input type="date" min={todayKey()} value={assignDate} onChange={(e) => setAssignDate(e.target.value)} className="mt-1 block rounded-xl border border-border bg-white px-3 py-2.5 text-sm" /></label>
                  <label className="text-sm font-semibold">Время<select value={assignHour} onChange={(e) => setAssignHour(Number(e.target.value))} className="mt-1 block rounded-xl border border-border bg-white px-3 py-2.5 text-sm">{HOURS.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</select></label>
                  <button type="button" disabled={busy === item.key || !assignDate} onClick={() => void call(item.key, '/api/admin/makeups', { method: 'POST', body: JSON.stringify({ studentId: item.studentId, sourceDate: item.date, sourceTime: item.time, date: assignDate, hour: assignHour }) }, 'Занятие назначено: оно появилось в расписании преподавателя.')} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">Назначить</button>
                  <button type="button" onClick={() => setAssignKey('')} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-600 ring-1 ring-border">Отмена</button>
                  <p className="basis-full text-xs text-muted">{item.unexcused ? 'Исходное занятие уже списано, отработка оплачиваться дополнительно не будет.' : 'Отработка засчитается как проведённое занятие, так как исходное не списывалось.'}</p>
                </div>
              )}
            </li>
          );
        })}</ul>
      ) : <div className="rounded-2xl border border-dashed border-border bg-white py-16 text-center text-sm text-muted"><AlertTriangle className="mx-auto mb-2 h-6 w-6 text-muted/50" />Отменённых занятий нет.</div>}
    </section>
  );
}
