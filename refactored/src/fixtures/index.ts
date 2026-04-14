import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DropdownPage } from '../pages/DropdownPage';
import { DynamicControlsPage } from '../pages/DynamicControlsPage';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { JavaScriptAlertsPage } from '../pages/JavaScriptAlertsPage';
import { FileUploadPage } from '../pages/FileUploadPage';

type Fixtures = {
  loginPage: LoginPage;
  dropdownPage: DropdownPage;
  dynamicControlsPage: DynamicControlsPage;
  checkboxesPage: CheckboxesPage;
  javaScriptAlertsPage: JavaScriptAlertsPage;
  fileUploadPage: FileUploadPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  dropdownPage: async ({ page }, use) => {
    const dropdownPage = new DropdownPage(page);
    await dropdownPage.goto();
    await use(dropdownPage);
  },

  dynamicControlsPage: async ({ page }, use) => {
    const dynamicControlsPage = new DynamicControlsPage(page);
    await dynamicControlsPage.goto();
    await use(dynamicControlsPage);
  },

  checkboxesPage: async ({ page }, use) => {
    const checkboxesPage = new CheckboxesPage(page);
    await checkboxesPage.goto();
    await use(checkboxesPage);
  },

  javaScriptAlertsPage: async ({ page }, use) => {
    const javaScriptAlertsPage = new JavaScriptAlertsPage(page);
    await javaScriptAlertsPage.goto();
    await use(javaScriptAlertsPage);
  },

  fileUploadPage: async ({ page }, use) => {
    const fileUploadPage = new FileUploadPage(page);
    await fileUploadPage.goto();
    await use(fileUploadPage);
  },
});

export { expect } from '@playwright/test';
