import { type Page, type Locator } from '@playwright/test';

// Локатори: поля — за мітками, кнопки — за роллю, повідомлення — за регіоном
// із aria-label="Messages".
export class SecureLoginPage {
  readonly messages: Locator;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;

  constructor(private readonly page: Page) {
    this.messages = page.getByRole('region', { name: 'Messages' });
    this.username = page.getByLabel('Username');
    this.password = page.getByLabel('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
  }

  async open(): Promise<void> { await this.page.goto('/login'); }

  async loginAs(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }
}
