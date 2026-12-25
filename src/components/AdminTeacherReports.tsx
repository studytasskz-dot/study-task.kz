import React, { useEffect, useMemo, useState } from 'react';

type Person = { id: string; role: string; firstName: string; lastName: string; studentClass?: string; teacherId?: string; status?: string };
type Entry = { id: string; date: string; time: string; attendance?: boolean; attendanceReason?: string; counted?: boolean; homeworkGrade?: string; topic?: string; nextHomework?: string; testGrade?: string; testSource?: string; reported?: boolean };
type Pending = { key: string; date: string; time: string; current: boolean };
type Summary = Record<string, { unfilled: number; byStudent: Record<string, number> }>;

const dateRu = (key: string) => key.split('-').reverse().join('.');
const select = 'rpt-field';

export default function AdminTeacherReports({ accounts }: { accounts: Person[] }) {
  const teachers = useMemo(() => accounts.filter((a) => a.role === 'teacher').sort((a, b) => `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`, 'ru')), [accounts]);
  const [teacherId, setTeacherId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [summary, setSummary] = useState<Summary>({});
  const [entries, setEntries] = useState<Entry[]>([]);
  const [pending, setPending] = useState<Pending[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const students = useMemo(() => accounts.filter((a) => a.role === 'student' && a.teacherId === teacherId && a.status !== 'withdrawn').sort((a, b) => `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`, 'ru')), [accounts, teacherId]);

  useEffect(() => {
    let alive = true;
    fetch('/api/admin/teacher-reports/summary', { credentials: 'same-origin' })
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => { if (alive && ok) setSummary(d.summary || {}); })
      .catch(() => undefined);
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!studentId) { setEntries([]); setPending([]); return; }
    let alive = true; setLoading(true); setError('');
    fetch(`/api/admin/teacher-reports/${encodeURIComponent(studentId)}`, { credentials: 'same-origin' })
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => { if (!alive) return; if (!ok) throw new Error(d.error || 'Не удалось загрузить отчёты.'); setEntries(d.entries || []); setPending(d.pending || []); })
      .catch((e) => { if (alive) setError(e instanceof Error ? e.message : 'Не удалось загрузить отчёты.'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [studentId]);

  const student = students.find((s) => s.id === studentId);

  return (
    <section className="rpt space-y-4" aria-labelledby="admin-reports-title">
      <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <h2 id="admin-reports-title" className="font-display text-lg font-extrabold">Отчёты преподавателей</h2>
        <p className="rpt-sub mb-4">Выберите преподавателя, затем ученика: ниже таблица всех отчётов по занятиям.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-bold"><span className="rpt-label">Преподаватель</span>
            <select value={teacherId} onChange={(e) => { setTeacherId(e.target.value); setStudentId(''); }} className={select}>
              <option value="">Выберите преподавателя</option>
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.firstName} {t.lastName}{summary[t.id]?.unfilled ? ` · не заполнено: ${summary[t.id].unfilled}` : ''}</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold"><span className="rpt-label">Ученик</span>
            <select value={studentId} disabled={!teacherId} onChange={(e) => setStudentId(e.target.value)} className={select}>
              <option value="">{teacherId ? (students.length ? 'Выберите ученика' : 'У преподавателя нет учеников') : 'Сначала выберите преподавателя'}</option>
              {students.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}{s.studentClass ? ` · ${s.studentClass}` : ''}{summary[teacherId]?.byStudent?.[s.id] ? ` · не заполнено: ${summary[teacherId].byStudent[s.id]}` : ''}</option>)}
            </select>
          </label>
        </div>
      </div>

      {error && <p role="alert" className="rpt-note no">{error}</p>}

      {studentId && (
        <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold">{student ? `${student.firstName} ${student.lastName}` : 'Ученик'}{student?.studentClass ? ` · ${student.studentClass}` : ''}</h3>
            <span className="flex gap-2 text-xs font-bold">
              <span className="rpt-pill done">Заполнено: {entries.length}</span>
              {pending.length > 0 && <span className="rpt-pill miss">Не заполнено: {pending.length}</span>}
            </span>
          </div>
          {loading ? <p className="rpt-empty">Загружаем отчёты…</p> : !entries.length && !pending.length ? <p className="rpt-empty">Отчётов по этому ученику пока нет.</p> : (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="rpt-table">
                <thead>
                  <tr><th>Дата</th><th>Время</th><th>Посещаемость</th><th>Причина отсутствия</th><th>Оценка за Д/З</th><th>Тема урока</th><th>Д/З на следующее</th><th>Оценка за тест</th><th>Урок</th><th>Статус</th></tr>
                </thead>
                <tbody>
                  {pending.map((p) => (
                    <tr key={p.key} className="pending">
                      <td className="whitespace-nowrap">{dateRu(p.date)}</td><td className="whitespace-nowrap">{p.time}</td>
                      <td colSpan={7} style={{ color: 'var(--r-muted)' }}>Преподаватель ещё не заполнил отчёт</td>
                      <td><span className={`rpt-pill ${p.current ? 'live' : 'miss'}`}>{p.current ? 'Идёт занятие' : 'Не заполнен'}</span></td>
                    </tr>
                  ))}
                  {entries.map((e) => {
                    const counted = e.counted === undefined ? e.attendance !== false : e.counted;
                    return (
                      <tr key={e.id}>
                        <td className="whitespace-nowrap">{dateRu(e.date)}</td><td className="whitespace-nowrap">{e.time}</td>
                        <td>{e.attendance === undefined ? '—' : e.attendance ? <span className="yes">Да</span> : <span className="no">Нет</span>}</td>
                        <td style={{ maxWidth: 224 }}>{e.attendance === false ? e.attendanceReason || 'Не указана' : '—'}</td>
                        <td className="whitespace-nowrap">{e.homeworkGrade || '—'}</td>
                        <td style={{ maxWidth: 224, whiteSpace: 'pre-wrap' }}>{e.topic || '—'}</td>
                        <td style={{ maxWidth: 256, whiteSpace: 'pre-wrap' }}>{e.nextHomework || '—'}</td>
                        <td className="whitespace-nowrap">{e.testGrade || '—'}{e.testGrade && e.testSource === 'auto' ? <span className="rpt-tag">авто</span> : e.testGrade && e.testSource === 'manual' ? <span className="rpt-tag">вручную</span> : null}</td>
                        <td>{counted ? <span className="rpt-pill done">Засчитан</span> : <span className="rpt-pill trial">Не засчитан</span>}</td>
                        <td><span className="rpt-pill done">Заполнен</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
