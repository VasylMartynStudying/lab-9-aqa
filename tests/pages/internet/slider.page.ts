import { type Page, type Locator } from '@playwright/test';

export class SliderPage {
  readonly value: Locator;
  private readonly slider: Locator;

  constructor(private readonly page: Page) {
    this.slider = page.locator('input[type="range"]');
    this.value = page.locator('#range');
  }

  async open(): Promise<void> { await this.page.goto('/horizontal_slider'); }

  async moveToMinimum(): Promise<void> {
    await this.slider.focus();
    await this.slider.press('Home');
  }

  async stepRight(steps: number): Promise<void> {
    for (let i = 0; i < steps; i++) await this.slider.press('ArrowRight');
  }
}
