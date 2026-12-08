import { test, expect } from '../fixtures/internet';
import { SECURE_USER } from '../data/secure-users';

// ЛР7, варіант 3: /login — вхід із коректними та некоректними даними.
test.describe('Вхід до захищеної області (/login)', () => {
  test('коректні дані: повідомлення про успіх і кнопка виходу', async ({ page, secureLogin, secureArea }) => {
    await secureLogin.loginAs(SECURE_USER.username, SECURE_USER.password);

    await expect(page).toHaveURL(/\/secure$/);
    await expect(secureLogin.messages).toContainText('You logged into a secure area!');
    await expect(secureArea.heading).toBeVisible();
    await expect(secureArea.logoutLink).toBeVisible();
  });

  const invalid = [
    { title: 'невірне ім’я', username: 'wronguser', password: SECURE_USER.password, message: 'Your username is invalid!' },
    { title: 'невірний пароль', username: SECURE_USER.username, password: 'wrongpassword', message: 'Your password is invalid!' },
  ];

  for (const { title, username, password, message } of invalid) {
    test(`${title}: повідомлення про помилку, кнопки виходу немає`, async ({ page, secureLogin, secureArea }) => {
      await secureLogin.loginAs(username, password);

      await expect(secureLogin.messages).toContainText(message);
      await expect(page).toHaveURL(/\/login$/);
      await expect(secureArea.logoutLink).toHaveCount(0);
    });
  }

  test('вихід із системи повертає на сторінку входу', async ({ page, secureLogin, secureArea }) => {
    await secureLogin.loginAs(SECURE_USER.username, SECURE_USER.password);
    await secureArea.logout();

    await expect(page).toHaveURL(/\/login$/);
    await expect(secureLogin.messages).toContainText('You logged out of the secure area!');
    await expect(secureArea.logoutLink).toHaveCount(0);
  });
});
