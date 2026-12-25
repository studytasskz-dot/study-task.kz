/* Настройки, которые сервер вставляет в страницу (server/login-urls.js): какая страница входа открыта и виден ли вход ученика. */
type SiteCfg = { page: 'admin_login' | 'teacher_login' | null; student: boolean; path?: string };
declare global { interface Window { __ST__?: SiteCfg } }

const cfg = (): SiteCfg => (typeof window !== 'undefined' && window.__ST__) || { page: null, student: Boolean(import.meta.env.DEV) };
const KEYS = { admin: 'study_task_admin_login_path', teacher: 'study_task_teacher_login_path' } as const;

export const loginPage = () => cfg().page;
export const studentLoginEnabled = () => cfg().student;

/** Секретные адреса входа больше не запоминаются на устройстве: иначе /admin и /teacher сами уводили бы на них. Заодно чистим то, что запомнили раньше. */
export function rememberLoginPath() {
  try { localStorage.removeItem(KEYS.admin); localStorage.removeItem(KEYS.teacher); } catch { /* приватный режим: ничего страшного */ }
}

/** Куда вести человека на вход. Секретные адреса нигде не зашиты и не запоминаются: после выхода или окончания сеанса открывается лендинг, а в админку и кабинет учителя заходят по своей ссылке. */
export function loginPath(role: 'student' | 'teacher' | 'admin'): string {
  if (role === 'student') return studentLoginEnabled() ? '/login' : '/';
  return '/';
}
