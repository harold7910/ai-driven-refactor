import { type Page, type Locator } from '@playwright/test';
import {
  CHECKBOX,
  CHECKBOX_BUTTON,
  TEXT_INPUT,
  INPUT_BUTTON,
  MESSAGE,
} from '../locators/dynamic-controls.locators';
import { waitForActionToComplete } from '../helpers/wait.helpers';

export class DynamicControlsPage {
  readonly page: Page;
  readonly checkbox: Locator;
  readonly checkboxButton: Locator;
  readonly textInput: Locator;
  readonly inputButton: Locator;
  readonly message: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkbox = page.locator(CHECKBOX);
    this.checkboxButton = page.locator(CHECKBOX_BUTTON);
    this.textInput = page.locator(TEXT_INPUT);
    this.inputButton = page.locator(INPUT_BUTTON);
    this.message = page.locator(MESSAGE);
  }

  async goto(): Promise<void> {
    await this.page.goto('/dynamic_controls');
  }

  async removeCheckbox(): Promise<void> {
    await this.checkboxButton.click();
    await waitForActionToComplete(this.message);
  }

  async addCheckbox(): Promise<void> {
    await this.checkboxButton.click();
    await waitForActionToComplete(this.message);
  }

  async enableInput(): Promise<void> {
    await this.inputButton.click();
    await waitForActionToComplete(this.message);
  }

  async disableInput(): Promise<void> {
    await this.inputButton.click();
    await waitForActionToComplete(this.message);
  }

  async getMessage(): Promise<string> {
    return (await this.message.textContent()) ?? '';
  }
}
