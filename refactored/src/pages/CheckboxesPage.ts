import { type Page, type Locator } from '@playwright/test';
import { CHECKBOXES } from '../locators/checkboxes.locators';

export class CheckboxesPage {
  readonly page: Page;
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkbox1 = page.locator(CHECKBOXES).nth(0);
    this.checkbox2 = page.locator(CHECKBOXES).nth(1);
  }

  async goto(): Promise<void> {
    await this.page.goto('/checkboxes');
  }

  async checkCheckbox1(): Promise<void> {
    await this.checkbox1.check();
  }

  async uncheckCheckbox2(): Promise<void> {
    await this.checkbox2.uncheck();
  }

  async isCheckbox1Checked(): Promise<boolean> {
    return await this.checkbox1.isChecked();
  }

  async isCheckbox2Checked(): Promise<boolean> {
    return await this.checkbox2.isChecked();
  }
}
