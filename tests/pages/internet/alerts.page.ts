import { type Page, type Locator } from '@playwright/test';

export class AlertsPage {
  readonly result: Locator;

  constructor(private readonly page: Page) {
    this.result = page.locator('#result');
  }

  async open(): Promise<void> { await this.page.goto('/javascript_alerts'); }

  // Обробник діалогу тест реєструє ДО виклику цих методів
  async triggerAlert(): Promise<void> { await this.trigger('Click for JS Alert'); }
  async triggerConfirm(): Promise<void> { await this.trigger('Click for JS Confirm'); }
  async triggerPrompt(): Promise<void> { await this.trigger('Click for JS Prompt'); }

  private async trigger(name: string): Promise<void> {
    await this.page.getByRole('button', { name }).click();
  }
}
