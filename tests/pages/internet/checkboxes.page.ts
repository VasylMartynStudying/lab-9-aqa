import { type Page, type Locator } from '@playwright/test';

export class CheckboxesPage {
  readonly boxes: Locator;

  constructor(private readonly page: Page) {
    this.boxes = page.locator('#checkboxes input[type="checkbox"]');
  }

  async open(): Promise<void> { await this.page.goto('/checkboxes'); }

  box(index: number): Locator { return this.boxes.nth(index); }

  async setChecked(index: number, checked: boolean): Promise<void> {
    await this.box(index).setChecked(checked);
  }
}
