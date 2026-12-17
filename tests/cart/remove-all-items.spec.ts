// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  test('Remove all items one by one', async ({ inventoryPage, page }) => {
    // 1. Add two items, open cart, click Remove on each.
    await inventoryPage.addProducts(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/cart\.html/);

    const removeButtons = page.getByRole('button', { name: 'Remove' });
    await expect(removeButtons).toHaveCount(2);
    await removeButtons.first().click();
    await expect(removeButtons).toHaveCount(1);
    await removeButtons.first().click();

    // No item rows remain
    await expect(removeButtons).toHaveCount(0);
    await expect(page.getByRole('button', { name: /^View details for/ })).toHaveCount(0);

    // Cart badge disappears
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

    // Continue Shopping and Checkout buttons still visible
    await expect(page.getByRole('button', { name: 'Continue Shopping' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
  });
});
