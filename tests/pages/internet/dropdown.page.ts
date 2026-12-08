import { type Page, type Locator } from '@playwright/test';

export class DropdownPage {
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(private readonly page: Page) {
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async open(): Promise<void> { await this.page.goto('/dropdown'); }
  async choose(value: '1' | '2'): Promise<void> { await this.dropdown.selectOption(value); }
}
