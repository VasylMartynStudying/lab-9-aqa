// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  test('Multiple items added are all listed with correct prices', async ({ inventoryPage, page }) => {
    // 1. Add Backpack, Bike Light and Bolt T-Shirt from inventory, then open the cart.
    await inventoryPage.addProducts(['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt']);
    await inventoryPage.header.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByRole('button', { name: 'Cart, 3 items' })).toBeVisible();

    // Three rows listed in the order added
    const names = page.getByRole('button', { name: /^View details for/ });
    await expect(names).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
    ]);

    // Prices and quantities
    await expect(page.getByText(/^\$\d+\.\d{2}$/)).toHaveText(['$29.99', '$9.99', '$15.99']);
    await expect(page.getByText('1', { exact: true })).toHaveCount(3);
  });
});
