import { type Page, type Locator } from '@playwright/test';
import { ProductCard } from '../components/product-card.component';
import { Header } from '../components/header.component';
import { type OrderLine } from '../data/money';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly header: Header;
  readonly title: Locator;
  readonly cards: Locator;
  readonly priceLabels: Locator;
  private readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.title = page.getByTestId('title');
    this.cards = page.locator('.inventory_item');
    this.priceLabels = this.cards.locator('.inventory_item_price');
    this.sort = page.locator('[data-test="product-sort-container"]');
  }

  async open(): Promise<void> { await this.page.goto('/inventory.html'); }

  product(name: string): ProductCard {
    const title = this.page.getByText(name, { exact: true });
    return new ProductCard(this.cards.filter({ has: title }));
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sort.selectOption(option);
  }

  async prices(): Promise<number[]> {
    const texts = await this.priceLabels.allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }

  /** Додає товари до кошика й повертає їхні назви та ціни з каталогу. */
  async addProducts(names: readonly string[]): Promise<OrderLine[]> {
    const lines: OrderLine[] = [];
    for (const name of names) {
      const card = this.product(name);
      lines.push({ name, cents: await card.priceInCents() });
      await card.addToCart();
    }
    return lines;
  }
}
