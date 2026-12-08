import { test, expect } from './fixtures';
import { USERNAME_STRATEGIES } from './pages/login.page';

// П'ять способів знайти поле імені користувача: кожен має знайти рівно один
// елемент і дозволити ввести текст.
test.describe('Локатори поля Username', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  for (const strategy of USERNAME_STRATEGIES) {
    test(`локатор ${strategy} знаходить поле й приймає ввід`, async ({ loginPage }) => {
      const field = loginPage.usernameBy[strategy];
      await expect(field).toHaveCount(1);
      await field.fill('standard_user');
      await expect(field).toHaveValue('standard_user');
    });
  }
});
