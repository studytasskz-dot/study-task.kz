import { ReactNode, useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronRight, Delete, KeyRound, Lock, RotateCcw, Sparkles, Trophy, X } from 'lucide-react';
import '../landing/landing.css';

/* Кабинет участника пособия «10 из 10: Математическая грамотность» — Telegram Mini App (/book-app).
   Вход по подписи Telegram (initData), тесты проходятся внутри Telegram: каждый раз 10 случайных заданий из банка темы. */
type Step = { prev: number | null; scoreOk: boolean; codeOk: boolean; codeLen: number; canEnterCode: boolean };
type TestInfo = { n: number; kind: 'topic' | 'section' | 'final'; size?: number; tag: string; label: string; title: string; short: string; state: 'open' | 'passed' | 'locked' | 'soon'; best: number; attempts: number; last: number | null; step: Step | null; note: string };
type Cabinet = { name: string; passScore: number; size: number; book: { id: string; head: string[]; latex: boolean }; tests: TestInfo[] };
type Question = { text: string; options: string[]; figure?: string };
type Run = { test: number; title: string; passScore: number; attemptId: string; questions: Question[] };
type Review = { correct: number; picked: number; ok: boolean; why: string };
type Result = { score: number; total?: number; final?: boolean; passed: boolean; nextOpen: boolean; needCode: boolean; codeLen: number; best: number; review: Review[]; cabinet: Cabinet };
type TgWebApp = { initData: string; ready: () => void; expand: () => void; setHeaderColor?: (c: string) => void; setBackgroundColor?: (c: string) => void; HapticFeedback?: { impactOccurred: (s: string) => void; notificationOccurred: (s: string) => void }; BackButton?: { show: () => void; hide: () => void; onClick: (f: () => void) => void; offClick: (f: () => void) => void } };
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const CLAY = '0 5px 0 #93C5FD';
const FONT_HEAD = { fontFamily: "Manrope, Nunito, ui-sans-serif, system-ui, sans-serif" };

/* Формулы в заданиях книги «Профильная математика»: LaTeX между $…$, KaTeX лежит в /static/katex и грузится один раз. */
let katexPromise: Promise<boolean> | null = null;
function loadKatex(): Promise<boolean> {
  if (katexPromise) return katexPromise;
  katexPromise = new Promise((resolve) => {
    const w = window as unknown as { katex?: unknown };
    if (w.katex) return resolve(true);
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/static/katex/katex.min.css'; document.head.appendChild(l);
    const sc = document.createElement('script'); sc.src = '/static/katex/katex.min.js';
    sc.onload = () => resolve(Boolean(w.katex)); sc.onerror = () => resolve(false);
    document.head.appendChild(sc);
  });
  return katexPromise;
}
function Tex({ text, on }: { text: string; on: boolean }) {
  const [ok, setOk] = useState(false);
  useEffect(() => { if (on) loadKatex().then(setOk); }, [on]);
  if (!on || !text.includes('$')) return <>{text}</>;
  const katex = (window as unknown as { katex?: { renderToString: (s: string, o: object) => string } }).katex;
  return <>{text.split('$').map((part, i) => (i % 2 === 0 || !ok || !katex ? <span key={i}>{i % 2 === 0 ? part : `$${part}$`}</span> : <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { throwOnError: false }) }} />))}</>;
}
const BOOK_ID = (() => { try { return new URLSearchParams(window.location.search).get('b') || ''; } catch { return ''; } })();

function loadTelegram(): Promise<TgWebApp | null> {
  return new Promise((resolve) => {
    const get = () => ((window as unknown as { Telegram?: { WebApp?: TgWebApp } }).Telegram?.WebApp ?? null);
    if (get()) return resolve(get());
    const s = document.createElement('script'); s.src = 'https://telegram.org/js/telegram-web-app.js';
    s.onload = () => resolve(get()); s.onerror = () => resolve(null);
    document.head.appendChild(s);
    setTimeout(() => resolve(get()), 4000);
  });
}

/* Ввод кода из пособия: буквы верных ответов к заданиям «Тренируемся» по порядку. Палитра A–E, ячейки по длине кода. */
function CodeEntry({ len, topic, onSubmit, onHaptic }: { len: number; topic: number; onSubmit: (code: string) => Promise<string | null>; onHaptic: () => void }) {
  const [letters, setLetters] = useState<string[]>([]);
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const push = (l: string) => { if (letters.length < len) { setLetters([...letters, l]); setErr(''); onHaptic(); } };
  const full = letters.length === len;
  const send = async () => { setBusy(true); const e = await onSubmit(letters.join('')); setBusy(false); if (e) { setErr(e); setLetters([]); } };
  return (
    <div className="mt-3 rounded-2xl bg-[#EFF6FF] p-3">
      <div className="flex items-center gap-2 text-sm font-extrabold text-[#172554]" style={FONT_HEAD}><KeyRound className="h-4 w-4 text-[#2563EB]" /> Код из пособия</div>
      <p className="mt-1 text-[13px] leading-snug text-[#1E3A5F]">Решите задания «Тренируемся» в теме {topic} и введите буквы верных ответов по порядку ({len} {len === 6 ? "букв" : "буквы"}).</p>
      <div className="mt-3 flex justify-center gap-1.5">
        {Array.from({ length: len }, (_, i) => (
          <div key={i} className="flex h-12 w-10 items-center justify-center rounded-xl border-2 text-xl font-extrabold" style={{ ...FONT_HEAD, borderColor: i === letters.length ? '#2563EB' : '#BFDBFE', background: '#fff', color: '#172554', boxShadow: letters[i] ? '0 3px 0 #93C5FD' : 'none' }}>{letters[i] || ''}</div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1.5">
        {['A', 'B', 'C', 'D', 'E'].map((l) => (
          <button key={l} type="button" onClick={() => push(l)} disabled={full || busy} className="h-11 rounded-xl border-2 border-[#BFDBFE] bg-white text-lg font-extrabold text-[#2563EB] active:translate-y-[2px] disabled:opacity-40" style={{ ...FONT_HEAD, boxShadow: '0 3px 0 #93C5FD' }}>{l}</button>
        ))}
        <button type="button" onClick={() => { setLetters(letters.slice(0, -1)); setErr(''); }} disabled={!letters.length || busy} aria-label="Стереть" className="flex h-11 items-center justify-center rounded-xl border-2 border-[#BFDBFE] bg-white text-[#64748B] disabled:opacity-40" style={{ boxShadow: '0 3px 0 #93C5FD' }}><Delete className="h-5 w-5" /></button>
      </div>
      {err && <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[13px] font-semibold text-rose-700">{err}</p>}
      <button type="button" onClick={send} disabled={!full || busy} className="lp-btn lp-btn-primary mt-3 w-full disabled:opacity-50">{busy ? 'Проверяем…' : full ? 'Открыть тест' : `Введите код (${letters.length}/${len})`}</button>
    </div>
  );
}

export default function BookApp() {
  const [tg, setTg] = useState<TgWebApp | null>(null);
  const [ready, setReady] = useState(false);
  const [cab, setCab] = useState<Cabinet | null>(null);
  const [error, setError] = useState('');
  const [run, setRun] = useState<Run | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [bookId, setBookId] = useState<'lit' | 'prof'>(BOOK_ID === 'prof' ? 'prof' : 'lit'); /* вкладка: тесты первого или второго пособия */

  const api = useCallback(async (path: string, body?: unknown) => {
    const r = await fetch(path, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', 'X-Tg-Init-Data': tg?.initData || '', 'X-Book': bookId }, body: body ? JSON.stringify(body) : undefined });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d?.error || 'Что-то пошло не так. Попробуйте ещё раз.');
    return d;
  }, [tg, bookId]);

  useEffect(() => {
    document.title = bookId === 'prof' ? 'Кабинет · Профильная математика' : 'Кабинет · 10 из 10';
    if (!document.getElementById('golos-font')) { const l = document.createElement('link'); l.id = 'golos-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap'; document.head.appendChild(l); }
    loadTelegram().then((w) => {
      if (w) { try { w.ready(); w.expand(); w.setHeaderColor?.('#EFF6FF'); w.setBackgroundColor?.('#EFF6FF'); } catch { /* старые версии */ } }
      setTg(w); setReady(true);
    });
  }, [bookId]);

  const loadCabinet = useCallback(() => {
    setError('');
    api('/api/book/app/me').then(setCab).catch((e) => setError(e.message));
  }, [api]);
  useEffect(() => { if (ready) { if (!tg?.initData) setError('Откройте кабинет из Telegram-бота: нажмите кнопку «Перейти в кабинет».'); else loadCabinet(); } }, [ready, tg, loadCabinet]);

  const goHome = useCallback(() => { setNotice(''); setRun(null); setResult(null); setIdx(0); setAnswers([]); setError(''); loadCabinet(); }, [loadCabinet]);
  useEffect(() => {
    const b = tg?.BackButton; if (!b) return;
    if (run || result) { b.show(); b.onClick(goHome); return () => { b.offClick(goHome); b.hide(); }; }
    b.hide(); return undefined;
  }, [tg, run, result, goHome]);

  const start = async (n: number) => {
    setBusy(true); setError(''); setResult(null);
    try { const d: Run = await api('/api/book/app/start', { n }); setRun(d); setAnswers(new Array(d.questions.length).fill(-1)); setIdx(0); tg?.HapticFeedback?.impactOccurred('light'); window.scrollTo({ top: 0 }); }
    catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  const sendCode = async (n: number, code: string): Promise<string | null> => {
    try {
      const d = await api('/api/book/app/code', { n, code }); setCab(d.cabinet);
      tg?.HapticFeedback?.notificationOccurred(d.opened ? 'success' : 'warning');
      setNotice(d.opened ? `Код принят: тест ${n} открыт 🎉` : `Код принят. Тест ${n} откроется, когда в тесте ${n - 1} будет ${cab?.passScore ?? 8} из 10.`);
      return null;
    } catch (e) { tg?.HapticFeedback?.notificationOccurred('error'); return (e as Error).message; }
  };
  const submit = async () => {
    if (!run) return; setBusy(true); setError('');
    try { const d: Result = await api('/api/book/app/submit', { attemptId: run.attemptId, answers }); setResult(d); setCab(d.cabinet); tg?.HapticFeedback?.notificationOccurred(d.passed ? 'success' : 'warning'); window.scrollTo({ top: 0 }); }
    catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };

  const shell = (children: ReactNode) => (
    <div className="relative min-h-screen overflow-hidden px-4 pb-10 pt-5" style={{ background: 'linear-gradient(180deg,#EFF6FF 0%,#DBEAFE 100%)', fontFamily: "'Golos Text', ui-sans-serif, system-ui, sans-serif", color: '#1E3A5F' }}>
      <div aria-hidden className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle,rgba(37,99,235,.18),transparent 70%)' }} />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-[520px] h-80 w-80 rounded-full" style={{ background: 'radial-gradient(circle,rgba(147,197,253,.55),transparent 70%)' }} />
      <div className="relative mx-auto w-full max-w-md">{children}</div>
    </div>
  );
  const card = 'rounded-3xl border-2 border-[#BFDBFE] bg-white p-5';

  if (!ready || (!cab && !error)) return shell(<div className={card} style={{ boxShadow: CLAY }}><p className="font-bold text-[#172554]">Загружаем кабинет…</p></div>);
  if (error && !cab) return shell(<div className={card} style={{ boxShadow: CLAY }}><p className="font-bold text-rose-700">{error}</p></div>);
  if (!cab) return null;

  /* ───── результат ───── */
  if (run && result) {
    return shell(
      <div className="space-y-4">
        <div className={`${card} text-center`} style={{ boxShadow: CLAY }}>
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl text-white" style={{ background: result.passed ? '#16A34A' : '#2563EB', boxShadow: `0 5px 0 ${result.passed ? '#15803D' : '#1D4ED8'}` }}>{result.passed ? <Trophy className="h-8 w-8" /> : <Sparkles className="h-8 w-8" />}</div>
          <div className="text-6xl font-extrabold text-[#2563EB]" style={FONT_HEAD}>{result.score}<span className="text-2xl text-[#64748B]"> / {run.questions.length}</span></div>
          <p className="mt-3 text-lg font-extrabold text-[#172554]" style={FONT_HEAD}>{result.final ? (result.passed ? 'Отличный результат! 🎉' : 'Разберите ошибки и попробуйте ещё раз') : result.passed ? (result.nextOpen ? 'Отлично! Следующий тест открыт 🎉' : result.needCode ? 'Отлично! Осталось ввести код 🔑' : 'Отлично! 🎉') : `Нужно ${run.passScore} из 10, чтобы открыть следующий тест`}</p>
          <p className="mt-1 text-sm text-[#64748B]">Лучший результат: {result.best} из {run.questions.length}</p>
          {result.needCode && <p className="mt-3 rounded-2xl bg-[#EFF6FF] px-3 py-2 text-sm font-semibold text-[#172554]">Чтобы открыть тест {run.test + 1}, введите в кабинете код темы {run.test + 1}: буквы верных ответов к заданиям «Тренируемся» этой темы.</p>}
          <div className="mt-5 grid gap-3">
            <button type="button" onClick={goHome} className="lp-btn lp-btn-primary w-full">В кабинет</button>
            <button type="button" onClick={() => start(run.test)} disabled={busy} className="lp-btn lp-btn-ghost w-full"><RotateCcw className="h-5 w-5" /> Ещё раз (новые задания)</button>
          </div>
        </div>
        <h2 className="px-1 text-sm font-extrabold uppercase tracking-wide text-[#64748B]" style={FONT_HEAD}>Разбор заданий</h2>
        {run.questions.map((q, i) => {
          const r = result.review[i];
          return (
            <div key={i} className={card} style={{ boxShadow: CLAY }}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white" style={{ background: r.ok ? '#16A34A' : '#E11D48' }}>{r.ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}</span>
                <div className="min-w-0 text-left">
                  <p className="font-bold text-[#172554]">{i + 1}. <Tex text={q.text} on={cab.book.latex} /></p>
                  {q.figure && <div className="mx-auto my-3 max-w-sm rounded-2xl bg-[#F8FAFF] p-2 [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: q.figure }} />}
                  <p className="mt-2 text-sm">Верный ответ: <b className="text-[#172554]">{LETTERS[r.correct]}. <Tex text={q.options[r.correct]} on={cab.book.latex} /></b></p>
                  {!r.ok && <p className="text-sm text-[#64748B]">Ваш ответ: {r.picked >= 0 ? <>{LETTERS[r.picked]}. <Tex text={q.options[r.picked]} on={cab.book.latex} /></> : 'не выбран'}</p>}
                  <p className="mt-2 rounded-xl bg-[#EFF6FF] px-3 py-2 text-sm text-[#172554]"><Tex text={r.why} on={cab.book.latex} /></p>
                </div>
              </div>
            </div>
          );
        })}
      </div>,
    );
  }

  /* ───── прохождение теста ───── */
  if (run) {
    const q = run.questions[idx]; const last = idx === run.questions.length - 1; const done = answers.filter((a) => a >= 0).length;
    return shell(
      <div>
        <div className="mb-4 flex items-center gap-3">
          <button type="button" onClick={goHome} aria-label="В кабинет" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#BFDBFE] bg-white text-[#2563EB]" style={{ boxShadow: '0 3px 0 #93C5FD' }}><X className="h-5 w-5" /></button>
          <div className="min-w-0 flex-1"><div className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{run.test > 100 ? `Итог раздела ${run.test - 100}` : `Тест ${run.test}`}</div><div className="truncate text-sm font-extrabold text-[#172554]" style={FONT_HEAD}>{run.title}</div></div>
        </div>
        <div className={card} style={{ boxShadow: CLAY }}>
          <div className="mb-4">
            <div className="flex justify-between text-xs font-bold text-[#64748B]"><span>Вопрос {idx + 1} из {run.questions.length}</span><span>Отвечено: {done}</span></div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#DBEAFE]"><div className="h-full rounded-full bg-[#2563EB] transition-all" style={{ width: `${((idx + 1) / run.questions.length) * 100}%` }} /></div>
          </div>
          <p className="text-left text-xl font-extrabold leading-snug text-[#172554]" style={FONT_HEAD}><Tex text={q.text} on={cab.book.latex} /></p>
          {q.figure && <div className="mx-auto my-3 max-w-sm rounded-2xl bg-[#F8FAFF] p-2 [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: q.figure }} />}
          <div className="mt-5 grid gap-3">
            {q.options.map((o, i) => {
              const on = answers[idx] === i;
              return (
                <button key={i} type="button" onClick={() => { setAnswers((a) => a.map((v, k) => (k === idx ? i : v))); tg?.HapticFeedback?.impactOccurred('light'); }}
                  className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-base font-bold transition ${on ? 'border-[#2563EB] bg-[#DBEAFE] text-[#172554]' : 'border-[#BFDBFE] bg-white text-[#172554]'}`} style={{ boxShadow: on ? '0 3px 0 #93C5FD' : 'none' }}>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm" style={{ background: on ? '#2563EB' : '#EFF6FF', color: on ? '#fff' : '#2563EB' }}>{LETTERS[i]}</span><span className="min-w-0 overflow-x-auto"><Tex text={o} on={cab.book.latex} /></span>
                </button>
              );
            })}
          </div>
          {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{error}</p>}
          <div className="mt-6 flex gap-3">
            <button type="button" disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="lp-btn lp-btn-ghost !px-4 disabled:opacity-40" aria-label="Назад"><ArrowLeft className="h-5 w-5" /></button>
            {last
              ? <button type="button" disabled={busy || done < run.questions.length} onClick={submit} className="lp-btn lp-btn-primary flex-1 disabled:opacity-50">{busy ? 'Проверяем…' : done < run.questions.length ? `Ответьте на все (${done}/${run.questions.length})` : 'Завершить тест'}</button>
              : <button type="button" onClick={() => setIdx(idx + 1)} className="lp-btn lp-btn-primary flex-1">Далее <ArrowRight className="h-5 w-5" /></button>}
          </div>
        </div>
      </div>,
    );
  }

  /* ───── кабинет ───── */
  const topicTests = cab.tests.filter((t) => t.kind !== 'final');
  const passedCount = topicTests.filter((t) => t.state === 'passed').length;
  return shell(
    <div>
      <div className="relative mb-4 flex items-center gap-3">
        <img src="/static/st-logo-3d.webp" alt="Study Task" width={64} height={44} className="h-11 w-auto object-contain" />
        <div className="text-xs font-bold uppercase leading-tight tracking-wide text-[#64748B]">{cab.book.head[0]}<br />{cab.book.head[1]}</div>
      </div>
      <div role="tablist" aria-label="Пособие" className="mb-5 grid grid-cols-2 gap-1 rounded-2xl bg-[#DBEAFE] p-1">
        {([['lit', 'Математическая грамотность'], ['prof', 'Профильная математика']] as const).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={bookId === id} onClick={() => { if (id !== bookId) { setCab(null); setBookId(id); } }}
            className={`min-h-[48px] rounded-xl px-2 text-center text-[13px] font-extrabold leading-tight transition ${bookId === id ? 'bg-white text-[#2563EB] shadow-[0_2px_0_#93C5FD]' : 'text-[#1E3A5F]'}`} style={FONT_HEAD}>{label}</button>
        ))}
      </div>
      <h1 className="text-3xl font-extrabold leading-tight text-[#172554]" style={FONT_HEAD}>Привет, {cab.name}! 👋</h1>
      <p className="mt-1 text-[15px] text-[#1E3A5F]">Проходите тесты по темам пособия. Чтобы открыть следующий, набирайте <b>{cab.passScore} из 10</b> и больше.</p>

      <div className={`${card} mt-5`} style={{ boxShadow: CLAY }}>
        <div className="flex items-end justify-between"><div className="text-sm font-bold text-[#64748B]">Пройдено тем</div><div className="text-2xl font-extrabold text-[#2563EB]" style={FONT_HEAD}>{passedCount}<span className="text-base text-[#64748B]"> из {topicTests.length}</span></div></div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#DBEAFE]"><div className="h-full rounded-full bg-[#2563EB] transition-all" style={{ width: `${(passedCount / topicTests.length) * 100}%` }} /></div>
      </div>

      {notice && <p className="mt-4 rounded-2xl bg-[#DCFCE7] px-4 py-3 text-sm font-bold text-[#166534]">{notice}</p>}
      {error && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{error}</p>}
      <h2 className="mb-3 mt-6 px-1 text-sm font-extrabold uppercase tracking-wide text-[#64748B]" style={FONT_HEAD}>Мои тесты</h2>
      <div className="grid gap-4">
        {cab.tests.map((t) => {
          const open = t.state === 'open' || t.state === 'passed'; const passed = t.state === 'passed';
          return (
            <div key={t.n} className={`rounded-3xl border-2 p-4 ${open ? 'border-[#BFDBFE] bg-white' : 'border-[#DBEAFE] bg-white/60'}`} style={{ boxShadow: open ? CLAY : 'none' }}>
              <div className="flex items-start gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white" style={{ ...FONT_HEAD, background: passed ? '#16A34A' : open ? '#2563EB' : '#CBD5E1', boxShadow: passed ? '0 4px 0 #15803D' : open ? '0 4px 0 #1D4ED8' : 'none' }}>
                  {open ? (passed ? <Check className="h-7 w-7" /> : t.label) : <Lock className="h-6 w-6" />}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{t.tag}</div>
                  <div className={`font-extrabold leading-snug ${open ? 'text-[#172554]' : 'text-[#64748B]'}`} style={FONT_HEAD}>{t.title}</div>
                  {t.attempts > 0 && <div className="mt-1 text-sm text-[#1E3A5F]">Лучший результат: <b>{t.best} из {t.size || 10}</b> · попыток: {t.attempts}</div>}
                  {t.kind === 'final' && t.note && <div className="mt-1 text-sm text-[#64748B]">{t.note}</div>}
                  {t.state === 'locked' && t.note && <div className="mt-1 text-sm text-[#64748B]">{t.note}</div>}
                  {t.state === 'locked' && t.step && !t.step.canEnterCode && <div className="mt-1 text-sm text-[#64748B]">Сначала откройте тест {t.n - 1}</div>}
                  {t.state === 'locked' && t.step?.canEnterCode && (
                    <div className="mt-2 grid gap-1.5 text-sm">
                      <div className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: t.step.codeOk ? '#16A34A' : '#CBD5E1' }}>{t.step.codeOk ? <Check className="h-3.5 w-3.5" /> : null}</span><span className={t.step.codeOk ? 'text-[#166534]' : 'text-[#1E3A5F]'}>Код из пособия (тема {t.n})</span></div>
                      {t.step.prev && <div className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ background: t.step.scoreOk ? '#16A34A' : '#CBD5E1' }}>{t.step.scoreOk ? <Check className="h-3.5 w-3.5" /> : null}</span><span className={t.step.scoreOk ? 'text-[#166534]' : 'text-[#1E3A5F]'}>Тест {t.step.prev}: {cab.passScore}+ из 10</span></div>}
                    </div>
                  )}
                  {t.state === 'soon' && <div className="mt-1 text-sm text-[#64748B]">Скоро</div>}
                </div>
              </div>
              {t.state === 'locked' && t.step?.canEnterCode && !t.step.codeOk && <CodeEntry len={t.step.codeLen} topic={t.n} onSubmit={(c) => sendCode(t.n, c)} onHaptic={() => tg?.HapticFeedback?.impactOccurred('light')} />}
              {open && <button type="button" disabled={busy} onClick={() => start(t.n)} className={`lp-btn mt-4 w-full ${passed ? 'lp-btn-ghost' : 'lp-btn-primary'}`}>{passed ? 'Пройти ещё раз' : t.attempts ? 'Пройти снова' : 'Начать тест'} <ChevronRight className="h-5 w-5" /></button>}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-[#64748B]">Каждый раз случайные задания из базы.<br />study-task.kz · @studytask.kz</p>
    </div>,
  );
}
