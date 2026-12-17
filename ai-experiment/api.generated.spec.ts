import { test, expect } from '@playwright/test';

test.describe('GET /status_codes/{code}', () => {
  for (const code of [200, 301, 404, 500]) {
    test(`SC: /status_codes/${code} повертає статус ${code}`, async ({ request }) => {
      const response = await request.get(`/status_codes/${code}`, { maxRedirects: 0 });
      expect(response.status()).toBe(code);
      expect(await response.text()).toContain(`This page returned a ${code} status code`);
    });
  }
});

test.describe('GET /status_codes', () => {
  test('SC-05: індексна сторінка повертає 200 і містить посилання на всі чотири коди', async ({ request }) => {
    const response = await request.get('/status_codes');
    expect(response.status()).toBe(200);
    const body = await response.text();
    for (const code of [200, 301, 404, 500]) {
      expect(body).toContain(`status_codes/${code}`);
    }
  });
});

test.describe('GET /basic_auth', () => {
  const SUCCESS_TEXT = 'Congratulations! You must have the proper credentials.';
  const basic = (login: string, password: string) =>
    'Basic ' + Buffer.from(`${login}:${password}`).toString('base64');

  test('BA-01: без заголовка Authorization повертає 401 і WWW-Authenticate', async ({ request }) => {
    const response = await request.get('/basic_auth');
    expect(response.status()).toBe(401);
    expect(response.headers()['www-authenticate']).toMatch(/^Basic/i);
    expect(await response.text()).not.toContain('Congratulations!');
  });

  test('BA-02: правильні облікові дані admin/admin повертають 200', async ({ request }) => {
    const response = await request.get('/basic_auth', {
      headers: { Authorization: basic('admin', 'admin') },
    });
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(SUCCESS_TEXT);
  });

  const negatives: { id: string; title: string; login: string; password: string }[] = [
    { id: 'BA-03', title: 'неправильний пароль', login: 'admin', password: 'wrong' },
    { id: 'BA-04', title: 'порожній пароль', login: 'admin', password: '' },
    { id: 'BA-05', title: 'логін в іншому регістрі (Admin)', login: 'Admin', password: 'admin' },
    { id: 'BA-06', title: 'неправильний логін', login: 'wrong', password: 'admin' },
    { id: 'BA-07', title: 'пароль в іншому регістрі (Admin)', login: 'admin', password: 'Admin' },
    { id: 'BA-08', title: 'порожні логін і пароль', login: '', password: '' },
  ];

  for (const { id, title, login, password } of negatives) {
    test(`${id}: ${title} повертає 401`, async ({ request }) => {
      const response = await request.get('/basic_auth', {
        headers: { Authorization: basic(login, password) },
      });
      expect(response.status()).toBe(401);
      expect(await response.text()).not.toContain('Congratulations!');
    });
  }
});
