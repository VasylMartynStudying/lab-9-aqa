// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  test('Cancel on checkout returns to cart with items intact', async ({ inventoryPage, page }) => {
    // 1. Add an item, click Checkout, then click Cancel.
    await inventoryPage.addProducts(['Sauce Labs Backpack']);
    await inventoryPage.header.openCart();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await page.getByRole('button', { name: 'Cancel' }).click();

    // Returned to /cart.html with the item still listed
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(1);
  });
});
