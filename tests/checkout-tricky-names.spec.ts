import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';
import names from './data/tricky-last-names.json';

// Дані згенеровано асистентом один раз і збережено у файл (див. звіт, крок 3):
// тест детермінований і не звертається до моделі під час прогону.
const accepted = names.filter(({ value }) => value !== '');
const rejected = names.filter(({ value }) => value === '');

test.beforeEach(async ({ inventoryPage, cartPage }) => {
  await inventoryPage.product('Sauce Labs Onesie').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();
});

// Непорожнє значення форма приймає й переходить до огляду замовлення
for (const { value, reason } of accepted) {
  test(`прізвище: ${reason}`, async ({ page, checkoutPage }) => {
    await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(checkoutPage.error).toHaveCount(0);
  });
}

// Порожнє значення форма відхиляє зрозумілою помилкою
for (const { value, reason } of rejected) {
  test(`прізвище: ${reason}`, async ({ page, checkoutPage }) => {
    await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

    await expect(checkoutPage.error).toContainText('Last Name is required');
    await expect(page).toHaveURL(/checkout-step-one/);
  });
}
