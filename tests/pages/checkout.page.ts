import { type Page, type Locator } from '@playwright/test';
import { type Customer } from '../data/factories';

export class CheckoutPage {
  readonly error: Locator;
  readonly completeHeader: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    this.error = page.locator('[data-test="error"]');
    this.completeHeader = page.getByTestId('complete-header');
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  /** Заповнює форму покупця й переходить далі. */
  async fillCustomer(customer: Customer): Promise<void> {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async finish(): Promise<void> { await this.finishButton.click(); }
}
