import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { ProductDetailsPage } from '../pages/product-details.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { OrderOverviewPage } from '../pages/order-overview.page';

type Fixtures = {
  loginPage: LoginPage;
  catalog: InventoryPage;
  inventoryPage: InventoryPage;
  productPage: ProductDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  overviewPage: OrderOverviewPage;
  seedFaker: void;
};

function hash(s: string): number {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return Math.abs(h);
}

export const test = base.extend<Fixtures>({
  // Автоматична фікстура: власне початкове значення генератора для кожного тесту
  seedFaker: [async ({}, use, testInfo) => {
    faker.seed(hash(testInfo.titlePath.join(' > ')));
    await use();
  }, { auto: true }],

  loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
  // catalog — об’єкт без переходу (для тестів входу);
  // inventoryPage — той самий об’єкт із уже відкритою сторінкою каталогу
  catalog: async ({ page }, use) => { await use(new InventoryPage(page)); },
  inventoryPage: async ({ catalog }, use) => {
    await catalog.open();
    await use(catalog);
  },
  productPage: async ({ page }, use) => { await use(new ProductDetailsPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  overviewPage: async ({ page }, use) => { await use(new OrderOverviewPage(page)); },
});

export { expect };
