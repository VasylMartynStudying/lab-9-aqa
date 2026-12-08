import { type Page, type Locator, type Download } from '@playwright/test';

export class DownloadPage {
  private readonly fileLinks: Locator;

  constructor(private readonly page: Page) {
    this.fileLinks = page.locator('.example a');
  }

  async open(): Promise<void> { await this.page.goto('/download'); }

  async downloadFirstFile(): Promise<Download> {
    // Очікування створюється до дії й не очікується (без await)
    const downloadPromise = this.page.waitForEvent('download');
    await this.fileLinks.first().click();
    return downloadPromise;
  }
}
