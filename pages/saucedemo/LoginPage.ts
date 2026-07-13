import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByTestId('username');
    this.passwordInput = this.page.getByTestId('password');
    this.loginButton = this.page.getByTestId('login-button');
    this.errorMessage = this.page.getByTestId('error');
  }

  /**
   * Opens the LoginPage.
   */
  async open(): Promise<void> {
    await this.goto();
  }

  /**
   * Business action representing a complete authentication attempt.
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Business query representing retrieving login validation error feedback.
   */
  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.innerText()) ?? '';
  }
}
