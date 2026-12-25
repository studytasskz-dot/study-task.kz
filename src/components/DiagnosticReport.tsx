import React, { useState } from 'react';
import { CheckCircle2, Copy, Instagram, MessageCircle, RotateCcw, Share2, Sparkles, XCircle } from 'lucide-react';
import { DiagData, Report, STYLES, STYLES_KK, errInfo, tutorPlan } from '../shared/diagnostic';
import { useLang, useX } from '../shared/testLang';
import { whatsappUrl } from '../constants';

const LOGO = '/static/ST.webp';
const card = 'clay-card space-y-4 p-6 sm:p-8';
const toneOf = (p: number) => (p >= 80 ? 'good' : p >= 60 ? 'mid' : 'bad');
const lessonsWord = (n: number, kk = false) => (kk ? 'сабақ' : n >= 5 ? 'занятий' : 'занятия');

function Radar({ values, labels }: { values: number[]; labels: string[] }) {
  const x = useX();
  const size = 300, cx = 150, cy = 150, r = 98, n = values.length;
  const pt = (i: number, k: number) => [cx + k * Math.sin((2 * Math.PI * i) / n), cy - k * Math.cos((2 * Math.PI * i) / n)];
  const poly = (k: (i: number) => number) => values.map((_, i) => pt(i, k(i)).map((v) => v.toFixed(1)).join(',')).join(' ');
  return (
    <svg viewBox={`-60 0 ${size + 120} ${size}`} className="mx-auto block h-auto w-full max-w-[420px]" role="img" aria-label={x('Профиль ученика по шести качествам', 'Оқушының алты қасиет бойынша профилі')}>
      {[25, 50, 75, 100].map((p) => <polygon key={p} points={poly(() => (r * p) / 100)} fill="none" stroke="currentColor" className="text-border" strokeWidth="1" />)}
      {values.map((_, i) => { const [x, y] = pt(i, r); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="currentColor" className="text-border" />; })}
      {labels.map((l, i) => { const [x, y] = pt(i, r + 26); return <text key={l} x={x} y={y + 4} textAnchor={Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end'} fontSize="12" fill="currentColor" className="text-navy">{l}</text>; })}
      <polygon points={poly((i) => (r * values[i]) / 100)} fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="2.5" className="text-primary" />
      {values.map((v, i) => { const [x, y] = pt(i, (r * v) / 100); return <circle key={i} cx={x} cy={y} r="4" fill="currentColor" className="text-primary" />; })}
    </svg>
  );
}

const Bar = ({ pct, tone = 'primary' }: { pct: number; tone?: 'good' | 'mid' | 'bad' | 'primary' }) => (
  <div className="h-2.5 overflow-hidden rounded-full bg-accent-light">
    <div className={`h-full rounded-full ${tone === 'good' ? 'bg-emerald-500' : tone === 'mid' ? 'bg-amber-500' : tone === 'bad' ? 'bg-rose-500' : 'bg-primary'}`} style={{ width: `${Math.max(2, pct)}%` }} />
  </div>
);

function Ring({ pct }: { pct: number }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 130 130" className="h-32 w-32 shrink-0" role="img" aria-label={`Результат ${pct}%`}>
      <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth="12" />
      <circle cx="65" cy="65" r={r} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(c * pct) / 100} ${c}`} transform="rotate(-90 65 65)" />
      <text x="65" y="74" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" fontFamily="inherit">{pct}%</text>
    </svg>
  );
}

export default function ReportView({ data, rep, shareId, createdAt, onRestart }: { data: DiagData; rep: Report; shareId: string; createdAt?: string; onRestart?: () => void }) {
  const [copied, setCopied] = useState(false);
  const lang = useLang();
  const x = useX();
  const kk = lang === 'kk';
  const r = rep;
  const style = (kk ? STYLES_KK : STYLES)[r.style];
  const plan = tutorPlan(r, lang);
  const url = `${window.location.origin}/report/${shareId}${kk ? '?lang=kk' : ''}`;
  const date = new Intl.DateTimeFormat(kk ? 'kk-KZ' : 'ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(createdAt ? new Date(createdAt) : new Date());
  const wa = whatsappUrl(`Здравствуйте! Прошёл(ла) диагностику ${data.grade} класса на study-task.kz: ${r.right} из ${r.N}. Рекомендуют ${plan.perWeek} ${lessonsWord(plan.perWeek)} в неделю. Отчёт: ${url}. Хочу записаться на бесплатный пробный урок.`);
  const waShare = `https://wa.me/?text=${encodeURIComponent(`Результат диагностики по математике (${data.grade} класс): ${url}`)}`;
  const copy = async () => {
    try {
      if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) await navigator.share({ title: x('Отчёт по диагностике', 'Диагностика есебі'), url });
      else { await navigator.clipboard.writeText(url); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    } catch { /* окно закрыто */ }
  };
  const nextGrade = data.grade + 1;
  const readyText = r.ready >= 80 ? x(`Готов к ${nextGrade} классу`, `${nextGrade}-сыныпқа дайын`) : r.ready >= 60 ? x('Почти готов: нужно подтянуть 2–3 темы', 'Дерлік дайын: 2–3 тақырыпты жетілдіру керек') : x(`Нужно закрыть базу до начала ${nextGrade} класса`, `${nextGrade}-сынып басталғанға дейін негізді жабу керек`);
  const weak = r.top3.map((t) => t.name);
  const split = [
    { v: r.right, c: 'bg-emerald-500', l: x('верно', 'дұрыс') },
    { v: r.carelessCount, c: 'bg-amber-500', l: x('по невнимательности', 'мұқиятсыздықтан') },
    { v: r.wrongCount - r.carelessCount, c: 'bg-violet-500', l: x('пробел в знании', 'білімдегі олқылық') },
  ];
  const [showReview, setShowReview] = useState(false);

  return (
    <div className="space-y-6 pb-32">
      {/* фирменная шапка */}
      <div className="flex items-center justify-between gap-3">
        <a href="/" className="flex items-center gap-3">
          <img src={LOGO} alt="StudyTask" width={46} height={46} className="h-11 w-11 rounded-xl border-2 border-navy bg-white object-contain" />
          <span className="font-display text-xl font-extrabold leading-none text-navy">Study<span className="text-primary">Task</span><span className="block text-[11px] font-bold uppercase tracking-wide text-muted">математика · физика · информатика</span></span>
        </a>
        <div className="text-right text-xs font-bold text-muted"><p>{x('Отчёт', 'Есеп')} № {shareId.slice(0, 6).toUpperCase()}</p><p>{date}</p></div>
      </div>

      {/* hero: результат + рекомендация */}
      <section className="overflow-hidden rounded-[28px] border-2 border-primary-dark text-white shadow-[0_8px_0_var(--color-clay-deep)]" style={{ background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary) 60%, var(--color-accent))' }}>
        <div className="flex flex-wrap items-center gap-6 p-6 sm:p-9">
          <Ring pct={r.acc} />
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-widest text-white/75">{x('Карта знаний', 'Білім картасы')} · {x(`${data.grade} класс`, `${data.grade}-сынып`)}</p>
            <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{x(`${r.right} из ${r.N} верно`, `${r.N} ішінен ${r.right} дұрыс`)}</h1>
            <p className="text-white/85">{x('Стиль решения', 'Шешу стилі')}: <b className="text-white">{style.name}</b> · {x(`готовность к ${nextGrade} классу`, `${nextGrade}-сыныпқа дайындығы`)} <b className="text-white">{r.ready}%</b></p>
          </div>
        </div>
        <div className="space-y-4 bg-white p-6 text-navy sm:p-9">
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-primary"><Sparkles className="h-4 w-4" /> {x('Рекомендация репетитора', 'Репетитор ұсынысы')}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-baseline gap-2"><span className="font-display text-6xl font-extrabold leading-none text-primary">{plan.perWeek}</span><span className="font-display text-xl font-extrabold">{kk ? 'сабақ аптасына' : `${lessonsWord(plan.perWeek)} в неделю`}</span></div>
            <div className="min-w-[220px] flex-1"><p className="font-display text-lg font-extrabold">{plan.title}</p><p className="text-sm text-muted">{plan.text}</p></div>
          </div>
          <ul className="grid gap-1.5 text-sm font-bold sm:grid-cols-2">{plan.lessons.map((l) => <li key={l} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />{l}</li>)}</ul>
          <p className="text-xs font-semibold text-muted">{plan.horizon[0].toUpperCase() + plan.horizon.slice(1)}{x('. Это рекомендация по результатам теста, точный план составит преподаватель на пробном уроке.', '. Бұл тест нәтижесі бойынша ұсыныс, нақты жоспарды оқытушы сынақ сабағында құрастырады.')}</p>
          <a href={wa} target="_blank" rel="noreferrer" className="clay-btn inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-lg font-extrabold text-white hover:bg-primary-dark sm:w-auto"><MessageCircle className="h-5 w-5" /> {x('Записаться на бесплатный пробный урок', 'Тегін сынақ сабағына жазылу')}</a>
        </div>
      </section>

      <section className={`${card} !space-y-5`}>
        <div>
          <p className="font-extrabold text-navy">{x(`Куда ушли ${r.wrongCount} потерянных баллов`, `Жоғалған ${r.wrongCount} ұпай қайда кетті`)}</p>
          <div className="my-2 flex h-4 overflow-hidden rounded-full bg-accent-light" role="img" aria-label={x('Распределение ответов', 'Жауаптардың таралуы')}>{split.map((s) => s.v > 0 && <div key={s.l} className={s.c} style={{ flex: s.v }} />)}</div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">{split.map((s) => <span key={s.l}><i className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-sm align-baseline ${s.c}`} /><b className="text-navy">{s.v}</b> {s.l}</span>)}</div>
        </div>
        {r.wrongCount > 0 && <p className="rounded-2xl bg-primary-light p-3 text-sm text-navy">{kk ? <><b>Бұл нені білдіреді.</b> Мұқиятсыз қателерді бала өзі түзете алады. Ереже мен ұғымдағы олқылықтар өздігінен жоғалмайды: оларды неғұрлым ұзақ жаппаса, жаңа тақырыптарда соғұрлым көбірек кедергі келтіреді. Сондықтан репетитормен тұрақты сабақ өтуді ұсынамыз.</> : <><b>Что это значит.</b> Невнимательные ошибки ребёнок может убрать сам. Пробелы в правилах и понятиях сами не исчезают: чем дольше их не закрывать, тем сильнее они мешают в новых темах. Поэтому мы и рекомендуем регулярные занятия с репетитором.</>}</p>}
      </section>

      <section className={`${card} grid gap-6 sm:grid-cols-2`}>
        <div><h3 className="font-display text-xl font-extrabold text-navy">{x('Профиль', 'Профиль')}</h3><p className="mb-2 text-sm text-muted">{x('Шесть качеств по результатам теста, 0–100.', 'Тест нәтижесі бойынша алты қасиет, 0–100.')}</p>
          <Radar values={[r.skills.calc, r.skills.concept, r.skills.logic, r.skills.visual, r.attention, r.speed]} labels={kk ? ['Есептеу', 'Ұғымдар', 'Есеп логикасы', 'Көрнекілік', 'Мұқияттылық', 'Жылдамдық'] : ['Вычисления', 'Понятия', 'Логика задач', 'Наглядность', 'Внимательность', 'Скорость']} /></div>
        <div className="space-y-3">
          <p className="text-sm text-muted">{x('Стиль решения', 'Шешу стилі')}</p>
          <p className="font-display text-3xl font-extrabold text-primary">{style.name}</p>
          <p className="text-navy">{style.text}</p>
          {([[x('Внимательность', 'Мұқияттылық'), r.attention, `${r.attention}%`], [x('Скорость', 'Жылдамдық'), r.speed, String(r.speed)], [x('Уверенных ответов', 'Сенімді жауаптар'), r.sureShare, `${r.sureShare}%`]] as [string, number, string][]).map(([l, v, t]) => (
            <div key={l} className="space-y-1"><div className="flex justify-between text-sm"><span>{l}</span><b>{t}</b></div><Bar pct={v} tone={toneOf(v)} /></div>
          ))}
          <p className="text-xs text-muted">{x('Стиль описывает поведение на этом тесте, а не характер ребёнка.', 'Стиль осы тесттегі мінез-құлықты сипаттайды, баланың мінезін емес.')}</p>
        </div>
      </section>

      {r.wrongCount > 0 && (
        <section className={card}>
          <h3 className="font-display text-xl font-extrabold text-navy">{x('Сколько баллов можно вернуть', 'Қанша ұпайды қайтаруға болады')}</h3>
          <p className="text-sm text-muted">{x('Результат, если закрывать причины по очереди.', 'Себептерді кезекпен жапқан жағдайдағы нәтиже.')}</p>
          {r.steps.map((s, i) => (<div key={s.label} className="space-y-1"><div className="flex justify-between text-sm font-bold"><span>{s.label}</span><span>{s.pct}%</span></div><Bar pct={s.pct} tone={i === 0 ? 'mid' : 'good'} /></div>))}
        </section>
      )}

      <section className={`${card} grid gap-6 sm:grid-cols-2`}>
        <div className="space-y-3"><h3 className="font-display text-xl font-extrabold text-navy">{x('Карта тем', 'Тақырыптар картасы')}</h3><p className="text-sm text-muted">{x('От слабых к сильным. Зелёный от 80%, жёлтый от 60%.', 'Әлсізден күштіге қарай. Жасыл 80%-дан, сары 60%-дан.')}</p>
          {[...r.topics].sort((a, b) => a.pct - b.pct).map((t) => (<div key={t.key} className="space-y-1"><div className="flex justify-between gap-2 text-sm font-bold"><span>{t.name}</span><span>{t.pct}%</span></div><Bar pct={t.pct} tone={toneOf(t.pct)} /><p className="text-xs text-muted">{x(`верно ${t.right} из ${t.n}`, `${t.n} ішінен ${t.right} дұрыс`)}</p></div>))}</div>
        <div className="space-y-3"><h3 className="font-display text-xl font-extrabold text-navy">{x('Уверенность и правильность', 'Сенімділік пен дұрыстық')}</h3><p className="text-sm text-muted">{x('Где ученик знает, а где ему только кажется.', 'Оқушы қай жерде біледі, қай жерде тек солай көрінеді.')}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {([[r.conf.sureRight, x('Уверен и прав: знание закреплено', 'Сенімді әрі дұрыс: білім бекіген'), 'bg-emerald-50 text-emerald-800'], [r.conf.sureWrong, x('Уверен, но ошибся: ложная уверенность, самый опасный случай', 'Сенімді, бірақ қателескен: жалған сенімділік, ең қауіпті жағдай'), 'bg-rose-50 text-rose-800'], [r.conf.unsureRight, x('Сомневался, но прав: знает больше, чем думает', 'Күмәнданған, бірақ дұрыс: ойлағаннан көп біледі'), 'bg-amber-50 text-amber-800'], [r.conf.unsureWrong, x('Сомневался и ошибся: честный пробел', 'Күмәнданған және қателескен: шын олқылық'), 'bg-accent-light text-muted']] as [number, string, string][]).map(([n, l, c]) => (<div key={l} className={`rounded-2xl p-3 ${c}`}><b className="font-display text-3xl leading-none">{n}</b><p className="mt-1 text-xs font-semibold">{l}</p></div>))}
          </div></div>
      </section>

      {r.top3.length > 0 && (
        <section className={card}>
          <h3 className="font-display text-xl font-extrabold text-navy">{x('Три точки роста', 'Өсудің үш нүктесі')}</h3><p className="text-sm text-muted">{x('Только то, что даст самый большой прирост.', 'Ең көп өсім беретіні ғана.')}</p>
          {r.top3.map((t, i) => (
            <article key={t.key} className="flex gap-4 rounded-2xl border-2 border-border bg-primary-light p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-display font-extrabold text-white">{i + 1}</span>
              <div className="space-y-1.5 text-sm text-navy">
                <h4 className="font-display text-lg font-extrabold">{t.name}</h4>
                <p>{kk ? <><b>Не болды.</b> «{t.example.q}» есебінде «{t.example.text}» жауабы таңдалды. {t.example.why}.</> : <><b>Что произошло.</b> В задаче «{t.example.q}» выбран ответ «{t.example.text}». {t.example.why}.</>}</p>
                <p><b>{x('Тип ошибки:', 'Қате түрі:')}</b> {errInfo(data, t.dominant, lang)?.name}. {x('Потеряно баллов:', 'Жоғалған ұпай:')} {Math.round(t.lost * 10) / 10}.</p>
                <p><b>{x('Что делать 10 минут в день.', 'Күніне 10 минут не істеу керек.')}</b> {t.tip}</p>
                <p className="rounded-xl bg-white px-3 py-2"><b className="text-primary">{x('С репетитором:', 'Репетитормен:')}</b> {kk ? 'тақырыпты сіздің қателеріңіз арқылы талдап, тәжірибеде бекітеміз, әдетте бұл' : 'разберём тему на ваших ошибках и закрепим на практике, обычно это'} {Math.max(2, Math.ceil(t.lost / 1.5))}–{Math.max(3, Math.ceil(t.lost / 1.5) + 1)} {kk ? 'сабақ.' : 'занятия.'}</p>
              </div>
            </article>
          ))}
        </section>
      )}

      <section className={`${card} !bg-primary-light`}>
        <h3 className="font-display text-xl font-extrabold text-navy">{x('Для родителей', 'Ата-аналарға')}</h3>
        <div className="flex flex-wrap items-center gap-4"><span className="font-display text-5xl font-extrabold text-primary">{r.ready}%</span><div><b className="text-navy">{readyText}</b><p className="text-sm text-muted">{x(`Готовность к материалу ${nextGrade} класса по ключевым темам`, `${nextGrade}-сынып материалына негізгі тақырыптар бойынша дайындық`)}</p></div></div>
        <p className="text-navy"><b>{x('Что мы увидели.', 'Біз не көрдік.')}</b> {style.parents}{weak.length > 0 ? x(` Сильнее всего это заметно в темах: ${weak.slice(0, 2).join(' и ')}.`, ` Бұл ең анық байқалатын тақырыптар: ${weak.slice(0, 2).join(' және ')}.`) : x(' Слабых мест по этой диагностике не найдено.', ' Бұл диагностика бойынша әлсіз тұстар табылған жоқ.')}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-4 text-navy"><b>{x('Дома, по 10 минут в день', 'Үйде, күніне 10 минуттан')}</b><ul className="mt-1 list-disc space-y-1 pl-5 text-sm"><li>{x('Проговаривать вслух, как проверить ответ.', 'Жауапты қалай тексеруді дауыстап айту.')}</li><li>{x('Хвалить за найденную свою ошибку.', 'Өз қатесін тапқаны үшін мақтау.')}</li><li>{x('Решать по 8–10 примеров на слабую тему.', 'Әлсіз тақырып бойынша 8–10 мысалдан шығару.')}</li></ul></div>
          <div className="rounded-2xl border-2 border-primary bg-white p-4 text-navy"><b className="text-primary">{kk ? `Репетитормен: аптасына ${plan.perWeek} сабақ` : `С репетитором: ${plan.perWeek} ${lessonsWord(plan.perWeek)} в неделю`}</b><ul className="mt-1 list-disc space-y-1 pl-5 text-sm"><li>{x('Преподаватель видит ваш отчёт и строит занятия по нему.', 'Оқытушы сіздің есебіңізді көріп, сабақты соған сүйеніп құрады.')}</li><li>{x('Пробелы закрываются быстрее, чем дома.', 'Олқылықтар үйдегіден тезірек жабылады.')}</li><li>{x('Результат виден по мини-тестам каждые 2 недели.', 'Нәтиже әр 2 апта сайынғы шағын тесттерден көрінеді.')}</li></ul></div>
        </div>
        <p className="text-sm text-navy">{x('Если тема не пошла за неделю, лучше разобрать её с преподавателем, чем повторять тот же способ дома.', 'Егер тақырып бір аптада жүрмесе, үйде сол тәсілді қайталағаннан гөрі оқытушымен талдаған жөн.')}</p>
      </section>

      <section className={card}>
        <button type="button" onClick={() => setShowReview((v) => !v)} aria-expanded={showReview} className="clay-btn inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-lg font-extrabold text-white hover:bg-primary-dark sm:w-auto">{showReview ? x('Скрыть разбор по вопросам', 'Сұрақтар бойынша талдауды жасыру') : x('Разбор по вопросам', 'Сұрақтар бойынша талдау')}</button>
        {showReview && (
          <ol className="space-y-2">
            {r.rows.map((row) => {
              const qq = data.questions.find((x) => x.id === row.id)!;
              return (
                <li key={row.id} className="flex items-start gap-3 rounded-xl bg-primary-light px-3 py-2">
                  {row.ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />}
                  <div className="text-sm text-navy"><p className="font-bold">{row.id}. {data.topics[row.topic].name}</p><p>{row.q}</p>{!row.ok && <p className="text-rose-700">{x('Ответ', 'Жауап')}: {row.text}. {row.why}. {x('Верный ответ', 'Дұрыс жауап')}: {qq.choices[qq.correctIndex].text}.</p>}</div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <section className={card}>
        <h3 className="font-display text-xl font-extrabold text-navy">{x('Ссылка на этот отчёт', 'Осы есепке сілтеме')}</h3>
        <p className="text-sm text-muted">{x('Отправьте мужу, жене или репетитору: отчёт откроется без регистрации.', 'Жұбайыңызға немесе репетиторға жіберіңіз: есеп тіркелусіз ашылады.')}</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label={x('Ссылка на отчёт', 'Есепке сілтеме')} className="min-w-0 flex-1 rounded-2xl border-2 border-border bg-white px-4 py-3 text-sm font-bold text-navy" />
          <button type="button" onClick={copy} className="clay-btn inline-flex items-center justify-center gap-2 bg-primary px-5 py-3 font-extrabold text-white hover:bg-primary-dark"><Copy className="h-4 w-4" /> {copied ? x('Скопировано', 'Көшірілді') : x('Скопировать', 'Көшіру')}</button>
          <a href={waShare} target="_blank" rel="noreferrer" className="clay-card-sm inline-flex items-center justify-center gap-2 px-5 py-3 font-extrabold text-navy hover:border-primary"><Share2 className="h-4 w-4" /> WhatsApp</a>
        </div>
        {onRestart && <button type="button" onClick={onRestart} className="inline-flex items-center gap-2 text-sm font-extrabold text-muted hover:text-primary"><RotateCcw className="h-4 w-4" /> {x('Пройти заново', 'Қайта тапсыру')}</button>}
      </section>

      <footer className="space-y-2 text-center text-sm text-muted">
        <img src={LOGO} alt="" width={40} height={40} className="mx-auto h-10 w-10 rounded-xl border-2 border-navy bg-white object-contain" />
        <p className="font-display text-lg font-extrabold text-navy">Study<span className="text-primary">Task</span></p>
        <p>{x('Центр математики, физики, информатики и программирования · Алматы', 'Математика, физика, информатика және бағдарламалау орталығы · Алматы')}</p>
        <p className="flex flex-wrap items-center justify-center gap-x-4"><a href="https://www.instagram.com/studytask.kz/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-primary"><Instagram className="h-4 w-4" /> @studytask.kz</a><a href={whatsappUrl('Здравствуйте!')} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-primary"><MessageCircle className="h-4 w-4" /> +7 700 037 34 31</a></p>
      </footer>

      {/* закреплённая панель: всегда на виду */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-primary-dark bg-white/95 px-4 pt-3 shadow-[0_-8px_24px_rgba(23,37,84,.12)] backdrop-blur" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))' }}>
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <p className="hidden min-w-0 flex-1 text-sm font-extrabold text-navy sm:block">{kk ? `Аптасына ${plan.perWeek} сабақ ұсынамыз. Алғашқы сабақ тегін.` : `Рекомендуем ${plan.perWeek} ${lessonsWord(plan.perWeek)} в неделю. Первое занятие бесплатно.`}</p>
          <a href={wa} target="_blank" rel="noreferrer" className="clay-btn inline-flex flex-1 items-center justify-center gap-2 bg-primary px-4 py-3 text-base font-extrabold text-white hover:bg-primary-dark sm:flex-none"><MessageCircle className="h-5 w-5" /> {x('Пробный урок', 'Сынақ сабағы')}</a>
          <button type="button" onClick={copy} className="clay-card-sm inline-flex items-center justify-center gap-2 px-4 py-3 font-extrabold text-navy hover:border-primary" aria-label={x('Поделиться отчётом', 'Есепті бөлісу')}><Share2 className="h-5 w-5" /><span className="hidden sm:inline">{copied ? x('Ссылка скопирована', 'Сілтеме көшірілді') : x('Поделиться', 'Бөлісу')}</span></button>
        </div>
      </div>
    </div>
  );
}
