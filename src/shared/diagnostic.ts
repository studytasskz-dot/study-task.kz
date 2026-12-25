// Подсчёт отчёта диагностики: правила описаны на странице «Как считается отчёт».
export type ErrKind = 'careless' | 'gap';
export type DiagChoice = { text: string; error: string | null; why: string };
export type DiagQuestion = {
  id: number; topic: string; programCodes: string; difficulty: 1 | 2 | 3; expectedSec: number; skill: 'calc' | 'concept' | 'logic' | 'visual';
  question: string; figure: string | null; choices: DiagChoice[]; correctIndex: number;
};
export type DiagData = {
  version: number; grade: number; keyTopics: string[]; title: string; durationMin: number; source: string;
  errorTypes: Record<string, { name: string; kind: ErrKind; desc: string }>;
  topics: Record<string, { name: string; tip: string }>;
  confidenceLevels: string[]; difficultyWeights: Record<string, number>; questions: DiagQuestion[];
};
export type Confidence = 'sure' | 'doubt' | 'guess';
export type DiagAnswer = { pick: number; conf: Confidence; sec: number }; // pick −1 = пропуск

export const STYLES: Record<string, { name: string; text: string; parents: string }> = {
  sprinter: { name: 'Спринтер', text: 'Решает быстро и уверенно, но часть баллов теряет на ровном месте: торопится и не проверяет. Знаний больше, чем показывает результат.', parents: 'Ребёнок быстрый и во многом правильный, но торопится: часть ошибок возникает не от незнания, а от спешки.' },
  perestrah: { name: 'Перестраховщик', text: 'Решает верно, но не доверяет себе: часто сомневается и тратит лишнее время. Нужна практика, которая вернёт уверенность.', parents: 'Ребёнок знает больше, чем думает: ответы в основном верные, но он сомневается. Важно возвращать уверенность.' },
  methodist: { name: 'Методист', text: 'Точен, ровно держит темп и проверяет себя. Следующий шаг: более сложные задачи.', parents: 'Ребёнок аккуратен и ровно держит темп. Пора давать задачи посложнее, чтобы не терять интерес.' },
  intuit: { name: 'Интуит', text: 'Берёт сильными сторонами и «чувством», но без системы проверки. Результат прыгает от темы к теме.', parents: 'У ребёнка есть сильные темы, но нет привычки проверять себя, поэтому результат нестабилен.' },
  guesser: { name: 'Угадайка', text: 'Много ответов наугад. Сначала нужна опора на базовые правила, а скорость и «хитрости» потом.', parents: 'Многие ответы даны наугад, значит базовые правила пока не закреплены. Сначала основа, потом скорость.' },
};
export const STYLES_KK: typeof STYLES = {
  sprinter: { name: 'Спринтер', text: 'Тез әрі сенімді шешеді, бірақ кейбір ұпайды жай жерден жоғалтады: асығады, тексермейді. Білімі нәтижесінен көп.', parents: 'Бала жылдам және көп жағдайда дұрыс жауап береді, бірақ асығады: қателердің бір бөлігі білмегеннен емес, асыққаннан шығады.' },
  perestrah: { name: 'Сақтанушы', text: 'Дұрыс шешеді, бірақ өзіне сенбейді: жиі күмәнданады және артық уақыт жұмсайды. Сенімділікті қайтаратын жаттығу қажет.', parents: 'Бала өзі ойлағаннан көп біледі: жауаптары негізінен дұрыс, бірақ күмәнданады. Сенімділікті қайтару маңызды.' },
  methodist: { name: 'Әдіскер', text: 'Дәл, қарқынын бірқалыпты ұстайды және өзін тексереді. Келесі қадам: күрделірек есептер.', parents: 'Бала мұқият және қарқынын бірқалыпты ұстайды. Қызығушылығы өшпеуі үшін күрделірек есептер беретін кез келді.' },
  intuit: { name: 'Интуит', text: 'Күшті жақтарымен және «түйсігімен» ұтады, бірақ тексеру жүйесі жоқ. Нәтиже тақырыптан тақырыпқа ауытқиды.', parents: 'Баланың күшті тақырыптары бар, бірақ өзін тексеру әдеті жоқ, сондықтан нәтижесі тұрақсыз.' },
  guesser: { name: 'Болжаушы', text: 'Көп жауапты болжап берген. Алдымен негізгі ережелерге сүйену керек, жылдамдық пен «айла-тәсілдер» кейін.', parents: 'Көп жауап болжаммен берілген, яғни негізгі ережелер әлі бекімеген. Алдымен негіз, содан кейін жылдамдық.' },
};
const SKIP = { name: 'Пропуск', kind: 'gap' as ErrKind, desc: 'Вопрос пропущен: ученик не знает, с чего начать.' };
const SKIP_KK = { name: 'Өткізіп жіберілді', kind: 'gap' as ErrKind, desc: 'Сұрақ өткізіп жіберілді: оқушы қайдан бастарын білмейді.' };
export const errInfo = (d: DiagData, e: string, lang: 'ru' | 'kk' = 'ru') => (e === 'skip' ? (lang === 'kk' ? SKIP_KK : SKIP) : d.errorTypes[e]);

export type Row = { id: number; topic: string; diff: number; skill: string; ok: boolean; err: string | null; why: string; text: string; conf: Confidence; sec: number; exp: number; q: string };
export type Report = ReturnType<typeof analyse>;

export function analyse(d: DiagData, answers: Record<number, DiagAnswer>, lang: 'ru' | 'kk' = 'ru') {
  const kz = lang === 'kk';
  const W = (x: number) => d.difficultyWeights[String(x)] ?? 1;
  const rows: Row[] = d.questions.map((q) => {
    const a = answers[q.id] ?? { pick: -1, conf: 'guess' as Confidence, sec: q.expectedSec };
    const c = a.pick >= 0 ? q.choices[a.pick] : null;
    return { id: q.id, topic: q.topic, diff: q.difficulty, skill: q.skill, ok: !!c && c.error === null, err: c ? c.error : 'skip', why: c ? c.why : kz ? 'Сұрақ өткізіп жіберілді' : 'Вопрос пропущен', text: c ? c.text : kz ? 'өткізілді' : 'пропущено', conf: a.conf, sec: Math.max(3, a.sec), exp: q.expectedSec, q: q.question };
  });
  const N = rows.length;
  const right = rows.filter((r) => r.ok).length;
  const wrong = rows.filter((r) => !r.ok);
  const kind = (e: string | null) => (e ? errInfo(d, e)?.kind : undefined);
  const careless = wrong.filter((r) => kind(r.err) === 'careless');
  const gaps = wrong.filter((r) => kind(r.err) !== 'careless');
  const attention = Math.round(100 * (1 - careless.length / N));
  const ratios = rows.map((r) => r.exp / r.sec).sort((a, b) => a - b);
  const med = N % 2 ? ratios[(N - 1) / 2] : (ratios[N / 2 - 1] + ratios[N / 2]) / 2;
  const speed = Math.max(0, Math.min(100, Math.round(60 * med)));
  const skill = (s: string) => { const rs = rows.filter((r) => r.skill === s); return rs.length ? Math.round(100 * rs.filter((r) => r.ok).length / rs.length) : 0; };
  const sure = rows.filter((r) => r.conf === 'sure');
  const conf = {
    sureRight: sure.filter((r) => r.ok).length, sureWrong: sure.filter((r) => !r.ok).length,
    unsureRight: rows.filter((r) => r.conf !== 'sure' && r.ok).length, unsureWrong: rows.filter((r) => r.conf !== 'sure' && !r.ok).length,
  };
  const sureShare = sure.length / N, guessShare = rows.filter((r) => r.conf === 'guess').length / N, acc = right / N;
  let style = 'intuit';
  if (guessShare >= 0.25) style = 'guesser';
  else if (speed >= 75 && attention <= 90) style = 'sprinter';
  else if (sureShare < 0.4 && acc >= 0.65) style = 'perestrah';
  else if (acc >= 0.8 && attention >= 90) style = 'methodist';
  const topics = Object.keys(d.topics).map((k) => {
    const rs = rows.filter((r) => r.topic === k);
    const tot = rs.reduce((s, r) => s + W(r.diff), 0), got = rs.filter((r) => r.ok).reduce((s, r) => s + W(r.diff), 0);
    return { key: k, name: d.topics[k].name, tip: d.topics[k].tip, n: rs.length, right: rs.filter((r) => r.ok).length, pct: Math.round(100 * got / tot), lost: tot - got };
  });
  const top3 = topics.filter((t) => t.lost > 0).sort((a, b) => b.lost - a.lost || a.pct - b.pct).slice(0, 3).map((t) => {
    const ws = wrong.filter((r) => r.topic === t.key);
    const count: Record<string, number> = {};
    ws.forEach((r) => { count[r.err ?? ''] = (count[r.err ?? ''] ?? 0) + 1; });
    const dominant = Object.keys(count).sort((a, b) => count[b] - count[a])[0];
    return { ...t, dominant, example: ws[0] };
  });
  const errs: Record<string, number> = {};
  wrong.forEach((r) => { errs[r.err ?? ''] = (errs[r.err ?? ''] ?? 0) + 1; });
  const rule = errs.rule ?? 0;
  const steps = [
    { label: kz ? 'Қазір' : 'Сейчас', score: right },
    { label: kz ? 'Мұқиятсыз қателерді түзетсе' : 'Если убрать невнимательные ошибки', score: right + careless.length },
    { label: kz ? 'Қате ережелерді жөндесе' : 'Если закрыть неверные правила', score: right + careless.length + rule },
    { label: kz ? 'Ұғымдар мен олқылықтарды талдаса' : 'Если разобрать понятия и пропуски', score: N },
  ].map((s) => ({ ...s, pct: Math.round(100 * s.score / N) }));
  const key = d.keyTopics;
  const kt = rows.filter((r) => key.includes(r.topic)).reduce((s, r) => s + W(r.diff), 0);
  const kg = rows.filter((r) => key.includes(r.topic) && r.ok).reduce((s, r) => s + W(r.diff), 0);
  const ready = Math.round(100 * kg / kt);
  return {
    N, right, acc: Math.round(100 * acc), wrongCount: wrong.length, carelessCount: careless.length, ruleCount: rule, gapOtherCount: gaps.length - rule,
    attention, speed, skills: { calc: skill('calc'), concept: skill('concept'), logic: skill('logic'), visual: skill('visual') },
    conf, style, sureShare: Math.round(100 * sureShare), topics, top3, errs, steps, ready, rows, minutes: Math.max(1, Math.round(rows.reduce((s, r) => s + r.sec, 0) / 60)),
  };
}

const PLANS_KK: Record<number, { title: string; text: string; lessons: string[]; horizon: string }> = {
  2: { title: 'Қолдау режимі', text: 'Негізі мықты. Репетитор әлсіз тұстарды бекітіп, нәтиже төмендемеуі үшін күрделірек есептер қосады.', lessons: ['1-сабақ: есептегі қателерді талдау', '2-сабақ: күрделірек есептер және шағын тест'], horizon: 'бағдар: тұрақты нәтижеге дейін 3–4 апта' },
  3: { title: 'Байсалды қарқын', text: 'Нәтижені төмен тартатын тақырыптар бар. Репетитормен оларды артық жүктемесіз жабуға болады.', lessons: ['1-сабақ: есептегі жаңа тақырып, қателерді талдаумен', '2-сабақ: жаттығу және бекіту', '3-сабақ: аралас есептер және шағын тест'], horizon: 'бағдар: 4–6 апта' },
  4: { title: 'Күшейтілген режим', text: 'Олқылықтар мұқиятсыз қателерден әлдеқайда көп. Репетитормен үнемі жұмыс істеу қажет, әйтпесе олар жинала береді.', lessons: ['1–2-сабақ: әлсіз тақырыптарды нөлден талдау', '3-сабақ: жаттығу және қатемен жұмыс', '4-сабақ: қайталау және бақылау шағын тесті'], horizon: 'бағдар: 6–8 апта' },
  5: { title: 'Қарқынды режим', text: 'Негізгі ережелер әлі бекімеген. Олқылықтар келесі сыныпта кедергі келтірмей тұрғанда, қазір айналысқан дұрыс.', lessons: ['1–3-сабақ: тірек тақырыптарды ретімен', '4-сабақ: жаттығу және қатемен жұмыс', '5-сабақ: қайталау және бақылау шағын тесті'], horizon: 'бағдар: 2–3 ай' },
};
export const tutorPlan = (rep: Report, lang: 'ru' | 'kk' = 'ru') => {
  const idx = 0.5 * rep.acc + 0.5 * rep.ready;
  const perWeek = idx >= 80 ? 2 : idx >= 65 ? 3 : idx >= 50 ? 4 : 5;
  const plans: Record<number, { title: string; text: string; lessons: string[]; horizon: string }> = {
    2: { title: 'Поддерживающий режим', text: 'База крепкая. Репетитор закрепит слабые места и добавит задачи повышенной сложности, чтобы результат не просел.', lessons: ['Занятие 1: разбор ошибок из отчёта', 'Занятие 2: задачи повышенной сложности и мини-тест'], horizon: 'ориентир: 3–4 недели до стабильного результата' },
    3: { title: 'Спокойный темп', text: 'Есть темы, которые тянут результат вниз. С репетитором их можно закрыть без перегрузки.', lessons: ['Занятие 1: новая тема из отчёта с разбором ошибок', 'Занятие 2: практика и закрепление', 'Занятие 3: смешанные задачи и мини-тест'], horizon: 'ориентир: 4–6 недель' },
    4: { title: 'Усиленный режим', text: 'Пробелов заметно больше, чем невнимательных ошибок. Нужна регулярная работа с репетитором, иначе они будут накапливаться.', lessons: ['Занятия 1–2: разбор слабых тем с нуля', 'Занятие 3: практика и работа над ошибками', 'Занятие 4: повторение и контрольный мини-тест'], horizon: 'ориентир: 6–8 недель' },
    5: { title: 'Интенсивный режим', text: 'Базовые правила пока не закреплены. Лучше заняться этим сейчас, пока пробелы не стали мешать в следующем классе.', lessons: ['Занятия 1–3: опорные темы по порядку', 'Занятие 4: практика и работа над ошибками', 'Занятие 5: повторение и контрольный мини-тест'], horizon: 'ориентир: 2–3 месяца' },
  };
  return { perWeek, ...(lang === 'kk' ? PLANS_KK[perWeek] : plans[perWeek]) };
};
