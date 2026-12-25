import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, FileText, KeyRound, ListChecks, Loader2, Lock, MessageCircle, QrCode, Send, ShieldCheck, Smartphone, Trophy, X } from 'lucide-react';
import '../landing/landing.css';

/* Страницы продажи пособий: /posobie («10 из 10: Математическая грамотность») и /posobie-profil («Профильная математика»).
   Заказ → счёт в QutPay (Kaspi: QR/ссылка или счёт на телефон) → подтверждение по webhook → пособие приходит в Telegram-боте. */
type BookId = 'lit' | 'prof';
type Order = { book?: BookId; token: string; code: string; amount: number; name: string; phone: string; status: 'pending' | 'paid' | 'rejected'; delivered: boolean; claimedPaid: boolean; autoPay: boolean; botUrl: string; whatsapp: string };
type Step = 'form' | 'pay' | 'wait' | 'done';
type Cfg = {
  id: BookId; key: string; path: string; shots: string; defaultPrice: number; modalTitle: string; docTitle: string;
  eyebrow: string; h1a: string; h1b: string; lead: string; facts: [string, string][]; tiles: [string, string, string][];
  testSteps: [string, string][]; groups: { name: string; items: [string, string][] }[]; shotCaps: string[]; faq: [string, string][];
  other: { href: string; cover: string; title: string; text: string; cta: string };
};
const HEAD = { fontFamily: "Manrope, 'Golos Text', ui-sans-serif, system-ui, sans-serif" };

const BOOKS: Record<BookId, Cfg> = {
  lit: {
    id: 'lit', key: 'st_book_order', path: '/posobie', shots: '/posobie', defaultPrice: 1990, modalTitle: 'Пособие «10 из 10»', docTitle: 'Пособие «10 из 10: Математическая грамотность» ЕНТ 2027 | Study Task',
    eyebrow: 'ЕНТ 2027 · обязательный предмет', h1a: '10 из 10', h1b: 'Математическая грамотность',
    lead: 'Все 4 раздела экзамена, 10 тем от простых к сложным. Теория, разбор, тренировка и тесты в Telegram.',
    facts: [['46', 'страниц'], ['10', 'тем'], ['580', 'заданий в тестах']],
    tiles: [['Теория', 'Коротко, только то, что бывает на ЕНТ.', 'file'], ['Разбор', 'Типовые задачи по шагам, от простых к сложным.', 'list'], ['Тренируемся', 'Шесть заданий к каждой теме, как на экзамене.', 'key'], ['Тест в Telegram', '10 вопросов из базы, разбор каждой ошибки.', 'trophy']],
    testSteps: [['Решите «Тренируемся»', 'Шесть заданий в конце темы. Ответы запишите буквами.'], ['Введите код', 'Буквы ваших ответов по порядку: так открывается тест темы в кабинете бота.'], ['Наберите 8 из 10', 'Следующая тема открывается после 8 баллов. Итоговый тест по всем темам открывает QR на последней странице.']],
    groups: [
      { name: 'Количественные рассуждения', items: [['Логические задания с числовыми значениями', '5–7'], ['Текстовые задачи: уравнения и буквенные выражения', '8–11'], ['Проценты. Круговые и столбчатые диаграммы', '12–16']] },
      { name: 'Неопределённость', items: [['Среднее арифметическое, размах, медиана и мода', '18–19'], ['Таблицы, множества, комбинаторика, вероятность', '20–25']] },
      { name: 'Изменение и зависимости', items: [['Изменение одной величины в зависимости от другой', '27–29'], ['Последовательности и анализ данных в таблицах', '30–32']] },
      { name: 'Пространство и форма', items: [['Геометрические и нестандартные задачи', '34–38'], ['Площадь и периметр фигур', '39–40'], ['Площадь поверхности геометрических тел', '41–43']] },
    ],
    shotCaps: ['Обложка', 'Содержание', 'Теория', 'Разбор примеров', 'Тема с диаграммами', 'Как читать диаграммы'],
    faq: [
      ['Как я получу пособие?', 'После оплаты откройте Telegram-бота по кнопке на странице и нажмите «Запустить». Бот пришлёт PDF, он останется в чате: можно скачать и распечатать.'],
      ['Как работают тесты?', 'Тест темы открывается кодом из пособия: это буквы ваших ответов к шести заданиям «Тренируемся». Со второй темы нужно ещё набрать 8 из 10 в предыдущем тесте. Вопросы каждый раз случайные.'],
      ['Оплатил, а пособие не пришло', 'Подождите минуту и нажмите «Проверить оплату». Если файла нет, напишите нам в WhatsApp: пришлём вручную.'],
      ['Чем отличается от пособия по профильной математике?', 'Это пособие для обязательного предмета: 10 заданий на ЕНТ, порог 3 балла. Профильная математика отдельный предмет: 40 заданий, до 50 баллов.'],
    ],
    other: { href: '/posobie-profil', cover: '/posobie-profil/p1.jpg', title: 'Профильная математика', text: 'Второе пособие: 18 тем по спецификации НЦТ, 85 страниц, итоговый тест из 40 заданий как на ЕНТ.', cta: 'Смотреть пособие' },
  },
  prof: {
    id: 'prof', key: 'st_book_order_prof', path: '/posobie-profil', shots: '/posobie-profil', defaultPrice: 2990, modalTitle: 'Пособие «Профильная математика»', docTitle: 'Пособие «Профильная математика» ЕНТ 2027 | Study Task',
    eyebrow: 'ЕНТ 2027 · профильный предмет', h1a: 'Профильная математика', h1b: 'ЕНТ 2027',
    lead: 'Все 18 тем спецификации НЦТ: от радикалов до векторов в пространстве. Теория, разбор, тренировка и два пробных варианта по 40 заданий.',
    facts: [['85', 'страниц'], ['18', 'тем'], ['1800', 'заданий в тестах']],
    tiles: [['Теория и разбор', 'Формулы, шесть примеров и типичные ошибки на каждую тему.', 'file'], ['Тренируемся', 'Шесть заданий и код для теста темы.', 'key'], ['Тесты в Telegram', 'Тест темы, итог каждого из 10 разделов, формулы в кабинете.', 'trophy'], ['Пробные варианты', 'Два варианта по 40 заданий в формате ЕНТ, с разбором.', 'list']],
    testSteps: [['Решите «Тренируемся»', 'Шесть заданий в конце темы. Ответы запишите буквами.'], ['Введите код', 'Буквы ваших ответов по порядку: так открывается тест темы (10 вопросов).'], ['Наберите 8 из 10', 'Откроется следующая тема, а после всех тем раздела итоговый тест раздела. Итоговый тест из 40 заданий, как на ЕНТ, открывает QR на последней странице.']],
    groups: [
      { name: 'Числа', items: [['Радикалы, числовые выражения', '6–8'], ['Степени', '9–11'], ['Тригонометрия', '12–14'], ['Алгебраические выражения', '15–17']] },
      { name: 'Уравнения', items: [['Линейные, квадратные, дробно-рациональные', '19–21'], ['Тригонометрические и иррациональные', '22–24'], ['Показательные и логарифмические', '25–27']] },
      { name: 'Системы уравнений', items: [['Системы с двумя переменными', '29–31'], ['Системы специальных уравнений', '32–34']] },
      { name: 'Неравенства и системы неравенств', items: [['Неравенства', '36–38'], ['Системы неравенств', '40–42']] },
      { name: 'Последовательности и анализ', items: [['Арифметическая и геометрическая прогрессии', '44–46'], ['Начала анализа и моделирование', '48–53']] },
      { name: 'Геометрия', items: [['Фигуры на плоскости', '55–57'], ['Метрические соотношения, векторы', '58–60'], ['Фигуры в пространстве', '62–64'], ['Объёмы и поверхности', '65–67'], ['Векторы в пространстве', '69–71']] },
    ],
    shotCaps: ['Обложка', 'Содержание', 'Теория', 'Разбор с чертежом', 'Тренировка и тест', 'Итоговый тест'],
    faq: [
      ['Как я получу пособие?', 'После оплаты откройте Telegram-бота по кнопке на странице и нажмите «Запустить». Бот пришлёт PDF, он останется в чате: можно скачать и распечатать.'],
      ['Как устроен итоговый тест?', '40 заданий из всех тем по нарастанию сложности: около 50% базовых, 30% средних и 20% повышенных. В приложении задания с одним ответом, а задания с несколькими ответами и на соответствие есть в двух пробных вариантах в самом пособии.'],
      ['Оплатил, а пособие не пришло', 'Подождите минуту и нажмите «Проверить оплату». Если файла нет, напишите нам в WhatsApp: пришлём вручную.'],
      ['Чем отличается от пособия по математической грамотности?', 'Это пособие для профильного предмета: 40 заданий на ЕНТ, до 50 баллов. Математическая грамотность обязательный предмет, 10 заданий.'],
    ],
    other: { href: '/posobie', cover: '/posobie/p1.jpg', title: 'Математическая грамотность', text: 'Первое пособие: обязательный предмет ЕНТ, 10 тем, 46 страниц, тесты в Telegram.', cta: 'Смотреть пособие' },
  },
};
const ICON = { file: FileText, list: ListChecks, key: KeyRound, trophy: Trophy } as const;

const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/ /g, ' ');
const store = (key: string, v: string | null) => { try { if (v) localStorage.setItem(key, v); else localStorage.removeItem(key); } catch { /* приватный режим */ } };
const saved = (key: string) => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
async function api<T>(url: string, body?: unknown): Promise<T> {
  const r = await fetch(url, body === undefined ? { cache: 'no-store' } : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error((data as { error?: string }).error || 'Ошибка. Попробуйте ещё раз.'), { manual: (data as { manual?: boolean }).manual });
  return data as T;
}
const card = 'rounded-3xl border-2 border-[#BFDBFE] bg-white';
const clay = { boxShadow: '0 5px 0 #93C5FD' };

export default function BookShop({ book = 'lit' }: { book?: BookId }) {
  const cfg = BOOKS[book];
  const [price, setPrice] = useState(cfg.defaultPrice);
  const [open, setOpen] = useState(false); const [step, setStep] = useState<Step>('form');
  const [order, setOrder] = useState<Order | null>(null);
  const [name, setName] = useState(''); const [phone, setPhone] = useState('+7 ');
  const [busy, setBusy] = useState(''); const [err, setErr] = useState(''); const [info, setInfo] = useState('');
  const [shot, setShot] = useState(-1); const [faq, setFaq] = useState(0);
  const poll = useRef<number | null>(null);
  const shots = cfg.shotCaps.map((cap, i) => ({ src: `${cfg.shots}/p${i + 1}.jpg`, cap }));

  useEffect(() => { document.title = cfg.docTitle; api<{ price: number; prices?: Record<BookId, number> }>('/api/book/shop/info').then((d) => setPrice(d.prices?.[cfg.id] ?? d.price)).catch(() => {}); }, [cfg]);

  const apply = useCallback((o: Order) => {
    setOrder(o);
    setStep(o.status === 'paid' ? 'done' : 'wait');
    if (o.status === 'paid') store(cfg.key, o.token);
  }, []);
  const refresh = useCallback(async (token: string, check = true) => {
    try {
      const o = await api<Order>(`/api/book/shop/order/${token}${check ? '?check=1' : ''}`);
      if (o.book && o.book !== cfg.id) { window.location.replace(`${BOOKS[o.book].path}${window.location.search}`); return; } /* заказ другого пособия: открываем его страницу */
      apply(o);
    } catch { store(cfg.key, null); }
  }, [apply, cfg]);

  /* возврат со страницы оплаты (?order=…) или сохранённый заказ */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search); const token = q.get('order') || saved(cfg.key);
    if (!token) return;
    setOpen(true); setStep('wait'); void refresh(token);
    if (q.get('failed')) setErr('Оплата не прошла. Можно попробовать ещё раз.');
  }, [refresh, cfg]);
  /* пока ждём оплату, спрашиваем статус каждые 5 секунд */
  useEffect(() => {
    if (step !== 'wait' || !order) return undefined;
    poll.current = window.setInterval(() => { void refresh(order.token); }, 5000);
    return () => { if (poll.current) window.clearInterval(poll.current); };
  }, [step, order, refresh]);
  useEffect(() => { document.body.style.overflow = open || shot >= 0 ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open, shot]);

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setErr(''); setBusy('order');
    try { const o = await api<Order>('/api/book/shop/order', { book: cfg.id, name, phone, website: String(new FormData(e.currentTarget).get('website') || '') }); store(cfg.key, o.token); setOrder(o); setStep(o.status === 'paid' ? 'done' : 'pay'); }
    catch (x) { setErr((x as Error).message); } finally { setBusy(''); }
  };
  const pay = async (kind: 'qr' | 'phone') => {
    if (!order) return; setErr(''); setInfo(''); setBusy(kind);
    try {
      const r = await api<Order & { payUrl: string; pushed: boolean; paid?: boolean }>(`/api/book/shop/order/${order.token}/pay`, { kind });
      if (r.paid) { apply(r); return; }
      if (kind === 'qr' && r.payUrl) { window.location.href = r.payUrl; return; }
      setInfo('Счёт отправлен в приложение Kaspi.kz. Откройте его, оплатите и вернитесь сюда: страница обновится сама.'); setStep('wait');
    } catch (x) { setErr((x as Error).message); if ((x as { manual?: boolean }).manual) setOrder({ ...order, autoPay: false }); } finally { setBusy(''); }
  };
  const iPaid = async () => { if (!order) return; setBusy('paid'); try { apply(await api<Order>(`/api/book/shop/order/${order.token}/paid`, {})); setInfo('Спасибо! Мы проверяем оплату и пришлём пособие в Telegram.'); } catch (x) { setErr((x as Error).message); } finally { setBusy(''); } };
  const start = () => { setErr(''); setInfo(''); if (!order) setStep('form'); setOpen(true); };

  const BuyButton = ({ className = '' }: { className?: string }) => (
    <button type="button" onClick={start} className={`lp-btn lp-btn-primary ${className}`}>Купить за {fmt(price)} ₸</button>
  );
  const o = cfg.other;

  return (
    <div className="lp" style={{ paddingBottom: 84 }}>
      <header className="lp-header"><div className="lp-wrap flex h-16 items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-2.5" aria-label="Study Task"><img src="/static/st-logo-3d.webp" alt="" width={58} height={40} className="h-10 w-auto object-contain" /><span className="text-lg font-extrabold text-[#172554]" style={HEAD}>Study Task</span></a>
        <div className="flex items-center gap-2">
          <a href={o.href} className="lp-navlink hidden sm:inline-flex">{o.title}</a>
          <BuyButton className="!min-h-[44px] !px-5 !py-2.5 !text-sm" />
        </div>
      </div></header>

      {/* первый экран */}
      <section className="lp-hero relative overflow-hidden">
        <div className="lp-wrap relative grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_.9fr] lg:py-20">
          <div>
            <span className="lp-eyebrow">{cfg.eyebrow}</span>
            <h1 className="mt-4 text-[2.3rem] font-extrabold leading-[1.05] tracking-tight text-[#172554] sm:text-6xl" style={HEAD}>{cfg.h1a}<br /><span className="text-[#2563EB]">{cfg.h1b}</span></h1>
            <p className="mt-5 max-w-lg text-lg text-[#1E3A5F]">{cfg.lead}</p>
            <div className="mt-6 grid max-w-md grid-cols-3 gap-3">
              {cfg.facts.map(([n, l]) => (<div key={l} className="rounded-2xl border-2 border-[#BFDBFE] bg-white px-3 py-3 text-center" style={{ boxShadow: '0 4px 0 #BFDBFE' }}><div className="text-2xl font-extrabold text-[#2563EB] sm:text-3xl" style={HEAD}>{n}</div><div className="mt-0.5 text-[12px] font-semibold leading-tight text-[#64748B]">{l}</div></div>))}
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <BuyButton />
              <div><div className="text-3xl font-extrabold text-[#172554]" style={HEAD}>{fmt(price)} ₸</div><div className="text-sm text-[#64748B]">PDF в Telegram сразу после оплаты</div></div>
            </div>
          </div>
          <button type="button" onClick={() => setShot(0)} className="mx-auto block w-full max-w-[400px] rotate-2 rounded-3xl border-2 border-[#BFDBFE] bg-white p-2 transition hover:rotate-0" style={{ boxShadow: '0 8px 0 #93C5FD' }} aria-label="Открыть обложку">
            <img src={`${cfg.shots}/p1.jpg`} alt={`Обложка пособия ${cfg.modalTitle}`} className="w-full rounded-2xl" />
          </button>
        </div>
      </section>

      {/* что внутри */}
      <section className="lp-section !py-14 bg-white"><div className="lp-wrap">
        <h2 className="lp-h2">Что внутри</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cfg.tiles.map(([t, d, ic]) => { const I = ICON[ic as keyof typeof ICON]; return (
            <div key={t} className="rounded-3xl border-2 border-[#BFDBFE] bg-[#EFF6FF] p-5" style={{ boxShadow: '0 4px 0 #BFDBFE' }}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2563EB] text-white" style={{ boxShadow: '0 3px 0 #1D4ED8' }}><I className="h-5 w-5" /></span>
              <div className="mt-3 text-lg font-extrabold text-[#172554]" style={HEAD}>{t}</div><p className="mt-1 text-[15px] leading-snug text-[#1E3A5F]">{d}</p>
            </div>); })}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {cfg.groups.map((g) => (
            <div key={g.name} className={`${card} p-5`}>
              <div className="text-sm font-extrabold uppercase tracking-wide text-[#2563EB]" style={HEAD}>{g.name}</div>
              <ul className="mt-3 grid gap-1.5">
                {g.items.map(([t, pg]) => (<li key={t} className="flex items-baseline justify-between gap-3 border-t border-[#EFF6FF] pt-1.5 text-[15px] font-semibold text-[#172554] first:border-0 first:pt-0"><span>{t}</span><span className="shrink-0 text-xs font-bold text-[#64748B]">стр. {pg}</span></li>))}
              </ul>
            </div>))}
        </div>
      </div></section>

      {/* тесты */}
      <section className="lp-section !py-14"><div className="lp-wrap">
        <h2 className="lp-h2">Тесты в Telegram</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cfg.testSteps.map(([t, d], i) => (
            <div key={t} className={`${card} p-6`} style={clay}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2563EB] font-extrabold text-white" style={HEAD}>{i + 1}</span>
              <div className="mt-4 text-lg font-extrabold text-[#172554]" style={HEAD}>{t}</div><p className="mt-1 text-[15px] leading-snug text-[#1E3A5F]">{d}</p>
            </div>))}
        </div>
      </div></section>

      {/* страницы */}
      <section className="lp-section !py-14 bg-white"><div className="lp-wrap">
        <h2 className="lp-h2">Страницы пособия</h2>
        <div className="-mx-5 mt-8 flex snap-x gap-4 overflow-x-auto px-5 pb-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {shots.map((s, i) => (
            <button key={s.src} type="button" onClick={() => setShot(i)} className="w-[72%] shrink-0 snap-center rounded-3xl border-2 border-[#BFDBFE] bg-white p-2 text-left transition hover:-translate-y-1 sm:w-[44%] lg:w-auto" style={{ boxShadow: '0 5px 0 #BFDBFE' }}>
              <img src={s.src} alt={s.cap} loading="lazy" className="w-full rounded-2xl" /><div className="px-2 pb-1 pt-2 text-sm font-bold text-[#172554]">{s.cap}</div>
            </button>))}
        </div>
      </div></section>

      {/* оплата */}
      <section className="lp-section !py-14"><div className="lp-wrap">
        <div className="lp-cta !text-left !p-8 sm:!p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl" style={HEAD}>Оплата</h2>
              <ul className="mt-5 grid gap-3 text-[16px] font-semibold text-blue-50">
                {[[QrCode, 'Kaspi: QR-код или ссылка на оплату'], [Smartphone, 'Или счёт прямо в приложение Kaspi.kz на ваш номер'], [Send, 'Подтверждение автоматически, PDF приходит в Telegram за секунды'], [ShieldCheck, 'Один платёж, без подписки и скрытых доплат']].map(([I, t]) => { const Ic = I as typeof QrCode; return (
                  <li key={t as string} className="flex items-start gap-3"><span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/15"><Ic className="h-4 w-4" /></span>{t as string}</li>); })}
              </ul>
              <p className="mt-5 text-sm text-blue-200">Не получается оплатить? Напишите в <a className="font-bold text-white underline" href="https://wa.me/77000373431" target="_blank" rel="noreferrer">WhatsApp</a>, подскажем и пришлём реквизиты.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-center" style={{ boxShadow: '0 6px 0 #93C5FD' }}>
              <div className="text-sm font-bold text-[#64748B]">{cfg.modalTitle}</div>
              <div className="mt-1 text-5xl font-extrabold text-[#172554]" style={HEAD}>{fmt(price)} ₸</div>
              <BuyButton className="mt-5 w-full" />
              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#64748B]"><Lock className="h-3.5 w-3.5" /> Безопасная оплата Kaspi</div>
            </div>
          </div>
        </div>
      </div></section>

      {/* второе пособие */}
      <section className="lp-section !py-10 bg-white"><div className="lp-wrap">
        <a href={o.href} className={`${card} group flex flex-col items-center gap-5 p-5 transition hover:-translate-y-0.5 sm:flex-row sm:p-6`} style={clay}>
          <img src={o.cover} alt="" loading="lazy" className="w-28 rounded-xl border border-[#BFDBFE] sm:w-32" />
          <div className="flex-1 text-center sm:text-left"><div className="text-xs font-extrabold uppercase tracking-wide text-[#2563EB]">Ещё пособие</div><div className="mt-1 text-xl font-extrabold text-[#172554]" style={HEAD}>{o.title}</div><p className="mt-1 text-[15px] text-[#1E3A5F]">{o.text}</p></div>
          <span className="lp-btn lp-btn-ghost !min-h-[46px] !px-5 !py-2.5 !text-sm">{o.cta} <ArrowRight className="h-4 w-4" /></span>
        </a>
      </div></section>

      <section className="lp-section !py-14"><div className="lp-wrap max-w-3xl">
        <h2 className="lp-h2">Вопросы</h2>
        <div className="mt-6 grid gap-3">
          {cfg.faq.map(([q, a], i) => (
            <div key={q} className="rounded-2xl border-2 border-[#BFDBFE] bg-white">
              <button type="button" onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-[16px] font-extrabold text-[#172554]" style={HEAD} aria-expanded={faq === i}>{q}<ChevronDown className={`h-5 w-5 shrink-0 text-[#2563EB] transition ${faq === i ? 'rotate-180' : ''}`} /></button>
              {faq === i && <p className="px-5 pb-4 text-[15px] leading-relaxed text-[#1E3A5F]">{a}</p>}
            </div>))}
        </div>
        <p className="mt-8 text-[15px] text-[#64748B]">Остались вопросы? Напишите в <a className="font-bold text-[#2563EB] underline" href="https://wa.me/77000373431" target="_blank" rel="noreferrer">WhatsApp</a> или Instagram <a className="font-bold text-[#2563EB] underline" href="https://instagram.com/studytask.kz" target="_blank" rel="noreferrer">@studytask.kz</a>.</p>
      </div></section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2ECFB] bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="flex items-center gap-3"><div className="text-xl font-extrabold text-[#172554]" style={HEAD}>{fmt(price)} ₸</div><BuyButton className="!min-h-[48px] flex-1 !py-3" /></div>
      </div>

      {shot >= 0 && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#172554]/80 p-4" onClick={() => setShot(-1)} role="dialog" aria-label="Страница пособия">
          <img src={shots[shot].src} alt={shots[shot].cap} className="max-h-full max-w-full rounded-2xl bg-white shadow-2xl" />
          <button type="button" onClick={() => setShot(-1)} aria-label="Закрыть" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#172554]"><X className="h-5 w-5" /></button>
        </div>)}

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#172554]/60 p-0 sm:items-center sm:p-4" onClick={(e) => { if (e.target === e.currentTarget && step !== 'wait') setOpen(false); }} role="dialog" aria-modal="true" aria-label="Покупка пособия">
          <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl" style={{ boxShadow: '0 8px 0 #93C5FD' }}>
            <div className="flex items-start justify-between gap-3">
              <div><div className="text-xl font-extrabold text-[#172554]" style={HEAD}>{step === 'done' ? 'Оплата получена 🎉' : cfg.modalTitle}</div>{step !== 'done' && <div className="text-sm text-[#64748B]">{fmt(price)} ₸ · PDF в Telegram</div>}</div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Закрыть" className="grid h-10 w-10 place-items-center rounded-full text-[#64748B] hover:bg-[#EFF6FF]"><X className="h-5 w-5" /></button>
            </div>
            {err && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-[14px] font-semibold text-rose-700">{err}</p>}
            {info && <p className="mt-4 rounded-xl bg-[#EFF6FF] px-3 py-2 text-[14px] font-semibold text-[#1E3A5F]">{info}</p>}

            {step === 'form' && (
              <form onSubmit={submit} className="mt-5 grid gap-3">
                <label className="grid gap-1 text-sm font-bold text-[#172554]">Ваше имя<input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={60} autoComplete="name" className="h-12 rounded-xl border-2 border-[#BFDBFE] px-3 text-base font-medium outline-none focus:border-[#2563EB]" placeholder="Айгуль" /></label>
                <label className="grid gap-1 text-sm font-bold text-[#172554]">Номер телефона (для счёта Kaspi)<input value={phone} onChange={(e) => setPhone(e.target.value)} required inputMode="tel" autoComplete="tel" className="h-12 rounded-xl border-2 border-[#BFDBFE] px-3 text-base font-medium outline-none focus:border-[#2563EB]" placeholder="+7 700 000 00 00" /></label>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <button type="submit" disabled={busy === 'order'} className="lp-btn lp-btn-primary mt-1 w-full disabled:opacity-60">{busy === 'order' ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Перейти к оплате'}</button>
                <p className="text-xs text-[#64748B]">Номер нужен, чтобы выставить счёт в Kaspi и найти ваш заказ. Мы не передаём его третьим лицам.</p>
              </form>)}

            {step === 'pay' && order && (
              <div className="mt-5 grid gap-3">
                <p className="text-[15px] text-[#1E3A5F]">Заказ <b>№{order.code}</b> для {order.name}. Как удобнее оплатить?</p>
                {order.autoPay ? (<>
                  <button type="button" onClick={() => pay('qr')} disabled={Boolean(busy)} className="lp-btn lp-btn-primary w-full disabled:opacity-60">{busy === 'qr' ? <Loader2 className="h-5 w-5 animate-spin" /> : <><QrCode className="h-5 w-5" /> Оплатить через Kaspi</>}</button>
                  <button type="button" onClick={() => pay('phone')} disabled={Boolean(busy)} className="lp-btn lp-btn-ghost w-full disabled:opacity-60">{busy === 'phone' ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Smartphone className="h-5 w-5" /> Счёт на мой телефон в Kaspi</>}</button>
                  <p className="text-xs text-[#64748B]">Откроется страница оплаты Kaspi (QR или ссылка). Или мы отправим счёт в приложение Kaspi.kz на номер {order.phone}.</p>
                </>) : (<>
                  <p className="rounded-xl bg-[#EFF6FF] px-3 py-3 text-[14px] text-[#1E3A5F]">Автоматическая оплата скоро заработает. Пока напишите нам в WhatsApp, мы отправим реквизиты для оплаты и пришлём пособие.</p>
                  <a className="lp-btn lp-btn-primary w-full" href={`https://wa.me/${order.whatsapp}?text=${encodeURIComponent(`Здравствуйте! Хочу купить пособие ${cfg.modalTitle}. Заказ №${order.code}, ${order.name}`)}`} target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" /> Написать в WhatsApp</a>
                  <button type="button" onClick={iPaid} disabled={busy === 'paid'} className="lp-btn lp-btn-ghost w-full">Я уже оплатил</button>
                </>)}
              </div>)}

            {step === 'wait' && order && (
              <div className="mt-5 grid gap-3 text-center">
                <Loader2 className="mx-auto h-9 w-9 animate-spin text-[#2563EB]" />
                <div className="text-lg font-extrabold text-[#172554]" style={HEAD}>Ждём подтверждения оплаты</div>
                <p className="text-[15px] text-[#1E3A5F]">Заказ №{order.code}. Страница обновится сама, как только оплата пройдёт. Можно сразу открыть бота: пособие придёт туда автоматически.</p>
                <a className="lp-btn lp-btn-primary w-full" href={order.botUrl} target="_blank" rel="noreferrer"><Send className="h-5 w-5" /> Открыть бота в Telegram</a>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => void refresh(order.token)} className="lp-btn lp-btn-ghost !min-h-[46px] !px-3 !py-2 !text-sm">Проверить оплату</button>
                  <button type="button" onClick={() => { setStep('pay'); setInfo(''); }} className="lp-btn lp-btn-ghost !min-h-[46px] !px-3 !py-2 !text-sm">Оплатить заново</button>
                </div>
                <button type="button" onClick={iPaid} disabled={busy === 'paid'} className="text-sm font-bold text-[#2563EB] underline">Оплатил, но не пришло</button>
              </div>)}

            {step === 'done' && order && (
              <div className="mt-5 grid gap-3">
                <p className="text-[15px] text-[#1E3A5F]">Спасибо, {order.name}! {order.delivered ? 'Пособие уже отправлено в Telegram.' : 'Осталось открыть бота: он пришлёт пособие файлом и откроет кабинет с тестами.'}</p>
                <a className="lp-btn lp-btn-primary w-full" href={order.botUrl} target="_blank" rel="noreferrer"><Send className="h-5 w-5" /> {order.delivered ? 'Открыть чат с ботом' : 'Получить пособие в Telegram'}</a>
                <p className="text-xs text-[#64748B]">Нажмите «Запустить» в боте. Если что-то не так, напишите в <a className="font-bold underline" href="https://wa.me/77000373431" target="_blank" rel="noreferrer">WhatsApp</a>, номер заказа №{order.code}.</p>
              </div>)}
          </div>
        </div>)}
    </div>
  );
}
