import { expect, type Locator, type Page } from '@playwright/test';

export class AuthPage {
  readonly page: Page;
  readonly registerUsername: Locator;
  readonly registerEmail: Locator;
  readonly registerPassword: Locator;
  readonly registerConfirmPassword: Locator;
  readonly registerSubmit: Locator;
  readonly registerMessage: Locator;
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginSubmit: Locator;
  readonly loginMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registerUsername = page.getByTestId('register-username');
    this.registerEmail = page.getByTestId('register-email');
    this.registerPassword = page.getByTestId('register-password');
    this.registerConfirmPassword = page.getByTestId('register-confirm-password');
    this.registerSubmit = page.getByTestId('register-submit');
    this.registerMessage = page.getByTestId('register-message');
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginSubmit = page.getByTestId('login-submit');
    this.loginMessage = page.getByTestId('login-message');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async registerUser(username: string, email: string, password: string, confirmPassword = password): Promise<void> {
    await this.registerUsername.fill(username);
    await this.registerEmail.fill(email);
    await this.registerPassword.fill(password);
    await this.registerConfirmPassword.fill(confirmPassword);
    await this.registerSubmit.click();
  }

  async loginUser(email: string, password: string): Promise<void> {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginSubmit.click();
  }

  async expectRegisterMessage(message: string): Promise<void> {
    await expect(this.registerMessage).toHaveText(message);
  }

  async expectLoginMessage(message: string): Promise<void> {
    await expect(this.loginMessage).toHaveText(message);
  }
}