import { type Locator } from '@playwright/test';

const COLUMNS = { lastName: 0, firstName: 1, email: 2, due: 3 } as const;
export type Column = keyof typeof COLUMNS;

/** Таблиця даних, побудована від кореневого локатора конкретної таблиці. */
export class DataTable {
  readonly rows: Locator;
  private readonly headers: Locator;

  constructor(readonly root: Locator) {
    this.rows = root.locator('tbody tr');
    this.headers = root.locator('thead th');
  }

  cell(rowText: string, column: Column): Locator {
    return this.rows.filter({ hasText: rowText }).locator('td').nth(COLUMNS[column]);
  }

  async sortBy(column: Column): Promise<void> {
    await this.headers.nth(COLUMNS[column]).click();
  }

  /** Одноразове читання: тест спершу має дочекатися рядків. */
  async values(column: Column): Promise<string[]> {
    return this.rows.locator(`td:nth-child(${COLUMNS[column] + 1})`).allTextContents();
  }
}
