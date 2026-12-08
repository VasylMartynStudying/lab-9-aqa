import { test, expect } from './fixtures';
import { makeCart, makeCustomer } from './data/factories';
import { PRODUCTS } from './data/products';
import { expectedTotals, formatCents } from './data/money';

// Варіант 3: сторінка огляду замовлення — сума, податок і загальна вартість
// мають відповідати доданим товарам.
test.describe('Варіант 3. Огляд замовлення', () => {
  const carts = [
    { title: 'один товар', pick: () => ['Sauce Labs Backpack'] },
    { title: 'випадковий набір із 2–4 товарів', pick: () => makeCart(2, 4) },
    { title: 'увесь каталог', pick: () => [...PRODUCTS] },
  ];

  for (const { title, pick } of carts) {
    test(`${title}: позиції та підсумки відповідають доданим товарам`, async ({
      page, inventoryPage, cartPage, checkoutPage, overviewPage,
    }) => {
      const added = await test.step('Додати товари до кошика', () =>
        inventoryPage.addProducts(pick()));

      await test.step('Перейти до огляду замовлення', async () => {
        await inventoryPage.header.openCart();
        await cartPage.checkout();
        await checkoutPage.fillCustomer(makeCustomer());
        await expect(page).toHaveURL(/checkout-step-two/);
      });

      await test.step('Перевірити позиції замовлення', async () => {
        await expect(overviewPage.itemNames).toHaveText(added.map((l) => l.name));
        await expect(overviewPage.itemPrices).toHaveText(added.map((l) => formatCents(l.cents)));
      });

      await test.step('Перевірити суму, податок і загальну вартість', async () => {
        const expected = expectedTotals(added);
        const { summary } = overviewPage;
        await expect(summary.itemTotal).toHaveText(`Item total: ${formatCents(expected.itemTotal)}`);
        await expect(summary.tax).toHaveText(`Tax: ${formatCents(expected.tax)}`);
        await expect(summary.total).toHaveText(`Total: ${formatCents(expected.total)}`);
      });
    });
  }

  test('видалений у кошику товар не входить до підсумків', async ({
    inventoryPage, cartPage, checkoutPage, overviewPage,
  }) => {
    const added = await inventoryPage.addProducts([
      'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie',
    ]);
    await inventoryPage.header.openCart();
    await cartPage.item('Sauce Labs Fleece Jacket').remove();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());

    const kept = added.filter((l) => l.name !== 'Sauce Labs Fleece Jacket');
    const expected = expectedTotals(kept);
    const { summary } = overviewPage;
    await expect(overviewPage.itemNames).toHaveText(kept.map((l) => l.name));
    await expect(summary.itemTotal).toHaveText(`Item total: ${formatCents(expected.itemTotal)}`);
    await expect(summary.tax).toHaveText(`Tax: ${formatCents(expected.tax)}`);
    await expect(summary.total).toHaveText(`Total: ${formatCents(expected.total)}`);
  });
});
