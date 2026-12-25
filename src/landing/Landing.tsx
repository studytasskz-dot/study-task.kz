import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowRight, Check, ChevronDown, CircleCheck, ClipboardCheck, Eraser, Gamepad2, LogIn, Menu, MessageCircle,
  MonitorPlay, MousePointer2, PenLine, Puzzle, Square, Triangle, Circle, Type, TrendingUp, User, X, EyeOff, BookX,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, whatsappUrl } from '../constants';
import { studentLoginEnabled } from '../shared/siteConfig';
import './landing.css';

const TRIAL_URL = '/trial';
const WA_URL = whatsappUrl('Здравствуйте! Хочу узнать про занятия по математике.');

/* ───────── данные ───────── */

const NAV = [
  { href: '#how', label: 'Как проходит обучение' },
  { href: '#progress', label: 'Контроль прогресса' },
  { href: '#books', label: 'Пособия' },
  { href: '#pricing', label: 'Стоимость' },
  { href: '#faq', label: 'Вопросы' },
];

const PROBLEMS = [
  { img: '/static/icons/puzzle.webp', title: 'Пробелы в темах', text: 'Каждая следующая тема даётся всё труднее.' },
  { img: '/static/icons/question.webp', title: 'Непонятный материал', text: 'Объяснение в школе прошло мимо.' },
  { img: '/static/icons/eye.webp', title: 'Нет контроля', text: 'Неясно, как ребёнок усваивает материал.' },
];

const ADVANTAGES = [
  { img: '/static/icons/plan.webp', title: 'Индивидуальный план', text: 'Программа под уровень, цели и темп ребёнка' },
  { img: '/static/icons/check.webp', title: 'Проверка знаний', text: 'Самостоятельная работа каждые 2 недели' },
  { img: '/static/icons/progress.webp', title: 'Контроль прогресса', text: 'Освоенные темы и пробелы по пунктам' },
  { img: '/static/icons/feedback.webp', title: 'Обратная связь родителям', text: 'Понятный отчёт о результатах' },
  { img: '/static/icons/online.webp', title: 'Удобный онлайн', text: 'Занятия на графическом планшете' },
];

const REPORT_TOPICS = [
  { name: 'Обыкновенные дроби', status: 'Освоено', tone: 'ok' },
  { name: 'Действия с дробями', status: 'Закрепление', tone: 'mid' },
  { name: 'Смешанные числа', status: 'Требует внимания', tone: 'bad' },
] as const;

const TARIFFS = [
  { id: 'individual', img: '/static/icons/person.webp', name: 'Индивидуально', price: '5 000', unit: 'за занятие · 60 минут', note: 'Один на один с преподавателем', popular: true },
  { id: 'pair', img: '/static/icons/pair.webp', name: 'В паре', price: '4 000', unit: 'за занятие с ученика · 60 минут', note: 'Занятие вдвоём. Пара открывается с одного человека', popular: false },
];

const FAQ = [
  { q: 'Как проходит пробное занятие?', a: 'Знакомимся с преподавателем, определяем уровень ребёнка и намечаем план обучения. После этого вы решаете, подходит ли вам формат.' },
  { q: 'Для каких классов подходят занятия?', a: 'Для школьников 5–11 классов. Программа подбирается под уровень конкретного ученика.' },
  { q: 'Как проходят занятия?', a: 'Онлайн, один на один или в паре. Преподаватель объясняет тему на интерактивной доске, ученик решает задачи вместе с ним.' },
  { q: 'Как я узнаю, как продвигается обучение?', a: 'Каждые две недели ученик проходит проверочную работу, а вы получаете отчёт: результат, освоенные темы и то, что требует внимания.' },
  { q: 'Сколько стоит обучение?', a: 'Индивидуальное занятие 60 минут: 5 000 ₸. Занятие в паре: 4 000 ₸ с ученика. Цена единая, без пакетов.' },
];

const BOOK_CARDS = [
  { id: 'lit', href: '/posobie', cover: '/posobie/p1.jpg', tag: 'Обязательный предмет', title: '10 из 10: Математическая грамотность', price: 1990,
    points: ['10 тем от простых к сложным, 46 страниц', 'Тест к каждой теме в Telegram, 580 заданий', 'Итоговый тест по всем темам'] },
  { id: 'prof', href: '/posobie-profil', cover: '/posobie-profil/p1.jpg', tag: 'Профильный предмет', title: 'Профильная математика', price: 2990,
    points: ['18 тем по спецификации НЦТ, 85 страниц', 'Тесты тем и разделов, 1800 заданий', 'Два пробных варианта по 40 заданий и итоговый тест как на ЕНТ'] },
] as const;

/* ───────── мелкие части ───────── */

const TONE = {
  ok: 'bg-[#DCFCE7] text-[#15803D]',
  mid: 'bg-[#FEF3C7] text-[#B45309]',
  bad: 'bg-[#FEE2E2] text-[#B91C1C]',
} as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="/" className="flex items-center gap-2.5" aria-label="Study Task, на главную">
      <img src="/static/st-logo-3d.webp" alt="" width={58} height={40} className="h-10 w-auto object-contain" />
      <span className="leading-none">
        <span className={`block font-display text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy'}`}>Study Task</span>
        <span className={`mt-0.5 block text-[11px] font-medium ${light ? 'text-blue-200' : 'text-muted'}`}>онлайн-школа</span>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="lp-header">
      <div className="lp-wrap flex h-[68px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Разделы">
          {NAV.map((l) => <a key={l.href} href={l.href} className="lp-navlink">{l.label}</a>)}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {studentLoginEnabled() && <a href="/login" className="lp-navlink inline-flex items-center gap-1.5"><LogIn className="h-4 w-4" /> Войти</a>}
          <a href={TRIAL_URL} className="lp-btn lp-btn-primary !px-5 !py-2.5 !text-sm">Записаться</a>
        </div>
        <button type="button" className="lp-burger lg:hidden" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="lp-mobile lg:hidden">
          {NAV.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
          {studentLoginEnabled() && <a href="/login">Войти в кабинет</a>}
          <a href={TRIAL_URL} className="lp-btn lp-btn-primary mt-2 w-full">Записаться на пробное занятие</a>
        </div>
      )}
    </header>
  );
}

/* Анимация урока (сделана в OpenMontage / Remotion): доска, решение, карточка результата. Исходник: OpenMontage/projects/studytask-landing/src/HeroBoard.tsx */
/* Видео по краям уходит в чёрный (последняя секунда и первые полсекунды цикла). Чтобы не было «затемнения», картинка перед
   этим плавно становится прозрачной, и сквозь неё виден фон сайта; рамки и тени нет, поэтому после исчезновения ничего не остаётся. */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    let raf = 0;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const tick = () => {
      const d = v.duration && Number.isFinite(v.duration) ? v.duration : 39;
      const t = v.currentTime;
      const fadeIn = clamp((t - 0.45) / 0.55); /* начало цикла: тёмные кадры скрыты, затем проявляется */
      const fadeOut = clamp((d - 1.5 - t) / 0.9); /* конец: гаснет до того, как кадры начнут темнеть (последние ~1.5 с) */
      v.style.opacity = String(Math.min(fadeIn, fadeOut));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <video
      ref={ref}
      className="aspect-square w-full rounded-[32px] bg-transparent object-cover"
      src="/static/video/hero-board.mp4"
      poster="/static/video/hero-board.jpg"
      autoPlay muted loop playsInline preload="auto"
      aria-label="Анимация: ученик и преподаватель решают задачу на интерактивной доске, затем появляется результат проверки"
    />
  );
}

function HeroVisual() {
  return (
    <div className="relative isolate mx-auto w-full max-w-[520px]">
      <Letter ch="S" size={110} phase={4.2} spin={[-0.3, 0.4, 0.2]} className="-right-12 -top-14 z-10" />
      <Letter ch="T" size={96} phase={1.3} spin={[0.35, 0.28, -0.15]} className="-bottom-14 -left-16 -z-10 hidden sm:block" />
      <HeroVideo />
    </div>
  );
}

/* ───────── страница ───────── */

/* Объёмные буквы S/T: каждая привязана к своему элементу (за ним: -z-10, перед ним: z-10), поэтому едет вместе со страницей без задержки */
const FloatLetter = lazy(() => import('./FloatingLetters'));
type LetterProps = Parameters<typeof FloatLetter>[0];
function Letter(props: LetterProps) {
  return <Suspense fallback={null}><FloatLetter {...props} /></Suspense>;
}

export default function Landing() {
  const [prices, setPrices] = useState<Record<string, number>>({});
  useEffect(() => { fetch('/api/book/shop/info').then((r) => (r.ok ? r.json() : null)).then((d) => { if (d?.prices) setPrices(d.prices); }).catch(() => {}); }, []);
  return (
    <div className="lp" id="home">
      <Header />

      {/* 1. Главный экран */}
      <section className="lp-hero">
        <div className="lp-wrap grid items-center gap-8 pb-12 pt-5 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-16 lg:pt-6">
          <div className="relative isolate">
            <Letter ch="S" size={150} phase={0} className="-right-10 top-10 -z-10 hidden sm:block" />
            <span className="lp-eyebrow">Онлайн-школа · Индивидуальное обучение</span>
            <h1 className="mt-5 font-display text-[2.5rem] font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
              Математика с понятным <span className="text-primary">результатом</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Помогаем школьникам 5–11 классов разбираться в математике, устранять пробелы и уверенно осваивать новые темы.
            </p>
            <ul className="mt-6 space-y-3">
              {[['plan', 'Индивидуальные занятия с преподавателем'], ['check', 'Проверка знаний каждые две недели'], ['progress', 'Отслеживание прогресса и проблемных тем']].map(([ic, t]) => (
                <li key={t} className="flex items-center gap-3 font-semibold text-navy">
                  <img src={`/static/icons/${ic}.webp`} alt="" width={36} height={36} className="h-9 w-9 shrink-0 object-contain" />{t}
                </li>
              ))}
            </ul>
            <div className="relative isolate mt-9 flex flex-wrap gap-3">
              <Letter ch="T" size={96} phase={2.1} spin={[0.37, -0.29, 0.13]} className="-bottom-8 right-4 -z-10 hidden sm:block" />
              <a href={TRIAL_URL} className="lp-btn lp-btn-primary">Записаться на пробное занятие <ArrowRight className="h-5 w-5" /></a>
              <a href={WA_URL} target="_blank" rel="noreferrer" className="lp-btn lp-btn-ghost"><MessageCircle className="h-5 w-5" /> Написать в WhatsApp</a>
            </div>
            <p className="mt-5 text-sm font-semibold text-muted">Онлайн · 5–11 классы · С 2023 года</p>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* 2. Проблема родителя */}
      <section className="lp-section bg-white">
        <div className="lp-wrap">
          <div className="relative isolate mx-auto w-fit">
            <Letter ch="T" size={84} phase={0.7} spin={[-0.41, 0.33, 0.21]} className="left-full -top-12 -ml-4 -z-10 hidden md:block" />
            <h2 className="lp-h2 text-center">Знакомая ситуация?</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROBLEMS.map(({ img, title, text }) => (
              <div key={title} className="lp-card">
                <img src={img} alt="" width={80} height={80} loading="lazy" className="h-20 w-20 object-contain" />
                <h3 className="mt-3 font-display text-xl font-extrabold text-navy">{title}</h3>
                <p className="mt-1.5 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Преимущества */}
      <section id="how" className="lp-section">
        <div className="lp-wrap">
          <span className="lp-eyebrow">Как работает Study Task</span>
          <div className="relative isolate w-fit">
            <Letter ch="S" size={110} phase={3.2} spin={[0.27, -0.47, -0.19]} className="left-full -top-16 -ml-24 -z-10 hidden sm:block" />
            <h2 className="lp-h2 mt-4 max-w-2xl">Не просто занятия, а система обучения</h2>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {ADVANTAGES.map((a) => (
              <li key={a.title} className="text-center lg:text-left">
                <img src={a.img} alt="" width={112} height={112} loading="lazy" className="mx-auto h-28 w-28 object-contain lg:mx-0" />
                <h3 className="mt-3 font-display text-[18px] font-extrabold leading-snug text-navy">{a.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-slate-600">{a.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-border bg-white px-5 py-3 font-semibold text-navy">
            <Gamepad2 className="h-6 w-6 text-primary" /> Учиться интереснее с интерактивными заданиями, тестами и игровыми элементами
          </p>
        </div>
      </section>

      {/* 4. Контроль прогресса */}
      <section id="progress" className="lp-section bg-primary-light">
        <div className="lp-wrap relative isolate grid items-center gap-12 lg:grid-cols-2">
          <Letter ch="T" size={100} phase={5.0} spin={[0.35, 0.28, -0.15]} className="right-[-70px] top-[-40px] z-10 hidden lg:block" />
          <Letter ch="S" size={120} phase={2.6} spin={[0.4, -0.25, 0.18]} className="bottom-[-70px] left-[44%] -z-10 hidden lg:block" />
          <div>
            <span className="lp-eyebrow bg-white">Контроль прогресса</span>
            <h2 className="lp-h2 mt-4">Вы всегда знаете, как продвигается обучение</h2>
            <p className="mt-4 max-w-md text-lg text-slate-600">Каждые две недели родитель получает отчёт: что освоено, что закрепляем и над чем работаем дальше.</p>
          </div>
          <div className="lp-card !p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-navy">Отчёт об обучении</h3>
                <p className="mt-1 text-sm text-muted">Ученик · Математика · Последние две недели</p>
              </div>
              <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary">Пример</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-primary-light p-4"><div className="font-display text-4xl font-extrabold text-primary">85%</div><div className="mt-1 text-sm text-slate-600">Результат проверки</div></div>
              <div className="rounded-2xl bg-primary-light p-4"><div className="font-display text-4xl font-extrabold text-primary">4</div><div className="mt-1 text-sm text-slate-600">Проверенные темы</div></div>
            </div>
            <div className="mt-5 divide-y divide-slate-100">
              {REPORT_TOPICS.map((t) => (
                <div key={t.name} className="flex items-center justify-between gap-3 py-3">
                  <span className="font-semibold text-navy">{t.name}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${TONE[t.tone]}`}>{t.status}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-400">Демонстрационный макет. Реальные статусы формируются по результатам проверок.</p>
          </div>
        </div>
      </section>

      {/* 5. О центре */}
      <section id="about" className="lp-section">
        <div className="lp-wrap">
          <div>
            <span className="lp-eyebrow">О центре</span>
            <h2 className="lp-h2 mt-4">Работаем с 2023 года</h2>
            <p className="mt-4 max-w-xl text-lg text-slate-600">Study Task — математический образовательный центр в Алматы. Мы не просто проводим занятия, а системно отслеживаем, как ребёнок усваивает материал по каждой теме.</p>
            <dl className="relative isolate mt-8 grid grid-cols-3 gap-4 sm:gap-8">
              <Letter ch="T" size={90} phase={1.8} spin={[0.3, 0.36, 0.14]} className="-right-8 -top-24 -z-10 hidden md:block" />
              {[['120+', 'учеников занимаются сейчас'], ['2023', 'год основания'], ['2 нед.', 'между проверками знаний']].map(([n, t]) => (
                <div key={t}>
                  <dt className="font-display text-4xl font-extrabold text-primary sm:text-5xl">{n}</dt>
                  <dd className="mt-1 text-sm leading-snug text-slate-600 sm:text-[15px]">{t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 6. Стоимость */}
      {/* Пособия */}
      <section id="books" className="lp-section bg-[#EFF6FF]">
        <div className="lp-wrap">
          <span className="lp-eyebrow">Пособия к ЕНТ 2027</span>
          <h2 className="lp-h2 mt-4">Готовьтесь по нашим пособиям</h2>
          <p className="mt-3 max-w-xl text-lg text-slate-600">Теория, разбор и тренировка в PDF, а тесты в Telegram-кабинете. Оплата Kaspi, файл приходит сразу.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {BOOK_CARDS.map((b) => (
              <a key={b.id} href={b.href} className="lp-card group flex flex-col gap-5 transition hover:-translate-y-0.5 sm:flex-row">
                <img src={b.cover} alt={`Обложка: ${b.title}`} loading="lazy" className="mx-auto w-36 shrink-0 self-start rounded-xl border-2 border-[#BFDBFE] sm:mx-0 sm:w-40" />
                <div className="flex flex-1 flex-col">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-primary">{b.tag}</span>
                  <h3 className="mt-1 font-display text-xl font-extrabold leading-tight text-navy">{b.title}</h3>
                  <ul className="mt-3 grid gap-2 text-[15px] text-slate-600">
                    {b.points.map((t) => <li key={t} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={3} />{t}</li>)}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <span className="font-display text-2xl font-extrabold text-navy">{(prices[b.id] ?? b.price).toLocaleString('ru-RU').replace(/ /g, ' ')} ₸</span>
                    <span className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-primary">Подробнее <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="lp-section bg-white">
        <div className="lp-wrap">
          <h2 className="lp-h2 text-center">Стоимость занятий</h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-slate-600">Математика, 5–11 классы. Единая цена за занятие, без пакетов и скидок.</p>
          <div className="relative isolate mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
            <Letter ch="S" size={110} phase={4.4} spin={[0.33, -0.31, 0.16]} className="-left-44 top-0 -z-10 hidden lg:block" />
            <Letter ch="T" size={90} phase={1.1} spin={[-0.3, 0.38, 0.18]} className="-right-40 bottom-[-30px] -z-10 hidden lg:block" />
            {TARIFFS.map((t) => (
              <div key={t.id} className={`lp-card relative flex flex-col ${t.popular ? '!border-primary' : ''}`}>
                {t.popular && <span className="absolute right-5 top-5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-white">Популярно</span>}
                <img src={t.img} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 object-contain" />
                <h3 className="mt-2 font-display text-xl font-extrabold text-navy">{t.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-extrabold tracking-tight text-navy">{t.price}</span>
                  <span className="text-xl font-bold text-muted">₸</span>
                </div>
                <p className="mt-1 text-sm font-medium text-muted">{t.unit}</p>
                <p className="mt-4 flex-1 text-slate-600">{t.note}</p>
                <a href={TRIAL_URL} className={`lp-btn mt-6 w-full ${t.popular ? 'lp-btn-primary' : 'lp-btn-ghost'}`}>Записаться на пробное занятие</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Вопросы */}
      <section id="faq" className="lp-section">
        <div className="lp-wrap max-w-3xl">
          <div className="relative isolate mx-auto w-fit">
            <Letter ch="T" size={80} phase={2.9} spin={[0.28, 0.4, -0.2]} className="left-full -top-14 -ml-6 -z-10 hidden sm:block" />
            <h2 className="lp-h2 text-center">Частые вопросы</h2>
          </div>
          <div className="mt-10 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="lp-faq group">
                <summary>
                  <span>{f.q}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Запись */}
      <section id="contact" className="lp-section !pt-4">
        <div className="lp-wrap">
          <div className="lp-cta relative isolate">
            <Letter ch="S" size={110} phase={0.5} spin={[0.3, 0.4, 0.2]} className="-left-16 -top-16 z-10 hidden sm:block" />
            <Letter ch="T" size={96} phase={3.3} spin={[-0.3, 0.35, 0.15]} className="-bottom-16 -right-14 z-10 hidden sm:block" />
            <img src="/static/icons/star.webp" alt="" width={72} height={72} className="mx-auto h-[72px] w-[72px] object-contain" />
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Запишитесь на пробное занятие</h2>
            <p className="mx-auto mt-3 max-w-md text-lg text-blue-100">Подберём преподавателя и удобное время.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={TRIAL_URL} className="lp-btn lp-btn-gold">Записаться <ArrowRight className="h-5 w-5" /></a>
              <a href={WA_URL} target="_blank" rel="noreferrer" className="lp-btn lp-btn-outline"><MessageCircle className="h-5 w-5" /> Написать в WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-border bg-white">
        <div className="lp-wrap flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <Logo />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
            <a href={WA_URL} target="_blank" rel="noreferrer" className="hover:text-primary">{WHATSAPP_DISPLAY}</a>
            <a href="https://www.instagram.com/studytask.kz/" target="_blank" rel="noreferrer" className="hover:text-primary">Instagram</a>
            <a href="https://t.me/studytaskkz" target="_blank" rel="noreferrer" className="hover:text-primary">Telegram</a>
            {studentLoginEnabled() && <a href="/login" className="hover:text-primary">Войти</a>}
          </div>
          <p className="text-sm text-muted">© {new Date().getFullYear()} Study Task · Алматы</p>
        </div>
      </footer>
    </div>
  );
}
