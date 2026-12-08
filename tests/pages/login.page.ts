import { type Page, type Locator } from '@playwright/test';

/** Способи знайти поле імені користувача (крок 2 лабораторної роботи № 6). */
export const USERNAME_STRATEGIES = [
  'за роллю',
  'за текстом-підказкою',
  'за тестовим атрибутом',
  'за CSS-селектором',
  'за XPath',
] as const;

export type UsernameStrategy = (typeof USERNAME_STRATEGIES)[number];

export class LoginPage {
  /** Відкрито лише для тесту, що порівнює способи пошуку поля. */
  readonly usernameBy: Record<UsernameStrategy, Locator>;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.usernameBy = {
      'за роллю': page.getByRole('textbox', { name: 'Username' }),
      'за текстом-підказкою': page.getByPlaceholder('Username'),
      'за тестовим атрибутом': page.getByTestId('username'),
      'за CSS-селектором': page.locator('#user-name'),
      'за XPath': page.locator('//form/div[1]/input'),
    };
    this.username = this.usernameBy['за текстом-підказкою'];
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.error = page.locator('[data-test="error"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async loginAs(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async submitEmpty(): Promise<void> {
    await this.submit.click();
  }
}
