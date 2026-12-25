import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLoginPath, resolveLoginConfig, loginPageFor, injectPageConfig } from '../server/login-urls.js';

const quiet = () => {};
test('адреса входа: без переменных остаются прежние, вход ученика скрыт', () => {
  const c = resolveLoginConfig({}, quiet);
  assert.deepEqual([c.admin.path, c.teacher.path, c.studentLogin], ['/admin_login', '/teacher_login', false]);
  assert.equal(loginPageFor(c, '/admin_login'), 'admin_login'); assert.equal(loginPageFor(c, '/teacher_login/'), 'teacher_login'); assert.equal(loginPageFor(c, '/login'), null);
});
test('адреса входа из ADMIN_LOGIN_URL и TEACHER_LOGIN_URL: старые перестают работать', () => {
  const c = resolveLoginConfig({ ADMIN_LOGIN_URL: 'https://study-task.kz/vhod-7F3k2/', TEACHER_LOGIN_URL: 'uchitel-9x4m' }, quiet);
  assert.equal(c.admin.path, '/vhod-7F3k2'); assert.equal(c.teacher.path, '/uchitel-9x4m');
  assert.equal(loginPageFor(c, '/vhod-7f3k2'), 'admin_login'); assert.equal(loginPageFor(c, '/uchitel-9x4m'), 'teacher_login');
  assert.equal(loginPageFor(c, '/admin_login'), null); assert.equal(loginPageFor(c, '/teacher_login'), null);
});
test('плохие адреса отклоняются', () => {
  const warns = []; const c = resolveLoginConfig({ ADMIN_LOGIN_URL: '/api/x', TEACHER_LOGIN_URL: '/admin' }, (m) => warns.push(m));
  assert.equal(c.admin.path, '/admin_login'); assert.equal(c.teacher.path, '/teacher_login'); assert.equal(warns.length, 2);
  assert.equal(normalizeLoginPath('/a b'), ''); assert.equal(normalizeLoginPath('/..//x'), '');
  const same = resolveLoginConfig({ ADMIN_LOGIN_URL: '/same-1', TEACHER_LOGIN_URL: '/Same-1' }, quiet); assert.equal(same.teacher.path, '/teacher_login');
});
test('в страницу вставляются настройки, адрес входа только на самой странице входа', () => {
  const c = resolveLoginConfig({ STUDENT_LOGIN_ENABLED: '1', ADMIN_LOGIN_URL: '/vhod-1' }, quiet);
  const a = injectPageConfig('<html><head></head></html>', c, 'admin_login', '/vhod-1');
  assert.match(a, /window\.__ST__=\{"page":"admin_login","student":true,"path":"\/vhod-1"\}/);
  const home = injectPageConfig('<html><head></head></html>', c, null, '/');
  assert.ok(!home.includes('vhod-1'));
});
