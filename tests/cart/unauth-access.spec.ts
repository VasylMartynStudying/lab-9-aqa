// spec: specs/cart-page.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '../fixtures';

test.describe('Cart page', () => {
  // Fresh context without the saved standard_user session
  test.use({ storageState: { cookies: [], origins: [] } });

  test('Unauthenticated access to cart is blocked', async ({ page }) => {
    // 1. In a fresh context without login navigate to /cart.html.
    await page.goto('/cart.html');

    // Redirected to login with an error message
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('error')).toContainText(
      "You can only access '/cart.html' when you are logged in.",
    );
  });
});
