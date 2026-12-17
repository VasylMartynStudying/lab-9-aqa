// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  test('Cart persists after page reload', async ({ inventoryPage, page }) => {
    // 1. Add two items, open cart, reload page.
    await inventoryPage.addProducts(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await page.reload();

    // Both items and badge 2 remain
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, 2 items' })).toBeVisible();
  });
});
