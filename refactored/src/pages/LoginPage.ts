import { type Page, type Locator } from '@playwright/test';
import {
  USERNAME_INPUT,
  PASSWORD_INPUT,
  SUBMIT_BUTTON,
  FLASH_MESSAGE,
  LOGOUT_BUTTON,
} from '../locators/login.locators';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly flashMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator(USERNAME_INPUT);
    this.passwordInput = page.locator(PASSWORD_INPUT);
    this.submitButton = page.locator(SUBMIT_BUTTON);
    this.flashMessage = page.locator(FLASH_MESSAGE);
    this.logoutButton = page.locator(LOGOUT_BUTTON);
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async getFlashMessage(): Promise<string> {
    return (await this.flashMessage.textContent()) ?? '';
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
