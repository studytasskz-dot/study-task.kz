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
  const [assignHour, setAssignHour] = useState<number | null>(null);
  const [freeHours, setFreeHours] = useState<number[]>([]);
  const [freeLoading, setFreeLoading] = useState(false);
  const [freeError, setFreeError] = useState('');
  const [saving, setSaving] = useState(false);

  /* свободные часы подгружаем по выбранной дате: только те, где свободны и преподаватель ученика, и сам ученик */
  useEffect(() => {
    if (!assignKey || !assignDate) { setFreeHours([]); return; }
    const item = (data?.items || []).find((entry) => entry.key === assignKey);
    if (!item) return;
    let cancelled = false;
    setFreeLoading(true); setFreeError(''); setAssignHour(null);
    fetch(`/api/admin/makeups/free-hours?studentId=${encodeURIComponent(item.studentId)}&date=${assignDate}`, { credentials: 'same-origin' })
      .then(async (response) => { const result = await response.json().catch(() => null); if (!response.ok) throw new Error(result?.error || 'Не удалось загрузить свободное время.'); return result; })
      .then((result) => { if (cancelled) return; const list: number[] = Array.isArray(result?.free) ? result.free : []; setFreeHours(list); setAssignHour(list[0] ?? null); })
      .catch((reason) => { if (!cancelled) { setFreeHours([]); setFreeError(reason instanceof Error ? reason.message : 'Не удалось загрузить свободное время.'); } })
      .finally(() => { if (!cancelled) setFreeLoading(false); });
    return () => { cancelled = true; };
  }, [assignKey, assignDate, data]);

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
    setBusy(key); if (url === '/api/admin/makeups') setSaving(true); setError(''); setNotice('');
    try {
      const response = await fetch(url, { credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, ...init });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || 'Не удалось выполнить действие.');
      setNotice(done); setEditKey(''); setAssignKey('');
      await load(true);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Не удалось выполнить действие.'); }
    finally { setBusy(''); setSaving(false); }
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
                  {!mk || mk.status === 'cancelled' ? <button type="button" onClick={() => { setAssignKey(assignKey === item.key ? '' : item.key); setAssignDate(todayKey()); setAssignHour(null); setEditKey(''); }} className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-bold text-white shadow hover:bg-primary-dark"><CalendarPlus className="h-4 w-4" />Назначить занятие</button> : null}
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
                  <label className="text-sm font-semibold">Время
                    <select value={assignHour ?? ''} disabled={freeLoading || saving || !freeHours.length} onChange={(e) => setAssignHour(Number(e.target.value))} className="mt-1 block min-w-44 rounded-xl border border-border bg-white px-3 py-2.5 text-sm disabled:opacity-60">
                      {freeLoading ? <option value="">Загрузка…</option> : freeHours.length ? freeHours.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>) : <option value="">Нет свободного времени</option>}
                    </select>
                  </label>
                  <button type="button" disabled={saving || freeLoading || !assignDate || assignHour === null} onClick={() => assignHour !== null && void call(item.key, '/api/admin/makeups', { method: 'POST', body: JSON.stringify({ studentId: item.studentId, sourceDate: item.date, sourceTime: item.time, date: assignDate, hour: assignHour }) }, 'Занятие назначено: оно появилось в расписании преподавателя.')} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-50">{saving ? <span className="inline-flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Назначаем…</span> : 'Назначить'}</button>
                  <button type="button" onClick={() => setAssignKey('')} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-600 ring-1 ring-border">Отмена</button>
                  {freeError && <p className="basis-full text-xs font-semibold text-rose-600">{freeError}</p>}
                  {!freeLoading && !freeError && assignDate && !freeHours.length && <p className="basis-full text-xs font-semibold text-amber-700">На эту дату нет свободного времени у преподавателя или ученика. Выберите другую дату.</p>}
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
