import { type Locator } from '@playwright/test';
import { toCents } from '../data/money';

export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  private readonly image: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('.inventory_item_name');
    this.price = root.locator('.inventory_item_price');
    this.description = root.locator('.inventory_item_desc');
    this.image = root.getByRole('img');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> { await this.addButton.click(); }
  async remove(): Promise<void> { await this.removeButton.click(); }
  async openByName(): Promise<void> { await this.name.click(); }
  async openByImage(): Promise<void> { await this.image.click(); }

  async priceInCents(): Promise<number> {
    return toCents(await this.price.innerText());
  }

  /** Назва, ціна й опис так, як їх показано в картці. */
  async details(): Promise<{ name: string; price: string; description: string }> {
    return {
      name: await this.name.innerText(),
      price: await this.price.innerText(),
      description: await this.description.innerText(),
    };
  }
}
