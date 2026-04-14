import { type Page, type Locator } from '@playwright/test';
import {
  ALERT_BUTTON,
  CONFIRM_BUTTON,
  PROMPT_BUTTON,
  RESULT_TEXT,
} from '../locators/javascript-alerts.locators';

export class JavaScriptAlertsPage {
  readonly page: Page;
  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly result: Locator;

  constructor(page: Page) {
    this.page = page;
    this.alertButton = page.locator(ALERT_BUTTON);
    this.confirmButton = page.locator(CONFIRM_BUTTON);
    this.promptButton = page.locator(PROMPT_BUTTON);
    this.result = page.locator(RESULT_TEXT);
  }

  async goto(): Promise<void> {
    await this.page.goto('/javascript_alerts');
  }

  async triggerAlert(): Promise<void> {
    await this.alertButton.click();
  }

  async triggerConfirm(): Promise<void> {
    await this.confirmButton.click();
  }

  async triggerPrompt(): Promise<void> {
    await this.promptButton.click();
  }

  async getResult(): Promise<string> {
    return (await this.result.textContent()) ?? '';
  }
}
