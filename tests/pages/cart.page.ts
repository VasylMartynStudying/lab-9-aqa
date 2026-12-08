import { type Page, type Locator } from '@playwright/test';
import { LineItem } from '../components/line-item.component';

export class CartPage {
  readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(name: string): LineItem {
    const title = this.page.getByText(name, { exact: true });
    return new LineItem(this.items.filter({ has: title }));
  }

  async checkout(): Promise<void> { await this.checkoutButton.click(); }
}
