import { type Page, type Locator } from '@playwright/test';
import { LineItem } from '../components/line-item.component';
import { OrderSummary } from '../components/order-summary.component';

export class OrderOverviewPage {
  readonly summary: OrderSummary;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(private readonly page: Page) {
    this.summary = new OrderSummary(page.locator('.summary_info'));
    this.items = page.locator('.cart_item');
    this.itemNames = this.items.locator('.inventory_item_name');
    this.itemPrices = this.items.locator('.inventory_item_price');
  }

  item(name: string): LineItem {
    const title = this.page.getByText(name, { exact: true });
    return new LineItem(this.items.filter({ has: title }));
  }
}
