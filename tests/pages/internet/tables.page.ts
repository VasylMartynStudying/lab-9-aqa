import { type Page } from '@playwright/test';
import { DataTable } from '../../components/data-table.component';

export class TablesPage {
  readonly first: DataTable;

  constructor(private readonly page: Page) {
    this.first = new DataTable(page.locator('#table1'));
  }

  async open(): Promise<void> { await this.page.goto('/tables'); }
}
