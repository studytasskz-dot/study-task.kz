// Пособия Study Task и их тесты в Telegram. Две книги (см. BOOKS в book-tests.js):
//   lit  — «10 из 10: Математическая грамотность», код 6767 или 676767 (QR в книге: t.me/<бот>?start=6767);
//   prof — «Профильная математика. ЕНТ 2027», код 7878 или 787878 (QR: t.me/<бот>?start=7878).
// Бот просит имя и после этого даёт кнопку «Перейти в кабинет». Тест N открывается кодом из пособия (буквы верных ответов к заданиям «Тренируемся» темы N); тест 2 и дальше ещё и при 8+ из 10 в предыдущем.
// В книге «Профильная математика» есть ещё итоговые тесты разделов (номер 100 + раздел): открываются, когда все темы раздела пройдены на 8+ из 10; задания берутся из банков этих тем.
// Кабинет и тесты работают внутри Telegram (Mini App, /book-app для lit и /book-app?b=prof для prof): вход по подписи Telegram (initData),
// каждый тест это 10 случайных заданий, порядок заданий и вариантов случайный. Участники никак не связаны с аккаунтами учеников, учителей и админов.
// Результаты lit лежат в самой записи участника (p.results, p.keys), результаты prof в p.books.prof.
import crypto from 'node:crypto';
import { BOOKS, SECTION_BASE, FINAL_N, TEST_SIZE, getBank } from './book-tests.js';

export const BOOK_CODE = BOOKS.lit.codes[0];
export const PASS_SCORE = 8;
const ATTEMPT_TTL = 3 * 3600 * 1000;
const CODE_TRIES = 5; const CODE_WINDOW = 10 * 60 * 1000; /* 5 неверных кодов за 10 минут, потом пауза */
/* буквы кода: латиница A–E, кириллические А, В, С, Е (похожи на латиницу) принимаем тоже */
const normalizeCode = (v) => String(v || '').toUpperCase().replace(/А/g, 'A').replace(/В/g, 'B').replace(/С/g, 'C').replace(/Е/g, 'E').replace(/[^A-E]/g, '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = crypto.randomInt(0, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const isSection = (n) => n > SECTION_BASE && n < FINAL_N;
const isFinal = (n) => n === FINAL_N;

export function createBookBot({ tgCall, say, getBook, save, notifyAdmins, publicUrl, verifyInitData }) {
  const attempts = new Map(); // attemptId -> { tgId, book, test, items: [{ id, correct, why }], exp }
  const cabinetUrl = (B) => (B.id === 'lit' ? `${publicUrl}/book-app` : `${publicUrl}/book-app?b=${B.id}`);
  const cabinetMarkup = (B) => ({ inline_keyboard: [[{ text: 'Перейти в кабинет', web_app: { url: cabinetUrl(B) } }]] });
  const normText = (text) => String(text || '').replace(/^\/start(@\w+)?\s*/i, '').replace(/[\s-]/g, '');
  const bookByCode = (text) => { const t = normText(text); return Object.values(BOOKS).find((B) => B.codes.includes(t)) || null; };
  const finalByCode = (text) => { const t = normText(text); return Object.values(BOOKS).find((B) => B.final?.codes.includes(t)) || null; };
  const isBookCode = (text) => Boolean(bookByCode(text) || finalByCode(text));
  const participant = (tgId) => getBook()[tgId] || null;
  /* состояние прохождения книги B у участника p: { results, keys } (для lit это сама запись участника) */
  const bs = (p, B) => (B.id === 'lit' ? ((p.results ||= {}), (p.keys ||= {}), p) : (((p.books ||= {})[B.id] ||= { results: {}, keys: {} })));
  const hasBank = (B, n) => Boolean(getBank(n, B.id));
  const scoreOk = (p, B, n) => (bs(p, B).results?.[n]?.best || 0) >= PASS_SCORE;
  const codeOk = (p, B, n) => Boolean(bs(p, B).keys?.[n]);
  const isOpen = (p, B, n) => hasBank(B, n) && codeOk(p, B, n) && (n === 1 || scoreOk(p, B, n - 1));
  const sectionOf = (B, n) => (isSection(n) ? B.sections?.find((s) => s.n === n - SECTION_BASE) || null : null);
  const sectionOpen = (p, B, s) => s.topics.every((t) => hasBank(B, t) && scoreOk(p, B, t));
  const tries = new Map(); // tgId -> [время неверной попытки]
  const setMenu = (chatId, B) => Promise.resolve(tgCall('setChatMenuButton', { chat_id: chatId, menu_button: { type: 'web_app', text: 'Кабинет', web_app: { url: cabinetUrl(B) } } })).catch(() => {});
  const cabinet = (chatId, text, B) => say(chatId, text, { reply_markup: cabinetMarkup(B) });
  const finalSize = (B) => B.final.plan.length;
  const finalIntro = (B) => `${finalSize(B)} заданий: ${B.id === 'prof' ? 'как на настоящем ЕНТ, по всем темам и по нарастанию сложности' : 'по одному заданию из каждой темы'}.`;
  const bookOf = (p) => (p?.last && Object.hasOwn(BOOKS, p.last) ? BOOKS[p.last] : BOOKS.lit);

  async function handleMessage(message, tgId, { linked }) {
    const chatId = message.chat.id; const text = String(message.text || '').trim();
    const book = getBook(); let p = participant(tgId);
    const F = finalByCode(text); const B = F || bookByCode(text);
    if (B) {
      if (p?.name) {
        p.last = B.id;
        if (F) { bs(p, B).final = true; await save(); void Promise.resolve(notifyAdmins?.(`📘 <b>Пособие (${esc(B.head[1])}): ${esc(p.name)}</b>: открыл итоговый тест`, false)).catch(() => {}); await cabinet(chatId, `🔓 <b>${esc(p.name)}</b>, итоговый тест открыт!\n\n${finalIntro(B)} Он в кабинете первым в списке.`, B); }
        else { await save(); await cabinet(chatId, `С возвращением, <b>${esc(p.name)}</b>! 👋\nВаши тесты ждут в кабинете.`, B); }
        void setMenu(chatId, B); return true;
      }
      book[tgId] = p = { name: '', awaitingName: true, pending: B.id, ...(F ? { pendingFinal: true } : {}), last: B.id, results: {}, at: new Date().toISOString() };
      await save();
      await say(chatId, `Добро пожаловать в тесты к пособию <b>${B.name}</b>! 📘\n\nКак вас зовут? Напишите своё имя.`);
      return true;
    }
    if (!p) return false;
    if (p.awaitingName) {
      const name = text.replace(/\s+/g, ' ').slice(0, 40);
      if (name.length < 2 || name.startsWith('/')) { await say(chatId, 'Напишите, пожалуйста, ваше имя (не меньше двух букв).'); return true; }
      const PB = Object.hasOwn(BOOKS, p.pending) ? BOOKS[p.pending] : BOOKS.lit;
      const wantFinal = Boolean(p.pendingFinal);
      p.name = name; p.awaitingName = false; p.last = PB.id; delete p.pending; delete p.pendingFinal; if (wantFinal) bs(p, PB).final = true; await save();
      if (wantFinal) {
        await cabinet(chatId, `Приятно познакомиться, <b>${esc(name)}</b>! ✅\n\n🔓 Итоговый тест открыт. ${finalIntro(PB)} Он в кабинете первым в списке. Остальные тесты открываются кодами из пособия: буквы верных ответов к заданиям «Тренируемся» каждой темы.`, PB);
      } else await cabinet(chatId, `Приятно познакомиться, <b>${esc(name)}</b>! ✅\n\nВаш кабинет готов. Чтобы открыть тест 1, введите в кабинете код: буквы верных ответов к заданиям «Тренируемся» темы 1 в пособии. Следующие тесты открываются так же (код темы) и после ${PASS_SCORE} из 10 в предыдущем.`, PB);
      void setMenu(chatId, PB);
      void Promise.resolve(notifyAdmins?.(`📘 <b>Пособие (${esc(PB.head[1])}): новый участник</b> ${esc(name)}`, false)).catch(() => {});
      return true;
    }
    if (/^\d{6}$/.test(text.replace(/[\s-]/g, '')) || linked) return false; // STID ученика обрабатывается как раньше
    await cabinet(chatId, 'Тесты и результаты в вашем кабинете 👇', bookOf(p));
    return true;
  }
  const handleCallback = async () => false; // тесты теперь внутри Mini App

  /* ───── Mini App ───── */
  const auth = (req) => {
    const user = verifyInitData?.(String(req.get('x-tg-init-data') || ''));
    const tgId = user?.id ? String(user.id) : ''; const p = tgId && participant(tgId);
    const id = String(req.get('x-book') || '').trim(); const B = Object.hasOwn(BOOKS, id) ? BOOKS[id] : BOOKS.lit;
    return p && p.name ? { tgId, p, B } : null;
  };
  function cabinetData(p, B) {
    const st = bs(p, B);
    const tests = B.topics.map((t, i) => {
      const n = i + 1; const r = st.results?.[n]; const best = r?.best || 0;
      const state = !hasBank(B, n) ? 'soon' : !isOpen(p, B, n) ? 'locked' : best >= PASS_SCORE ? 'passed' : 'open';
      /* условия открытия теста n: код темы n (всегда) и 8+ в тесте n−1 (с теста 2) */
      const step = { prev: n > 1 ? n - 1 : null, scoreOk: n > 1 ? scoreOk(p, B, n - 1) : true, codeOk: codeOk(p, B, n), codeLen: B.keys[n].length, canEnterCode: n === 1 || isOpen(p, B, n - 1) };
      return { n, kind: 'topic', tag: `Тест ${n}`, label: String(n), title: t.title, short: t.short, state, best, attempts: r?.attempts || 0, last: r?.last ?? null, step, note: '' };
    });
    for (const s of B.sections || []) {
      const n = SECTION_BASE + s.n; const r = st.results?.[n]; const best = r?.best || 0;
      const open = sectionOpen(p, B, s); const done = s.topics.filter((t) => scoreOk(p, B, t)).length;
      const list = s.topics.length === 1 ? `тему ${s.topics[0]}` : `темы ${s.topics.join(', ')}`;
      tests.push({ n, kind: 'section', tag: `Итог раздела ${s.n}`, label: `Р${s.n}`, title: `Раздел ${s.n}: ${s.name}`, short: s.name, state: !open ? 'locked' : best >= PASS_SCORE ? 'passed' : 'open', best, attempts: r?.attempts || 0, last: r?.last ?? null, step: null, note: open ? '' : `Откроется, когда пройдёте ${list} на ${PASS_SCORE}+ из 10 (пройдено ${done} из ${s.topics.length}).` });
    }
    if (st.final && B.final) {
      const r = st.results?.[FINAL_N];
      tests.unshift({ n: FINAL_N, kind: 'final', tag: 'Итоговый тест', label: '★', title: B.final.title, short: 'Итоговый тест', state: 'open', best: r?.best || 0, attempts: r?.attempts || 0, last: r?.last ?? null, size: finalSize(B), step: null, note: B.id === 'prof' ? '40 заданий, как на ЕНТ: от простых к сложным, темы по весу в экзамене.' : '10 заданий: по одному из каждой темы пособия.' });
    }
    return { name: p.name, passScore: PASS_SCORE, size: TEST_SIZE, book: { id: B.id, head: B.head, latex: B.latex }, tests };
  }
  /* задания итогового теста раздела: поровну из банков тем раздела, по кругу */
  function sectionPick(B, s) {
    const pools = s.topics.map((t) => shuffle(getBank(t, B.id).questions));
    const picked = []; let i = 0;
    while (picked.length < TEST_SIZE && pools.some((pl) => pl.length)) { const pl = pools[i % pools.length]; if (pl.length) picked.push(pl.shift()); i += 1; }
    return shuffle(picked);
  }
  /* итоговый тест: по плану [тема, уровень]; внутри темы стараемся брать разные виды заданий, при нехватке уровня берём ближайший */
  function finalPick(B) {
    const used = new Set(); const kinds = new Map(); const out = [];
    for (const [t, lvl] of B.final.plan) {
      const all = getBank(t, B.id).questions.filter((q) => !used.has(q.id));
      const seenK = kinds.get(t) || new Set();
      const rank = { A: 0, B: 1, C: 2 }; const want = lvl ? rank[lvl] : null;
      let pool = lvl ? all.filter((q) => q.level === lvl) : all;
      if (!pool.length) pool = [...all].sort((a, b) => Math.abs(rank[a.level] - want) - Math.abs(rank[b.level] - want)).filter((q, _, arr) => Math.abs(rank[q.level] - want) === Math.abs(rank[arr[0].level] - want));
      const fresh = pool.filter((q) => !seenK.has(q.kind)); const from = fresh.length ? fresh : pool;
      const q = from[crypto.randomInt(0, from.length)];
      used.add(q.id); seenK.add(q.kind); kinds.set(t, seenK); out.push(q);
    }
    return B.id === 'prof' ? out : shuffle(out);
  }
  function newAttempt(tgId, B, n) {
    for (const [id, a] of attempts) if (a.exp < Date.now()) attempts.delete(id);
    const s = sectionOf(B, n);
    const picked = isFinal(n) ? finalPick(B) : s ? sectionPick(B, s) : shuffle(getBank(n, B.id).questions).slice(0, TEST_SIZE);
    const items = []; const questions = [];
    for (const q of picked) {
      const options = shuffle([q.answer, ...q.wrong]);
      items.push({ id: q.id, correct: options.indexOf(q.answer), why: q.why });
      questions.push({ text: q.text, options, ...(q.figure ? { figure: q.figure } : {}) });
    }
    const attemptId = crypto.randomBytes(12).toString('base64url');
    attempts.set(attemptId, { tgId, book: B.id, test: n, items, exp: Date.now() + ATTEMPT_TTL });
    return { attemptId, questions };
  }
  const titleOf = (B, n) => { if (isFinal(n)) return B.final.title; const s = sectionOf(B, n); return s ? `Раздел ${s.n}: ${s.name}` : B.topics[n - 1]?.title; };
  const exists = (B, n) => (isFinal(n) ? Boolean(B.final) : isSection(n) ? Boolean(sectionOf(B, n)) : Boolean(B.topics[n - 1] && hasBank(B, n)));

  function registerRoutes(app) {
    const noAuth = (res) => res.status(401).json({ error: 'Откройте кабинет из Telegram-бота: нажмите «Перейти в кабинет».' });

    app.get('/api/book/app/me', (req, res) => {
      res.set('Cache-Control', 'no-store');
      const a = auth(req); if (!a) return noAuth(res);
      return res.json(cabinetData(a.p, a.B));
    });

    /* ввод кода из пособия: открывает следующий тест (вместе с результатом 8+ в предыдущем) */
    app.post('/api/book/app/code', async (req, res) => {
      res.set('Cache-Control', 'no-store');
      try {
        const a = auth(req); if (!a) return noAuth(res);
        const { B } = a; const n = Number(req.body?.n) || 0;
        if (isSection(n) || !B.topics[n - 1] || !hasBank(B, n)) return res.status(404).json({ error: 'Такого теста нет.' });
        if (n > 1 && !isOpen(a.p, B, n - 1)) return res.status(403).json({ error: `Сначала откройте тест ${n - 1}.` });
        if (codeOk(a.p, B, n)) return res.json({ ok: true, cabinet: cabinetData(a.p, B) });
        const now = Date.now(); const recent = (tries.get(a.tgId) || []).filter((t) => now - t < CODE_WINDOW);
        if (recent.length >= CODE_TRIES) { const wait = Math.ceil((CODE_WINDOW - (now - recent[0])) / 60000); return res.status(429).json({ error: `Слишком много неверных попыток. Попробуйте через ${wait} мин.` }); }
        const code = normalizeCode(req.body?.code); const key = B.keys[n];
        if (code.length !== key.length) return res.status(400).json({ error: `В коде ${key.length} ${key.length === 6 ? 'букв' : 'буквы'}: ответы на задания по порядку.` });
        if (code !== key) { recent.push(now); tries.set(a.tgId, recent); return res.status(400).json({ error: `Код неверный. Осталось попыток: ${Math.max(0, CODE_TRIES - recent.length)}. Проверьте ответы к заданиям «Тренируемся» темы ${n}.` }); }
        tries.delete(a.tgId);
        bs(a.p, B).keys[n] = true; await save();
        const unlocked = isOpen(a.p, B, n);
        void Promise.resolve(notifyAdmins?.(`📘 <b>Пособие (${esc(B.head[1])}): ${esc(a.p.name)}</b>: код темы ${n} введён${unlocked ? `, тест ${n} открыт` : ''}`, false)).catch(() => {});
        return res.json({ ok: true, opened: unlocked, cabinet: cabinetData(a.p, B) });
      } catch (error) { console.error('Book code:', error); return res.status(500).json({ error: 'Не удалось проверить код. Попробуйте ещё раз.' }); }
    });

    app.post('/api/book/app/start', (req, res) => {
      res.set('Cache-Control', 'no-store');
      const a = auth(req); if (!a) return noAuth(res);
      const { B } = a; const n = Number(req.body?.n) || 0;
      if (!exists(B, n)) return res.status(404).json({ error: 'Такого теста нет.' });
      if (isFinal(n) && !bs(a.p, B).final) return res.status(403).json({ error: 'Итоговый тест открывается секретным кодом из QR в конце пособия.' });
      const s = sectionOf(B, n);
      if (isFinal(n) ? false : s ? !sectionOpen(a.p, B, s) : !isOpen(a.p, B, n)) return res.status(403).json({ error: s ? `Итоговый тест откроется, когда все темы раздела пройдены на ${PASS_SCORE}+ из 10.` : `Тест ${n} откроется после кода темы ${n} из пособия${n > 1 ? ` и ${PASS_SCORE}+ из 10 в тесте ${n - 1}` : ''}.` });
      const { attemptId, questions } = newAttempt(a.tgId, B, n);
      return res.json({ test: n, title: titleOf(B, n), passScore: PASS_SCORE, attemptId, questions });
    });

    app.post('/api/book/app/submit', async (req, res) => {
      res.set('Cache-Control', 'no-store');
      try {
        const a = auth(req); if (!a) return noAuth(res);
        const { tgId, p, B } = a; const id = String(req.body?.attemptId || '');
        const attempt = attempts.get(id);
        if (!attempt || attempt.tgId !== tgId || attempt.book !== B.id) return res.status(400).json({ error: 'Тест устарел. Начните его заново.' });
        attempts.delete(id);
        const picked = Array.isArray(req.body?.answers) ? req.body.answers : [];
        let score = 0;
        const review = attempt.items.map((item, i) => { const choice = Number.isInteger(picked[i]) ? picked[i] : -1; const ok = choice === item.correct; if (ok) score += 1; return { correct: item.correct, picked: choice, ok, why: item.why }; });
        const st = bs(p, B); const t = attempt.test;
        const prev = st.results[t] || { best: 0, attempts: 0 };
        st.results[t] = { best: Math.max(prev.best, score), attempts: prev.attempts + 1, last: score, at: new Date().toISOString() };
        await save();
        const total = attempt.items.length;
        if (isFinal(t)) {
          const pct = Math.round((score / total) * 100);
          void Promise.resolve(cabinet(Number(tgId), `Итоговый тест: <b>${score} из ${total}</b> (${pct}%). ${pct >= 80 ? '🎉 Отличный результат!' : pct >= 50 ? 'Хороший уровень. Разберите ошибки и повторите слабые темы.' : 'Есть над чем поработать: вернитесь к темам пособия и пройдите тест ещё раз.'}`, B)).catch(() => {});
          void Promise.resolve(notifyAdmins?.(`📘 <b>Пособие (${esc(B.head[1])}): ${esc(p.name)}</b>: итоговый тест, ${score}/${total}`, false)).catch(() => {});
          return res.json({ score, total, passed: pct >= 80, final: true, nextOpen: false, needCode: false, codeLen: 0, best: st.results[t].best, review, cabinet: cabinetData(p, B) });
        }
        const passed = score >= PASS_SCORE; const sec = isSection(t);
        const hasNext = !sec && t < B.topics.length && hasBank(B, t + 1);
        const nextOpen = passed && hasNext && isOpen(p, B, t + 1); const needCode = passed && hasNext && !codeOk(p, B, t + 1);
        const label = sec ? `Итог раздела ${t - SECTION_BASE}` : `Тест ${t}`;
        void Promise.resolve(cabinet(Number(tgId), `${label}: <b>${score} из 10</b>. ${passed ? (nextOpen ? `🎉 Отлично! Тест ${t + 1} открыт.` : needCode ? `🎉 Отлично! Чтобы открыть тест ${t + 1}, введите в кабинете код темы ${t + 1}: ответы на задания «Тренируемся» этой темы в пособии.` : '🎉 Отлично!') : `Чтобы ${sec ? 'закрепить раздел' : 'открыть следующий тест'}, нужно набрать ${PASS_SCORE} из 10 и больше. Повторите тему и попробуйте ещё раз.`}`, B)).catch(() => {});
        void Promise.resolve(notifyAdmins?.(`📘 <b>Пособие (${esc(B.head[1])}): ${esc(p.name)}</b>: ${label.toLowerCase()}, ${score}/10`, false)).catch(() => {});
        return res.json({ score, total, passed, nextOpen, needCode, codeLen: B.keys[t + 1]?.length || 0, best: st.results[t].best, review, cabinet: cabinetData(p, B) });
      } catch (error) { console.error('Book submit:', error); return res.status(500).json({ error: 'Не удалось сохранить результат. Попробуйте ещё раз.' }); }
    });
  }

  const summary = () => Object.entries(getBook()).map(([tgId, p]) => ({ tgId, name: p.name, at: p.at, results: p.results, ...(p.books ? { books: p.books } : {}) }));
  return { isBookCode, bookByCode, participant, handleMessage, handleCallback, registerRoutes, summary };
}
