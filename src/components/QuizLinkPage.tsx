import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Eye, Lock } from 'lucide-react';
import MathText, { QuestionFigure } from '../shared/MathText';
import { TestExplanationModal, type AnswerValue, type ReviewQuestion } from '../shared/quizReview';

/* Страница прохождения теста по личной ссылке /quiz/<ученик>/<тест>/<подпись>.
   Входить не нужно: ссылка выдана конкретному ученику, результат засчитывается ему. */

type LinkTest = {
  title: string; studentName: string; kind: 'quiz' | 'lesson_quiz'; state: 'open' | 'upcoming' | 'expired' | 'completed' | 'skipped';
  availableAt: string | null; deadlineAt: string | null; durationMinutes: number; serverNow: number;
  questions?: ReviewQuestion[]; score?: number; total?: number; submittedAt?: string; answers?: AnswerValue[];
};
type Done = { score: number; total: number; review: ReviewQuestion[]; answers: AnswerValue[] };

const TZ = 'Asia/Almaty';
const dayKey = (d: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
const clock = (d: Date) => new Intl.DateTimeFormat('ru-RU', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(d);

/** «сегодня, 20:10» / «завтра, 18:00» / «3 декабря, 20:10» */
export function formatDeadline(iso: string, now = new Date()): string {
  const d = new Date(iso);
  const tomorrow = new Date(now.getTime() + 86400000);
  const k = dayKey(d);
  const label = k === dayKey(now) ? 'сегодня' : k === dayKey(tomorrow) ? 'завтра' : new Intl.DateTimeFormat('ru-RU', { timeZone: TZ, day: 'numeric', month: 'long' }).format(d);
  return `${label}, ${clock(d)}`;
}

const plural = (n: number, one: string, few: string, many: string) => { const m = n % 100, k = n % 10; return m > 10 && m < 20 ? many : k === 1 ? one : k >= 2 && k <= 4 ? few : many; };

/** Дедлайн для показа: больше 30 минут — дата и время; меньше 30 — минуты; меньше 5 — минуты и секунды. */
export function describeRemaining(deadlineMs: number, nowMs: number): { text: string; tone: 'calm' | 'warn' | 'danger' | 'over' } {
  const left = deadlineMs - nowMs;
  if (left <= 0) return { text: 'Время вышло', tone: 'over' };
  if (left > 30 * 60000) return { text: `Дедлайн: ${formatDeadline(new Date(deadlineMs).toISOString(), new Date(nowMs))}`, tone: 'calm' };
  if (left > 5 * 60000) { const m = Math.ceil(left / 60000); return { text: `Осталось ${m} ${plural(m, 'минута', 'минуты', 'минут')}`, tone: 'warn' }; }
  const total = Math.ceil(left / 1000); const m = Math.floor(total / 60), s = total % 60;
  return { text: `Осталось ${m} мин ${String(s).padStart(2, '0')} с`, tone: 'danger' };
}

const TONE: Record<string, string> = {
  calm: 'border-border bg-white text-slate-800',
  warn: 'border-amber-300 bg-amber-50 text-amber-900',
  danger: 'border-rose-300 bg-rose-50 text-rose-700',
  over: 'border-rose-300 bg-rose-100 text-rose-800',
};

export default function QuizLinkPage() {
  const parts = window.location.pathname.split('/').filter(Boolean); // ['quiz', storeId, testId, sig]
  const base = `/api/quiz-link/${encodeURIComponent(parts[1] || '')}/${encodeURIComponent(parts[2] || '')}/${encodeURIComponent(parts[3] || '')}`;
  const [test, setTest] = useState<LinkTest | null>(null);
  const [error, setError] = useState('');
  const [offset, setOffset] = useState(0); // серверное время минус локальное
  const [now, setNow] = useState(() => Date.now());
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<number[][]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [review, setReview] = useState(false);
  const loaded = useRef(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch(base, { cache: 'no-store' });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Не удалось открыть тест.');
      const t = d as LinkTest;
      setOffset(t.serverNow - Date.now());
      const n = (t.questions || []).length;
      setAnswers((prev) => (prev.length === n && n > 0 ? prev : Array.from({ length: n }, () => [])));
      setTest(t);
      setError('');
    } catch (e) { setError(e instanceof Error ? e.message : 'Не удалось открыть тест.'); }
    loaded.current = true;
  }, [base]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(t); }, []);

  const serverNow = now + offset;
  const deadlineMs = test?.deadlineAt ? Date.parse(test.deadlineAt) : NaN;
  const availableMs = test?.availableAt ? Date.parse(test.availableAt) : NaN;
  const timeUp = test?.state === 'open' && Number.isFinite(deadlineMs) && serverNow >= deadlineMs;

  // тест ещё не открыт: как только время пришло — подгружаем вопросы
  useEffect(() => {
    if (test?.state === 'upcoming' && Number.isFinite(availableMs) && serverNow >= availableMs) void load();
  }, [test?.state, availableMs, serverNow, load]);

  const remaining = useMemo(() => (Number.isFinite(deadlineMs) ? describeRemaining(deadlineMs, serverNow) : null), [deadlineMs, serverNow]);

  const questions = test?.questions || [];
  const need = (idx: number) => questions[idx]?.pick || 1;
  const answered = (idx: number) => (answers[idx]?.length || 0) === need(idx);
  const pick = (k: number) => setAnswers((all) => all.map((cur, idx) => {
    if (idx !== i) return cur;
    const n = need(idx);
    if (n === 1) return [k];
    if (cur.includes(k)) return cur.filter((v) => v !== k);
    return cur.length >= n ? [...cur.slice(1), k] : [...cur, k];
  }));

  const finish = async () => {
    setBusy(true); setError('');
    try {
      const body = answers.map((a, idx) => (need(idx) > 1 ? a : a[0]));
      const r = await fetch(`${base}/submit`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: body }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Не удалось отправить ответы.');
      setDone({ score: d.score, total: d.total, review: d.review || [], answers: d.answers || [] });
    } catch (e) { setError(e instanceof Error ? e.message : 'Не удалось отправить ответы.'); }
    finally { setBusy(false); }
  };

  const shell = (children: React.ReactNode) => (
    <main className="min-h-[100dvh] bg-bg px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-2xl">
        <header className="mb-4 flex items-center gap-3">
          <img src="/static/ST.webp" alt="Study Task" className="h-10 w-10 rounded-xl object-contain" />
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Study Task · тест</p>
            {test && <h1 className="truncate font-display text-lg font-extrabold leading-tight sm:text-xl">{test.title}</h1>}
          </div>
        </header>
        {children}
      </div>
    </main>
  );

  if (!test) {
    return shell(error
      ? <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-semibold text-rose-700">{error}</p>
      : <p className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted">Открываем тест…</p>);
  }

  const deadlineBox = remaining && test.state !== 'completed' && (
    <div className={`mb-4 flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-extrabold ${TONE[timeUp ? 'over' : remaining.tone]}`} role="timer" aria-live={remaining.tone === 'danger' ? 'off' : 'polite'}>
      <Clock className="h-5 w-5 shrink-0" />
      <span>{timeUp ? 'Время вышло' : remaining.text}</span>
      {test.deadlineAt && remaining.tone !== 'calm' && !timeUp && <span className="ml-auto text-xs font-semibold opacity-80">до {clock(new Date(test.deadlineAt))}</span>}
    </div>
  );

  // результат (только что сдан или сдан ранее)
  if (done || test.state === 'completed') {
    const score = done ? done.score : test.score ?? 0;
    const total = done ? done.total : test.total ?? questions.length;
    const rq = done ? done.review : questions;
    const ra = done ? done.answers : test.answers;
    const pct = total ? Math.round((score / total) * 100) : 0;
    return shell(<>
      <section className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-3 font-display text-2xl font-extrabold">{done ? 'Тест сдан!' : 'Этот тест уже пройден'}</h2>
        {test.studentName && <p className="mt-1 text-sm text-muted">{test.studentName}</p>}
        <p className="mt-4 font-display text-5xl font-extrabold text-primary">{pct}%</p>
        <p className="mt-1 text-sm font-semibold text-muted">Верных ответов: {score} из {total}</p>
        {test.submittedAt && !done && <p className="mt-1 text-xs text-muted">Сдан {formatDeadline(test.submittedAt)}</p>}
        {rq.length > 0 && <button type="button" onClick={() => setReview(true)} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark"><Eye className="h-4 w-4" />Разбор ответов</button>}
      </section>
      {review && <TestExplanationModal title={test.title} questions={rq} answers={ra} onClose={() => setReview(false)} />}
    </>);
  }

  if (test.state === 'upcoming') {
    const left = Number.isFinite(availableMs) ? availableMs - serverNow : 0;
    return shell(<section className="rounded-2xl border border-border bg-white p-8 text-center shadow-sm">
      <Lock className="mx-auto h-10 w-10 text-primary" />
      <h2 className="mt-3 font-display text-xl font-extrabold">Тест ещё не открылся</h2>
      {test.availableAt && <p className="mt-2 text-sm text-muted">Откроется {formatDeadline(test.availableAt, new Date(serverNow))}{left > 0 && left < 30 * 60000 ? ` · через ${Math.max(1, Math.ceil(left / 60000))} мин` : ''}.</p>}
      {test.deadlineAt && <p className="mt-1 text-sm text-muted">Сдать можно до {formatDeadline(test.deadlineAt, new Date(serverNow))}.</p>}
      <button type="button" onClick={() => void load()} className="mt-5 rounded-xl border border-border px-5 py-2.5 text-sm font-bold text-muted hover:bg-primary-light">Обновить</button>
    </section>);
  }

  if (test.state === 'expired' || timeUp) {
    return shell(<section className="rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
      <Lock className="mx-auto h-10 w-10 text-rose-600" />
      <h2 className="mt-3 font-display text-xl font-extrabold">Срок сдачи теста истёк</h2>
      {test.deadlineAt && <p className="mt-2 text-sm text-muted">Дедлайн был {formatDeadline(test.deadlineAt, new Date(serverNow))}. Обратитесь к преподавателю.</p>}
    </section>);
  }

  if (!questions.length) return shell(<p className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted">Тест недоступен.</p>);

  const q = questions[i];
  const total = questions.length;
  const allDone = questions.every((_, idx) => answered(idx));
  return shell(<>
    {deadlineBox}
    {test.studentName && <p className="mb-3 text-sm text-muted">Проходит: <b className="text-slate-800">{test.studentName}</b></p>}
    <div className="mb-3 flex items-center gap-3">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-primary-light"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((i + (answered(i) ? 1 : 0)) / total) * 100}%` }} /></div>
      <span className="text-sm font-extrabold text-primary">{i + 1}/{total}</span>
    </div>
    <section key={i} className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <h2 className="whitespace-pre-wrap font-display text-xl font-bold leading-snug sm:text-2xl"><MathText text={q.question} /></h2>
      <QuestionFigure figure={q.figure} />
      {need(i) > 1 && <p className="mt-3 text-sm font-bold text-primary">Выберите {need(i)} ответа · выбрано {answers[i]?.length || 0}</p>}
      <div className="mt-4 space-y-2.5">
        {q.choices.map((c, k) => {
          const on = answers[i]?.includes(k);
          return (
            <button key={k} type="button" onClick={() => pick(k)} aria-pressed={on}
              className={`flex w-full items-start gap-3 rounded-xl border-2 px-4 py-3 text-left transition ${on ? 'border-primary bg-primary-light' : 'border-border bg-white hover:border-primary/50'}`}>
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm font-extrabold ${on ? 'bg-primary text-white' : 'bg-slate-100 text-muted'}`}>{'АБВГДЕ'[k]}</span>
              <span className="min-w-0 pt-0.5"><MathText text={c} /></span>
            </button>
          );
        })}
      </div>
    </section>
    {error && <p role="alert" className="mt-3 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}
    <div className="mt-4 flex gap-2">
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} aria-label="Назад" className="grid h-12 w-14 place-items-center rounded-xl border border-border bg-white text-muted hover:bg-primary-light disabled:opacity-40"><ArrowLeft className="h-5 w-5" /></button>
      {i < total - 1
        ? <button type="button" disabled={!answered(i)} onClick={() => setI(i + 1)} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary font-display text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-40">Дальше<ArrowRight className="h-4 w-4" /></button>
        : <button type="button" disabled={busy || !allDone} onClick={() => void finish()} className="h-12 flex-1 rounded-xl bg-emerald-600 font-display text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-40">{busy ? 'Отправляем…' : 'Завершить тест'}</button>}
    </div>
    {i === total - 1 && !allDone && <p className="mt-2 text-center text-xs text-muted">Ответьте на все вопросы: вернитесь назад к пропущенным.</p>}
  </>);
}
