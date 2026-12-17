import { test, expect } from './fixtures';

// Початковий тест для агентів Playwright: приводить застосунок у робочий стан
// (сесія standard_user уже збережена проєктом setup), відкриває каталог.
test('seed', async ({ inventoryPage }) => {
  await expect(inventoryPage.title).toHaveText('Products');
});
