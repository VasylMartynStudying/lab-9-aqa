import { type Locator } from '@playwright/test';

/** Блок підсумків на сторінці огляду замовлення (варіант 3). */
export class OrderSummary {
  readonly payment: Locator;
  readonly shipping: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  constructor(readonly root: Locator) {
    this.payment = root.getByTestId('payment-info-value');
    this.shipping = root.getByTestId('shipping-info-value');
    this.itemTotal = root.getByTestId('subtotal-label');
    this.tax = root.getByTestId('tax-label');
    this.total = root.getByTestId('total-label');
  }
}
