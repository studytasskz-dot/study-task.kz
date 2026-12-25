import { useEffect, useState } from 'react';
import { Banknote, ChevronLeft, ChevronRight } from 'lucide-react';

type RewardLesson = { id: string; date: string; time: string; studentName: string; studentClass: string; trial: boolean; attended: boolean; reason: string; amount: number };
type Reward = { month: string; rate: number; held: number; hours: number; trials: number; amount: number; lessons: RewardLesson[] };

const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const money = (value: number) => `${value.toLocaleString('ru-RU')} ₸`;
const currentMonth = () => new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 7);
const shiftMonth = (month: string, delta: number) => {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
};
const monthTitle = (month: string) => { const [y, m] = month.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };
const dateRu = (key: string) => new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long' }).format(new Date(`${key}T12:00:00Z`));
const timeRange = (time: string) => `${time}–${String(Number(time.slice(0, 2)) + 1).padStart(2, '0')}:${time.slice(3, 5)}`;

export default function TeacherRewardTab() {
  const [month, setMonth] = useState(currentMonth());
  const [data, setData] = useState<Reward | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true); setError('');
    fetch(`/api/teacher/reward?month=${month}`, { credentials: 'same-origin', cache: 'no-store' })
      .then(async (r) => { const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'Не удалось загрузить вознаграждение.'); return d as Reward; })
      .then((d) => { if (alive) setData(d); })
      .catch((e) => { if (alive) setError(e.message || 'Не удалось загрузить вознаграждение.'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [month]);

  const isCurrent = month === currentMonth();
  const rate = data?.rate ?? 2000;

  return (
    <section className="rounded-2xl border border-border bg-white p-5 shadow-sm" aria-labelledby="reward-title">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="reward-title" className="font-display text-lg font-extrabold">Вознаграждение</h2>
          <p className="text-sm text-muted">Каждое проведённое занятие (1 час) — {money(rate)}. Пробный урок — бесплатно.</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Предыдущий месяц" className="rounded-lg border border-border p-2 hover:bg-primary-light"><ChevronLeft className="h-4 w-4" /></button>
          <span className="min-w-[9.5rem] text-center font-bold capitalize">{monthTitle(month)}</span>
          <button type="button" disabled={isCurrent} onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Следующий месяц" className="rounded-lg border border-border p-2 hover:bg-primary-light disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
        </div>
      </div>

      {error && <p role="alert" className="mb-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}
      {loading && !data && !error && <p className="py-10 text-center text-sm text-muted">Загрузка…</p>}

      {data && (
        <div className={loading ? 'opacity-60' : ''}>
          <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-700"><Banknote className="h-4 w-4" />Заработано за {monthTitle(data.month)}</p>
            <p className="text-4xl font-extrabold text-emerald-700">{money(data.amount)}</p>
            <p className="text-sm text-emerald-800">{data.held} × {money(data.rate)}</p>
          </div>
          <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-primary-light p-3"><p className="text-xs font-bold uppercase tracking-wide text-muted">Оплачиваемых занятий</p><p className="mt-1 text-2xl font-extrabold text-emerald-700">{data.held}</p></div>
            <div className="rounded-xl border border-border bg-primary-light p-3"><p className="text-xs font-bold uppercase tracking-wide text-muted">Часов</p><p className="mt-1 text-2xl font-extrabold text-navy">{data.hours}</p></div>
            <div className="rounded-xl border border-border bg-primary-light p-3"><p className="text-xs font-bold uppercase tracking-wide text-muted">Пробных (бесплатно)</p><p className="mt-1 text-2xl font-extrabold text-amber-600">{data.trials}</p></div>
          </div>

          <h3 className="mb-2 font-display text-base font-extrabold">Все занятия за месяц</h3>
          {data.lessons.length ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2.5">Дата и время</th><th className="px-4 py-2.5">Ученик</th><th className="px-4 py-2.5">Статус</th><th className="px-4 py-2.5 text-right">Оплата</th></tr></thead>
                <tbody>
                  {data.lessons.map((l) => (
                    <tr key={l.id} className="border-t border-border">
                      <td className="whitespace-nowrap px-4 py-2.5"><span className="font-bold">{dateRu(l.date)}</span><span className="block text-xs text-muted">{timeRange(l.time)}</span></td>
                      <td className="px-4 py-2.5 font-bold">{l.studentName}{l.studentClass && <span className="ml-2 text-xs font-normal text-muted">{l.studentClass}</span>}{l.trial && <span className="ml-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-700">Пробный</span>}</td>
                      <td className="px-4 py-2.5 text-xs text-muted">{l.attended ? <span className="font-bold text-emerald-700">Проведено</span> : <><span className="font-bold text-slate-600">Отмена</span>{l.reason && <span className="block">{l.reason}</span>}</>}</td>
                      <td className={`whitespace-nowrap px-4 py-2.5 text-right font-bold ${l.trial ? 'text-amber-700' : l.amount ? 'text-emerald-700' : 'text-muted'}`}>{l.trial ? 'Бесплатно' : money(l.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">За этот месяц занятий с отчётами пока нет. Занятие попадает сюда после заполнения отчёта.</p>}
        </div>
      )}
    </section>
  );
}
