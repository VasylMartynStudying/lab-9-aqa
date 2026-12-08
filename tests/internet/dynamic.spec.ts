import { test, expect } from '../fixtures/internet';

test('елемент з’являється після динамічного завантаження', async ({ dynamicPage }) => {
  await dynamicPage.start();

  // Жодних пауз: очікувальне твердження саме дочекається появи
  await expect(dynamicPage.finish).toBeVisible({ timeout: 15_000 });
  await expect(dynamicPage.finish).toHaveText('Hello World!');
  // Індикатор завантаження має зникнути
  await expect(dynamicPage.loading).toBeHidden();
});
