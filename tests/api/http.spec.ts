import { test, expect } from '@playwright/test';
import { basicAuth } from '../data/auth';

// Тести згенеровано асистентом за запитом В (спершу таблиця кейсів, потім код)
// і прийнято після аудиту: див. ai-experiment/AUDIT.md.
const CODES = [200, 301, 404, 500];
const CONGRATS = 'Congratulations! You must have the proper credentials.';

test.describe('API: /status_codes', () => {
  for (const code of CODES) {
    test(`SC-0${CODES.indexOf(code) + 1}: /status_codes/${code} повертає статус ${code}`, { tag: '@api' }, async ({ request }) => {
      // maxRedirects: 0, щоб 301 не було проглинуто автоматичним переходом
      const response = await request.get(`/status_codes/${code}`, { maxRedirects: 0 });

      expect(response.status()).toBe(code);
      expect(await response.text()).toContain(`This page returned a ${code} status code`);
    });
  }

  test('SC-05: індексна сторінка містить посилання на всі чотири коди', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/status_codes');
    const body = await response.text();

    expect(response.status()).toBe(200);
    for (const code of CODES) expect(body).toContain(`status_codes/${code}`);
  });
});

test.describe('API: /basic_auth', () => {
  test('BA-01: без заголовка Authorization – 401 і виклик WWW-Authenticate', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/basic_auth');

    expect(response.status()).toBe(401);
    expect(response.headers()['www-authenticate']).toMatch(/^Basic/i);
    expect(await response.text()).not.toContain('Congratulations!');
  });

  test('BA-02: облікові дані admin/admin – 200 і повідомлення про успіх', { tag: '@api' }, async ({ request }) => {
    const response = await request.get('/basic_auth', {
      headers: { Authorization: basicAuth('admin', 'admin') },
    });

    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(CONGRATS);
  });

  const rejected = [
    { id: 'BA-03', title: 'неправильний пароль', login: 'admin', password: 'wrong' },
    { id: 'BA-04', title: 'порожній пароль', login: 'admin', password: '' },
    { id: 'BA-05', title: 'логін в іншому регістрі', login: 'Admin', password: 'admin' },
    { id: 'BA-06', title: 'неправильний логін', login: 'wrong', password: 'admin' },
    { id: 'BA-07', title: 'пароль в іншому регістрі', login: 'admin', password: 'Admin' },
  ];
  for (const { id, title, login, password } of rejected) {
    test(`${id}: ${title} – 401`, { tag: '@api' }, async ({ request }) => {
      const response = await request.get('/basic_auth', {
        headers: { Authorization: basicAuth(login, password) },
      });

      expect(response.status()).toBe(401);
      expect(await response.text()).not.toContain('Congratulations!');
    });
  }
});
