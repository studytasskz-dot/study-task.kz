import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SkipForward } from 'lucide-react';
import { Confidence, DiagAnswer, DiagData, STYLES, analyse, errInfo } from '../shared/diagnostic';
import { useLang, useX } from '../shared/testLang';
import { QuestionFigure } from '../shared/MathText';
import ReportView from './DiagnosticReport';

const LETTERS = 'АБВГ';
const CONF: { id: Confidence; label: string; hint: string; labelKk: string; hintKk: string }[] = [
  { id: 'sure', label: 'Уверен', hint: 'знаю, как решать', labelKk: 'Сенімдімін', hintKk: 'қалай шешуді білемін' },
  { id: 'doubt', label: 'Сомневаюсь', hint: 'не до конца уверен', labelKk: 'Күмәнданамын', hintKk: 'толық сенімді емеспін' },
  { id: 'guess', label: 'Угадываю', hint: 'выбрал наугад', labelKk: 'Болжадым', hintKk: 'кездейсоқ таңдадым' },
];
const DIFF = ['', 'Лёгкий', 'Средний', 'Сложный'];
const DIFF_KK = ['', 'Жеңіл', 'Орташа', 'Күрделі'];

function makeShareId() {
  const a = new Uint8Array(14);
  try { crypto.getRandomValues(a); } catch { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); }
  return Array.from(a, (v) => (v % 36).toString(36)).join('');
}

export default function DiagnosticTest({ data, dataRu, leadId, onRestart }: { data: DiagData; dataRu?: DiagData; leadId: string | null; onRestart: () => void }) {
  const D = data;
  const lang = useLang();
  const x = useX();
  const total = D.questions.length;
  const [idx, setIdx] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, DiagAnswer>>({});
  const [done, setDone] = useState(false);
  const shareId = useMemo(makeShareId, []);
  const started = useRef(Date.now());
  const sent = useRef(false);
  const leadRef = useRef(leadId);
  leadRef.current = leadId;
  const q = D.questions[idx];

  useEffect(() => { started.current = Date.now(); setPick(null); window.scrollTo({ top: 0 }); }, [idx]);
  useEffect(() => { if (done) window.scrollTo({ top: 0 }); }, [done]);

  const commit = (p: number, conf: Confidence) => {
    const sec = Math.min(300, Math.round((Date.now() - started.current) / 1000));
    setAnswers((prev) => ({ ...prev, [q.id]: { pick: p, conf, sec } }));
    if (idx + 1 >= total) setDone(true); else setIdx(idx + 1);
  };

  const rep = useMemo(() => (done ? analyse(D, answers, lang) : null), [done, answers, D, lang]);

  useEffect(() => {
    if (!rep || sent.current || !leadRef.current) return;
    sent.current = true;
    const R = dataRu && dataRu !== D ? analyse(dataRu, answers) : rep; // для CRM всегда русские названия
    const RD = dataRu ?? D;
    const diagnostic = {
      style: STYLES[R.style].name, accuracy: R.acc, attention: R.attention, speed: R.speed, ready: R.ready, minutes: R.minutes,
      errors: Object.fromEntries(Object.entries(R.errs).map(([k, v]) => [errInfo(RD, k)?.name ?? k, v])),
      topics: Object.fromEntries(R.topics.map((t) => [t.name, t.pct])), growth: R.top3.map((t) => t.name),
    };
    const list = D.questions.map((x) => ({ id: x.id, ...(answers[x.id] ?? { pick: -1, conf: 'guess', sec: x.expectedSec }) }));
    void fetch(`/api/public/test-leads/${leadRef.current}/result`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ score: rep.right, total: rep.N, missedTopics: R.topics.filter((t) => t.lost > 0).map((t) => t.name), diagnostic, shareId, grade: D.grade, answers: list }),
    }).catch(() => undefined);
  }, [rep, answers, D, dataRu, shareId]);

  if (!done || !rep) {
    return (
      <section key={`q${idx}`} className="mt-2 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-bold text-muted">
            <span>{x(`Вопрос ${idx + 1} из ${total}`, `Сұрақ ${idx + 1} / ${total}`)}</span>
            <span className="rounded-full border border-border bg-white px-3 py-0.5 text-xs font-extrabold">{(lang === 'kk' ? DIFF_KK : DIFF)[q.difficulty]}</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-accent-light" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={idx}>
            <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(idx / total) * 100}%` }} />
          </div>
        </div>
        <div className="clay-card space-y-6 p-6 sm:p-9">
          <p className="text-xs font-extrabold uppercase tracking-wide text-primary">{D.topics[q.topic].name}</p>
          <h2 className="whitespace-pre-line font-display text-2xl font-extrabold leading-snug text-navy sm:text-3xl">{q.question}</h2>
          {q.figure && <QuestionFigure figure={q.figure} maxHeight={320} />}
          <div className="grid gap-3 sm:grid-cols-2">
            {q.choices.map((c, i) => (
              <button key={i} type="button" onClick={() => setPick(i)} aria-pressed={pick === i}
                className={`flex min-h-16 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-lg font-extrabold transition ${pick === i ? 'border-primary bg-primary-light text-navy' : 'border-border bg-white hover:border-primary'}`}>
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${pick === i ? 'bg-primary text-white' : 'bg-accent-light text-muted'}`}>{LETTERS[i]}</span>
                <span>{q.figure && /^[А-Г]$/.test(c.text) ? `${x('Фигура', 'Фигура')} ${c.text}` : c.text}</span>
              </button>
            ))}
          </div>
          {pick !== null ? (
            <div className="space-y-3 rounded-2xl border-2 border-primary/30 bg-primary-light p-4">
              <p className="font-display text-lg font-extrabold text-navy">{x('Насколько вы уверены в ответе?', 'Жауабыңызға қаншалықты сенімдісіз?')}</p>
              <div className="grid gap-2 sm:grid-cols-3">
                {CONF.map((c) => (
                  <button key={c.id} type="button" onClick={() => commit(pick, c.id)} className="clay-btn bg-white px-4 py-3 text-center font-extrabold text-navy hover:border-primary">
                    <span className="block text-base">{lang === 'kk' ? c.labelKk : c.label}</span><span className="block text-xs font-semibold text-muted">{lang === 'kk' ? c.hintKk : c.hint}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button type="button" onClick={() => commit(-1, 'guess')} className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-border bg-white px-6 py-3 text-base font-extrabold text-muted transition hover:border-primary hover:text-primary"><SkipForward className="h-5 w-5" /> {x('Не знаю, пропустить', 'Білмеймін, өткізіп жіберу')}</button>
              <p className="text-center text-xs text-muted">{x('Верно или нет, мы не показываем до конца теста. Вернуться назад нельзя.', 'Дұрыс па, жоқ па — тест соңына дейін көрсетпейміз. Артқа қайтуға болмайды.')}</p>
            </div>
          )}
        </div>
      </section>
    );
  }
  return <ReportView data={D} rep={rep} shareId={shareId} onRestart={onRestart} />;
}
