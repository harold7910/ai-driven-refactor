import { type Page, type Locator } from '@playwright/test';
import { DROPDOWN_SELECT, DROPDOWN_SELECTED_OPTION } from '../locators/dropdown.locators';

export class DropdownPage {
  readonly page: Page;
  readonly dropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator(DROPDOWN_SELECT);
  }

  async goto(): Promise<void> {
    await this.page.goto('/dropdown');
  }

  async selectOption(value: string): Promise<void> {
    await this.dropdown.selectOption(value);
  }

  async getSelectedValue(): Promise<string> {
    return await this.dropdown.inputValue();
  }

  async getSelectedText(): Promise<string> {
    return (await this.page.locator(DROPDOWN_SELECTED_OPTION).textContent()) ?? '';
  }
}
