import { FormEvent, lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import '../landing/landing.css';
import PhoneInput from '../shared/PhoneInput';
import { fullPhone, phoneProblem, prefixOk } from '../shared/phone';
import { getAttribution } from '../shared/attribution';
import { SUBJECT_LIST } from '../shared/subjects';

/* Страница записи на пробный урок (study-task.kz/trial): в стиле лендинга по брендбуку (Manrope + Golos Text, голубая палитра, летающие буквы S и T). */
const FloatLetter = lazy(() => import('../landing/FloatingLetters'));
function Letter(props: Parameters<typeof FloatLetter>[0]) { return <Suspense fallback={null}><FloatLetter {...props} /></Suspense>; }

const STEPS = [
  { img: '/static/icons/person.webp', title: 'Знакомство с преподавателем', text: 'Онлайн, один на один, 60 минут' },
  { img: '/static/icons/check.webp', title: 'Определяем уровень', text: 'Находим пробелы и сильные стороны ребёнка' },
  { img: '/static/icons/plan.webp', title: 'План обучения', text: 'Предложим программу под цели и темп' },
];

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const WHATSAPP = 'https://wa.me/77000373431';

export default function TrialBooking() {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [grade, setGrade] = useState<number | null>(null);
  const [subject, setSubject] = useState<string>('math');
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => { document.title = 'Запись на пробный урок — StudyTask'; }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    if (grade === null) { setError('Выберите класс.'); return; }
    const problem = phoneProblem(phone);
    if (problem) { if (prefixOk(phone)) setError(problem); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/public/trial-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studentName, parentName, grade, subject, phone: fullPhone(phone), attribution: getAttribution() }) });
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error(data?.error || 'Не удалось отправить заявку.');
      setDone(true);
      window.scrollTo({ top: 0 });
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Не удалось отправить заявку.'); }
    finally { setBusy(false); }
  };

  return (
    <div className="lp lp-trial">
      <header className="lp-header">
        <div className="lp-wrap flex items-center justify-between py-3">
          <a href="/" className="flex items-center gap-3" aria-label="StudyTask — на главную">
            <img src="/static/ST.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
            <span className="font-display text-xl font-extrabold text-navy">Study Task</span>
          </a>
          <a href="/" className="lp-btn lp-btn-ghost !min-h-10 !px-4 !py-2 !text-sm"><ArrowLeft className="h-4 w-4" /> На главную</a>
        </div>
      </header>

      <section className="lp-hero lp-trial-hero">
        <div className="lp-wrap grid items-start gap-10 pb-16 pt-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-24 lg:pt-12">
          <div className="relative isolate lp-rise">
            <Letter ch="S" size={140} phase={0} className="-right-6 -top-6 -z-10 hidden sm:block" />
            <span className="lp-eyebrow">Бесплатно · Онлайн · 5–11 классы</span>
            <h1 className="mt-5 font-display text-[2.3rem] font-extrabold leading-[1.06] tracking-tight text-navy sm:text-5xl">
              Пробный урок <span className="text-primary">бесплатно</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Оставьте данные — мы свяжемся и подберём удобное время. Знакомимся с преподавателем, проверяем уровень и составляем план обучения.
            </p>
            <ol className="relative isolate mt-8 space-y-4">
              <Letter ch="T" size={88} phase={2.1} spin={[0.37, -0.29, 0.13]} className="-bottom-10 right-0 -z-10 hidden lg:block" />
              {STEPS.map((step, i) => (
                <li key={step.title} className="lp-step lp-rise flex items-center gap-4" style={{ animationDelay: `${0.12 + i * 0.1}s` }}>
                  <img src={step.img} alt="" width={56} height={56} className="h-14 w-14 shrink-0 object-contain" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold leading-snug text-navy">{step.title}</h3>
                    <p className="text-[15px] leading-snug text-slate-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative isolate lp-rise" style={{ animationDelay: '0.1s' }}>
            <Letter ch="T" size={100} phase={4.2} spin={[0.35, 0.28, -0.15]} className="-right-8 -top-12 z-10 hidden xl:block" />
            {done ? (
              <div className="lp-card !p-8 text-center">
                <CheckCircle2 size={64} className="lp-pop mx-auto text-green-600" />
                <h2 className="mt-3 font-display text-3xl font-extrabold text-navy">Заявка отправлена!</h2>
                <p className="mx-auto mt-3 max-w-sm text-slate-600">Мы свяжемся с вами в ближайшее время, чтобы выбрать удобное время пробного урока.</p>
                <div className="mt-7 grid gap-3">
                  <a className="lp-btn lp-btn-primary" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" /> Написать в WhatsApp</a>
                  <a className="lp-btn lp-btn-ghost" href="/">На главную</a>
                </div>
              </div>
            ) : (
              <form className="lp-card !p-6 sm:!p-8" onSubmit={submit}>
                <h2 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Запись на пробный урок</h2>
                <p className="mt-1 text-sm text-muted">Займёт меньше минуты</p>
                <div className="mt-6 grid gap-5">
                  <label className="lp-field"><span>Имя и фамилия ученика</span><input className="lp-input" autoComplete="name" maxLength={80} value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Например, Алия Серикова" required /></label>
                  <label className="lp-field"><span>Имя родителя</span><input className="lp-input" autoComplete="off" maxLength={80} value={parentName} onChange={(e) => setParentName(e.target.value)} placeholder="Например, Мадина" required /></label>
                  <div className="lp-field"><span>Предмет</span>
                    <div className="lp-seg grid-cols-2" role="radiogroup" aria-label="Предмет">{SUBJECT_LIST.map((item) => <button key={item.id} type="button" role="radio" aria-checked={subject === item.id} className={subject === item.id ? 'on' : ''} onClick={() => setSubject(item.id)}>{item.name}</button>)}</div>
                  </div>
                  <div className="lp-field"><span>Класс</span>
                    <div className="lp-seg grid-cols-6" role="radiogroup" aria-label="Класс">{GRADES.map((g) => <button key={g} type="button" role="radio" aria-checked={grade === g} className={grade === g ? 'on' : ''} onClick={() => setGrade(g)}>{g}</button>)}</div>
                  </div>
                  <label className="lp-field"><span>Номер телефона для связи</span><PhoneInput className="lp-input" value={phone} onChange={(d) => { setPhone(d); setError(''); }} invalid={Boolean(phoneProblem(phone, Boolean(error)))} /></label>
                  {error && <div className="lp-error" role="alert">{error}</div>}
                  <button className="lp-btn lp-btn-primary w-full" disabled={busy}>{busy ? 'Отправляем…' : 'Записаться на пробный урок'}</button>
                  <p className="flex items-center justify-center gap-2 text-center text-xs text-muted"><ShieldCheck className="h-4 w-4 shrink-0" /> Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
