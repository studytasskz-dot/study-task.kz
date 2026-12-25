import { useEffect, useState } from 'react';
import { Banknote, ChevronLeft, ChevronRight, X } from 'lucide-react';

type Payroll = {
  teacher: { id: string; name: string }; month: string; rate: number;
  activeStudents: number; withdrawnThisMonth: number; withdrawnTotal: number;
  held: number; hours: number; cancelled: number; amount: number;
  students: { id: string; name: string; studentClass: string; withdrawn: boolean; held: number; cancelled: number; amount: number }[];
};

const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
const money = (value: number) => `${value.toLocaleString('ru-RU')} ₸`;
const currentMonth = () => new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 7);
const shiftMonth = (month: string, delta: number) => {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
};
const monthTitle = (month: string) => { const [y, m] = month.split('-').map(Number); return `${MONTHS[m - 1]} ${y}`; };

export default function AdminTeacherPayroll({ teacherId, teacherName, onClose }: { teacherId: string; teacherName: string; onClose: () => void }) {
  const [month, setMonth] = useState(currentMonth());
  const [data, setData] = useState<Payroll | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true); setError('');
    fetch(`/api/admin/teacher-payroll/${encodeURIComponent(teacherId)}?month=${month}`, { credentials: 'same-origin' })
      .then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Ошибка загрузки'); return d as Payroll; })
      .then((d) => { if (alive) setData(d); })
      .catch((e) => { if (alive) setError(e.message || 'Ошибка загрузки'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [teacherId, month]);

  const isCurrent = month === currentMonth();
  const stat = (label: string, value: string | number, tone = 'text-navy') => (
    <div className="rounded-xl border border-border bg-primary-light p-3"><p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p><p className={`mt-1 text-2xl font-extrabold ${tone}`}>{value}</p></div>
  );

  return (
    <div className="admin-modal fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" className="admin-card my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-white p-5 shadow-2xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3"><span className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700"><Banknote className="h-5 w-5" /></span><div><h2 className="font-display text-xl font-extrabold">{teacherName}</h2><p className="text-sm text-muted">Нагрузка и зарплата · ставка {money(data?.rate ?? 2000)} за занятие</p></div></div>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="rounded-lg border border-border p-2 text-muted hover:bg-primary-light"><X className="h-4 w-4" /></button>
        </div>
        <div className="mb-4 flex items-center justify-center gap-3">
          <button type="button" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Предыдущий месяц" className="rounded-lg border border-border p-2 hover:bg-primary-light"><ChevronLeft className="h-4 w-4" /></button>
          <span className="min-w-[10rem] text-center font-bold capitalize">{monthTitle(month)}</span>
          <button type="button" disabled={isCurrent} onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Следующий месяц" className="rounded-lg border border-border p-2 hover:bg-primary-light disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
        </div>
        {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</p>}
        {loading && !data && <p className="py-10 text-center text-sm text-muted">Загрузка…</p>}
        {data && (
          <div className={loading ? 'opacity-60' : ''}>
            <div className="mb-4 rounded-2xl bg-emerald-50 p-4 text-center"><p className="text-xs font-bold uppercase tracking-wide text-emerald-700">К выплате за {monthTitle(data.month)}</p><p className="text-4xl font-extrabold text-emerald-700">{money(data.amount)}</p><p className="text-sm text-emerald-800">{data.held} × {money(data.rate)}</p></div>
            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stat('Учеников', data.activeStudents)}
              {stat('Часов проведено', data.hours, 'text-emerald-700')}
              {stat('Отмен', data.cancelled, data.cancelled ? 'text-amber-600' : 'text-navy')}
              {stat('Выбыло', data.withdrawnThisMonth, data.withdrawnThisMonth ? 'text-red-600' : 'text-navy')}
            </div>
            <p className="mb-2 text-xs text-muted">Выбыло — за выбранный месяц; всего выбывших учеников у преподавателя: {data.withdrawnTotal}. 1 занятие = 1 час. Пробные уроки не учитываются.</p>
            {data.students.length ? (
              <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[480px] border-collapse text-left text-sm"><thead className="bg-primary-light text-xs uppercase tracking-wide text-muted"><tr><th className="px-4 py-2.5">Ученик</th><th className="px-4 py-2.5 text-center">Проведено</th><th className="px-4 py-2.5 text-center">Отмен</th><th className="px-4 py-2.5 text-right">Сумма</th></tr></thead><tbody>
                {data.students.map((s) => (<tr key={s.id} className="border-t border-border"><td className="px-4 py-2.5 font-bold">{s.name}{s.studentClass && <span className="ml-2 text-xs font-normal text-muted">{s.studentClass}</span>}{s.withdrawn && <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600">выбыл</span>}</td><td className="px-4 py-2.5 text-center">{s.held}</td><td className="px-4 py-2.5 text-center">{s.cancelled}</td><td className="px-4 py-2.5 text-right font-bold">{money(s.amount)}</td></tr>))}
              </tbody></table></div>
            ) : <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted">У преподавателя нет учеников.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
