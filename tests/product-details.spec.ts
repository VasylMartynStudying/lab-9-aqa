import { test, expect } from './fixtures';

// ЛР6, варіант 3: назва, ціна й опис на сторінці товару збігаються зі списком.
test.describe('Сторінка товару', () => {
  test('перехід за назвою товару: назва, ціна й опис збігаються зі списком', async ({
    page, inventoryPage, productPage,
  }) => {
    const card = inventoryPage.product('Sauce Labs Backpack');
    const listed = await card.details();

    await card.openByName();

    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await expect(productPage.name).toHaveText(listed.name);
    await expect(productPage.price).toHaveText(listed.price);
    await expect(productPage.description).toHaveText(listed.description);
  });

  test('перехід за зображенням іншого товару після сортування; повернення до каталогу', async ({
    page, inventoryPage, productPage,
  }) => {
    // Сортування змінює порядок: тест не залежить від позиції товару у списку
    await inventoryPage.sortBy('hilo');
    await expect(inventoryPage.priceLabels.first()).toHaveText('$49.99');
    const card = inventoryPage.product('Sauce Labs Onesie');
    const listed = await card.details();

    await card.openByImage();

    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await expect(productPage.name).toHaveText(listed.name);
    await expect(productPage.price).toHaveText(listed.price);
    await expect(productPage.description).toHaveText(listed.description);

    await productPage.backToProducts();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cards).toHaveCount(6);
  });
});
