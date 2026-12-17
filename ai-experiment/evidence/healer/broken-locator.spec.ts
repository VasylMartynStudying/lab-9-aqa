// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  test('Continue Shopping returns to inventory and keeps cart', async ({ inventoryPage, page }) => {
    // 1. Add an item, open cart, click 'Continue Shopping'.
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByRole('button', { name: /^Cart/ }).click();
    await expect(page).toHaveURL(/cart\.html/);
    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    // URL is /inventory.html
    await expect(page).toHaveURL(/inventory\.html/);

    // Badge still shows 1 and the item's button reads 'Remove'
    await expect(page.getByRole('button', { name: 'Cart, 1 item' })).toBeVisible();
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toHaveText('Remove');
  });
});
