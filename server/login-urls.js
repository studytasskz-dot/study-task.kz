// Адреса входа для администратора и преподавателя задаются переменными окружения (Render):
//   ADMIN_LOGIN_URL   — например /vhod-7f3k2  (можно указать и полный адрес https://study-task.kz/vhod-7f3k2)
//   TEACHER_LOGIN_URL — например /uchitel-9x4m
// Когда переменная задана, старый адрес (/admin_login, /teacher_login) перестаёт работать, а вход открывается только по новому.
// Если переменная не задана, остаётся прежний адрес (чтобы не потерять доступ до настройки).
// Вход ученика (/login) скрыт; включается переменной STUDENT_LOGIN_ENABLED=1.
// Сам секретный адрес нигде не попадает в код страниц и в список маршрутов: сервер отдаёт страницу входа только на точное совпадение пути.
const RESERVED = ['/', '/api', '/assets', '/static', '/admin', '/admin_login', '/teacher', '/teacher_login', '/student', '/parent', '/login', '/tg', '/posobie', '/book-app', '/test', '/report', '/career', '/privacy', '/robots.txt', '/sitemap.xml'];

export function normalizeLoginPath(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  let path = raw;
  if (/^https?:\/\//i.test(raw)) { try { path = new URL(raw).pathname; } catch { return ''; } }
  path = path.split(/[?#]/)[0].replace(/\/+$/, '');
  if (!path.startsWith('/')) path = `/${path}`;
  if (!/^\/[A-Za-z0-9._~-]+(\/[A-Za-z0-9._~-]+)*$/.test(path) || path.length > 120) return '';
  return path;
}

const clash = (path) => RESERVED.some((r) => r !== '/' && (path.toLowerCase() === r || path.toLowerCase().startsWith(`${r}/`)));

export function resolveLoginConfig(env = process.env, warn = console.warn) {
  const pick = (name, legacy) => {
    const set = String(env[name] || '').trim();
    if (!set) return { path: legacy, custom: false };
    const path = normalizeLoginPath(set);
    if (!path || clash(path)) { warn(`${name}: адрес «${set}» не подходит (нужны латиница, цифры, - _ . ~ и не служебный путь). Используется ${legacy}.`); return { path: legacy, custom: false }; }
    return { path, custom: true };
  };
  const admin = pick('ADMIN_LOGIN_URL', '/admin_login');
  const teacher = pick('TEACHER_LOGIN_URL', '/teacher_login');
  if (admin.path.toLowerCase() === teacher.path.toLowerCase()) { warn('ADMIN_LOGIN_URL и TEACHER_LOGIN_URL совпадают: у учителя оставлен прежний адрес /teacher_login.'); teacher.path = '/teacher_login'; teacher.custom = false; }
  return { admin, teacher, studentLogin: /^(1|true|yes|on)$/i.test(String(env.STUDENT_LOGIN_ENABLED || '')) };
}

/** Какую страницу входа запросили: 'admin_login' | 'teacher_login' | null. */
export function loginPageFor(config, requestPath) {
  const p = String(requestPath || '').replace(/\/+$/, '').toLowerCase();
  if (p === config.admin.path.toLowerCase()) return 'admin_login';
  if (p === config.teacher.path.toLowerCase()) return 'teacher_login';
  return null;
}

/** Вставляет в index.html настройки страницы (на странице входа ещё и её собственный адрес, чтобы вернуться на него после выхода). */
export function injectPageConfig(html, config, page, requestPath) {
  const cfg = { page: page || null, student: config.studentLogin, ...(page ? { path: String(requestPath || '').replace(/\/+$/, '') } : {}) };
  const tag = `<script>window.__ST__=${JSON.stringify(cfg).replace(/</g, '\\u003c')};</script>`;
  return html.includes('</head>') ? html.replace('</head>', `${tag}</head>`) : tag + html;
}
