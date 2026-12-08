import { type Page, type Locator } from '@playwright/test';

export class SecureAreaPage {
  readonly heading: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', { name: 'Secure Area', exact: true });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async logout(): Promise<void> { await this.logoutLink.click(); }
}
