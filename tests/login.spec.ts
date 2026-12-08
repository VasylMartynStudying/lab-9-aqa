import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  // Тести входу починаються без збереженої сесії
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('користувач із коректними даними потрапляє до каталогу', { tag: '@smoke' }, async ({ page, loginPage, catalog }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(catalog.title).toHaveText('Products');
  });

  test('заблокований користувач отримує повідомлення про помилку', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({ page, loginPage }) => {
    await loginPage.submitEmpty();
    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory/);
  });
});
