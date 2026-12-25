import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Radio } from 'lucide-react';

export type ReportSlot = {
  key: string; subjectId: string; studentName: string; studentClass: string; lessonId: string; date: string; time: string; endsAt: string; current: boolean; trial: boolean; makeup?: boolean;
  test: { id: string; title: string; state: 'completed' | 'pending' | 'missed'; score: number | null; total: number; percent: number | null } | null;
};

export type AbsenceReason = { label: string; counted: boolean };
const dateRu = (key: string) => new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'long' }).format(new Date(`${key}T12:00:00Z`));

function ReportForm({ slot, reasons, onSubmit }: { slot: ReportSlot; reasons: AbsenceReason[]; onSubmit: (body: Record<string, unknown>) => void }) {
  const [attendance, setAttendance] = useState<boolean | null>(null);
  const [reason, setReason] = useState('');
  const [hw, setHw] = useState('');
  const [noHw, setNoHw] = useState(false);
  const [topic, setTopic] = useState('');
  const [next, setNext] = useState('');
  const [manualTest, setManualTest] = useState(!slot.test);
  const [testGrade, setTestGrade] = useState('');
  const [error, setError] = useState('');

  const t = slot.test;
  const trial = slot.trial; // пробный урок: без оценки за Д/З, вместо темы — результаты диагностики
  const topicMax = trial ? 1000 : 200;
  const autoBlocked = attendance === true && !!t && !manualTest && t.state === 'pending'; // тест важен только если ученик был

  /* проверяем все поля сразу на месте, как на сервере; отправка уходит в фон */
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const pct = (v: string) => v.trim() !== '' && /^\d{1,3}$/.test(v.trim()) && Number(v) <= 100;
    if (attendance === null) { setError('Отметьте посещаемость: да или нет.'); return; }
    if (attendance === false) {
      if (!reason) { setError('Выберите причину отсутствия.'); return; }
    } else {
      if (!trial && !noHw && !pct(hw)) { setError('Оценка за Д/З: целое число от 0 до 100 (или отметьте, что Д/З не задавалось).'); return; }
      if (t && !manualTest && t.state === 'pending') { setError('Тест ещё идёт. Дождитесь, пока ученик его сдаст, или отметьте «Оценка за урок» и введите оценку вручную.'); return; }
      if ((manualTest || !t) && (t || testGrade.trim() !== '') && !pct(testGrade)) { setError('Оценка за урок: целое число от 0 до 100.'); return; }
      if (!topic.trim() || topic.trim().length > topicMax) { setError(trial ? 'Результаты диагностики: от 1 до 1000 символов.' : 'Тема урока: от 1 до 200 символов.'); return; }
      if (!next.trim() || next.trim().length > 200) { setError('Д/З на следующее занятие: от 1 до 200 символов (если задания нет, напишите «Нет»).'); return; }
    }
    setError('');
    onSubmit({
      subjectId: slot.subjectId, lessonId: slot.lessonId, date: slot.date, attendance, reason,
      homeworkGrade: trial || noHw ? null : hw === '' ? null : Number(hw), noHomeworkGrade: trial || noHw, topic, nextHomework: next,
      testMode: manualTest ? 'manual' : 'auto', testGrade: testGrade === '' ? null : Number(testGrade),
    });
  };

  const seg = (val: boolean, label: string) => (
    <button type="button" onClick={() => { setAttendance(val); setError(''); }} aria-pressed={attendance === val} className={`rpt-seg ${val ? 'yes' : 'no'} ${attendance === val ? 'on' : ''}`}>{label}</button>
  );

  return (
    <form onSubmit={submit} noValidate className="rpt-form">
      <div className="span2">
        <span className="rpt-label">Посещаемость</span>
        <div className="rpt-seg-row">{seg(true, 'Да, ученик был')}{seg(false, 'Нет, ученика не было')}</div>
      </div>

      {attendance === false && (
        <div className="span2">
          <label className="rpt-label" htmlFor={`reason-${slot.key}`}>Причина отсутствия</label>
          <select id={`reason-${slot.key}`} required value={reason} onChange={(e) => setReason(e.target.value)} className="rpt-field">
            <option value="">Выберите причину</option>
            {reasons.map((r) => <option key={r.label} value={r.label}>{r.label}</option>)}
          </select>
        </div>
      )}

      {attendance === true && <>
        {!trial && <div>
          <label className="rpt-label" htmlFor={`hw-${slot.key}`}>Оценка за Д/З, %</label>
          <input id={`hw-${slot.key}`} type="number" inputMode="numeric" min={0} max={100} step={1} disabled={noHw} required={!noHw} value={hw} onChange={(e) => setHw(e.target.value)} placeholder="от 0 до 100" className="rpt-field" />
          <label className="rpt-check"><input type="checkbox" checked={noHw} onChange={(e) => setNoHw(e.target.checked)} />Д/З не задавалось</label>
        </div>}

        <div>
          <span className="rpt-label">Оценка за тест</span>
          {t && !manualTest ? (
            <p className={`rpt-note ${t.state === 'completed' ? 'ok' : t.state === 'pending' ? 'warn' : 'no'}`}>
              {t.state === 'completed' ? `Подтянется автоматически: ${t.percent}% (${t.score} из ${t.total})` : t.state === 'pending' ? 'Тест ещё идёт. Оценка подтянется после сдачи.' : 'Ученик не сдал тест: будет записано «не сдан».'}
            </p>
          ) : (
            <input type="number" inputMode="numeric" min={0} max={100} step={1} required={!!t} value={testGrade} onChange={(e) => setTestGrade(e.target.value)} placeholder={t ? 'от 0 до 100' : 'от 0 до 100 (необязательно)'} className="rpt-field" aria-label="Оценка за урок, %" />
          )}
          <label className="rpt-check"><input type="checkbox" checked={manualTest} onChange={(e) => setManualTest(e.target.checked)} disabled={!t} />Оценка за урок (ввести вручную, не брать из теста)</label>
        </div>

        <div className="span2">
          <label className="rpt-label" htmlFor={`topic-${slot.key}`}>{trial ? 'Результаты диагностики' : 'Тема урока'}</label>
          {trial
            ? <textarea id={`topic-${slot.key}`} required maxLength={topicMax} rows={3} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Уровень ученика, сильные стороны, пробелы, что выявила диагностика" className="rpt-field" style={{ resize: 'none' }} />
            : <input id={`topic-${slot.key}`} required maxLength={topicMax} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Тема и пройденный материал" className="rpt-field" />}
          <p className="rpt-hint" style={{ textAlign: 'right', marginTop: 4 }}>{topic.length}/{topicMax}</p>
        </div>
        <div className="span2">
          <label className="rpt-label" htmlFor={`next-${slot.key}`}>Д/З на следующее занятие</label>
          <textarea id={`next-${slot.key}`} required maxLength={200} rows={2} value={next} onChange={(e) => setNext(e.target.value)} placeholder="Задание, страницы или номера задач. Если задания нет, напишите «Нет»" className="rpt-field" style={{ resize: 'none' }} />
          <p className="rpt-hint" style={{ textAlign: 'right', marginTop: 4 }}>{next.length}/200</p>
        </div>
      </>}

      {error && <p role="alert" className="rpt-note no span2">{error}</p>}
      {attendance !== null && (
        <div className="span2" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" disabled={autoBlocked} className="rpt-btn">Сохранить отчёт</button>
        </div>
      )}
    </form>
  );
}

export default function TeacherReportsTab({ onCount }: { onCount?: (n: number) => void }) {
  const [slots, setSlots] = useState<ReportSlot[] | null>(null);
  const [reasons, setReasons] = useState<AbsenceReason[]>([]);
  const [error, setError] = useState('');
  const [openKey, setOpenKey] = useState('');
  const [saved, setSaved] = useState('');
  const inflight = useRef(new Set<string>());

  const load = useCallback(async () => {
    try {
      const r = await fetch('/api/teacher/reports', { credentials: 'same-origin', cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Не удалось загрузить отчёты.');
      const list: ReportSlot[] = (d.pending || []).filter((x: ReportSlot) => !inflight.current.has(x.key));
      setSlots(list); setReasons(d.absenceReasons || []); setError('');
      onCount?.(list.length);
    } catch (e) { setError(e instanceof Error ? e.message : 'Не удалось загрузить отчёты.'); }
  }, [onCount]);

  /* отчёт сразу исчезает из списка как заполненный, а на сервер уходит в фоне; при ошибке вернётся с понятным сообщением */
  const send = (slot: ReportSlot, body: Record<string, unknown>) => {
    inflight.current.add(slot.key);
    const left = (slots || []).filter((x) => x.key !== slot.key);
    setSlots(left); onCount?.(left.length);
    setOpenKey(''); setError(''); setSaved(`Отчёт по ученику ${slot.studentName} принят.`);
    void (async () => {
      try {
        const r = await fetch('/api/teacher/reports', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true });
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error || 'Не удалось сохранить отчёт.');
        inflight.current.delete(slot.key);
      } catch (e) {
        inflight.current.delete(slot.key);
        setSaved('');
        setError(`Отчёт по ученику ${slot.studentName} не сохранился: ${e instanceof Error ? e.message : 'ошибка сети'} Заполните его ещё раз.`);
      }
      void load();
    })();
  };
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { if (inflight.current.size) { e.preventDefault(); e.returnValue = ''; } };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);

  useEffect(() => { void load(); const t = window.setInterval(() => void load(), 30000); return () => window.clearInterval(t); }, [load]);

  return (
    <section className="rpt rounded-2xl border border-border bg-white p-5 shadow-sm" aria-labelledby="reports-title">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 id="reports-title" className="font-display text-lg font-extrabold">Отчёты по занятиям</h2>
          <p className="rpt-sub">Отчёт появляется за 5 минут до конца занятия и остаётся здесь, пока вы его не заполните.</p>
        </div>
        <span className="rpt-count">{slots?.length ?? 0}</span>
      </div>

      {saved && <p role="status" className="rpt-note ok mb-3 flex items-center gap-2" style={{ marginBottom: 12 }}><CheckCircle2 className="h-4 w-4" />{saved}</p>}
      {error && <p role="alert" className="rpt-note no" style={{ marginBottom: 12 }}>{error}</p>}
      {!slots && !error && <p className="rpt-empty">Загружаем отчёты…</p>}
      {slots && !slots.length && <p className="rpt-empty">Все отчёты заполнены. Новый появится за 5 минут до конца следующего занятия.</p>}

      <div className="space-y-3">
        {slots?.map((s) => {
          const open = openKey === s.key;
          return (
            <div key={s.key} className={`rpt-item ${s.current ? 'live' : ''}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="rpt-title flex flex-wrap items-center gap-2">
                    {s.studentName}
                    {s.trial && <span className="rpt-pill trial">Пробный</span>}{s.makeup && <span className="rpt-pill trial">Отработка</span>}
                    {s.current ? <span className="rpt-pill live"><Radio className="h-3 w-3" />Занятие идёт</span> : <span className="rpt-pill miss">Не заполнен</span>}
                  </p>
                  <p className="rpt-sub">{s.studentClass || 'Класс не указан'} · {dateRu(s.date)}, {s.time}–{String(Number(s.time.slice(0, 2)) + 1).padStart(2, '0')}:00{s.test ? ` · тест: ${s.test.state === 'completed' ? `${s.test.percent}%` : s.test.state === 'pending' ? 'идёт' : 'не сдан'}` : ''}</p>
                </div>
                <button type="button" onClick={() => { setOpenKey(open ? '' : s.key); setSaved(''); }} aria-expanded={open} className="rpt-btn"><ClipboardCheck className="h-4 w-4" />{open ? 'Свернуть' : 'Заполнить отчёт'}</button>
              </div>
              {open && <ReportForm slot={s} reasons={reasons} onSubmit={(body) => send(s, body)} />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
