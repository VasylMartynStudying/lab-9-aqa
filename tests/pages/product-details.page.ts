import { type Page, type Locator } from '@playwright/test';

export class ProductDetailsPage {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  private readonly back: Locator;

  constructor(page: Page) {
    this.name = page.getByTestId('inventory-item-name');
    this.price = page.getByTestId('inventory-item-price');
    this.description = page.getByTestId('inventory-item-desc');
    this.back = page.getByTestId('back-to-products');
  }

  async backToProducts(): Promise<void> { await this.back.click(); }
}
