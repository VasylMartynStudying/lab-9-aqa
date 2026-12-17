import { test, expect } from './fixtures';
import { USERS } from './data/users';

test.describe('Візуальна регресія каталогу', () => {
  test('сторінка каталогу', { tag: '@visual' }, async ({ inventoryPage, page }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  });

  // Той самий еталон, але інший користувач: problem_user має неправильні зображення товарів.
  // test.fail() фіксує очікуване падіння: функціональні тести його не помічають, візуальний – ловить.
  test.describe('problem_user', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('каталог problem_user відрізняється від еталона', { tag: '@defect-demo' }, async ({
      loginPage, page,
    }) => {
      test.fail();
      await loginPage.open();
      await loginPage.loginAs(USERS.problem.username, USERS.problem.password);
      await expect(page).toHaveURL(/inventory\.html/);
      await expect(page).toHaveScreenshot('inventory.png', {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      });
    });
  });
});
