import { type Page, type Locator } from '@playwright/test';

export class UploadPage {
  readonly uploadedFiles: Locator;
  private readonly input: Locator;
  private readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.input = page.locator('#file-upload');
    this.submit = page.locator('#file-submit');
    this.uploadedFiles = page.locator('#uploaded-files');
  }

  async open(): Promise<void> { await this.page.goto('/upload'); }

  async upload(filePath: string): Promise<void> {
    await this.input.setInputFiles(filePath);
    await this.submit.click();
  }
}
