import { test, expect } from '../src/fixtures';
import {
  CHECKBOX_REMOVED_MESSAGE,
  CHECKBOX_ADDED_MESSAGE,
  INPUT_ENABLED_MESSAGE,
  INPUT_DISABLED_MESSAGE,
} from '../src/constants/dynamic-controls.constants';

test.describe('Dynamic Controls Page', () => {
  test('Verify checkbox is hidden when clicking the Remove button', async ({ dynamicControlsPage }) => {
    await expect(dynamicControlsPage.checkbox).toBeVisible();
    await dynamicControlsPage.removeCheckbox();
    await expect(dynamicControlsPage.checkbox).not.toBeVisible();
    const message = await dynamicControlsPage.getMessage();
    expect(message).toBe(CHECKBOX_REMOVED_MESSAGE);
  });

  test('Verify checkbox is visible when clicking the Add button', async ({ dynamicControlsPage }) => {
    await dynamicControlsPage.removeCheckbox();
    await dynamicControlsPage.addCheckbox();
    await expect(dynamicControlsPage.checkbox).toBeVisible();
    const message = await dynamicControlsPage.getMessage();
    expect(message).toBe(CHECKBOX_ADDED_MESSAGE);
  });

  test('Verify input field is enabled when clicking the Enable button', async ({ dynamicControlsPage }) => {
    await expect(dynamicControlsPage.textInput).toBeDisabled();
    await dynamicControlsPage.enableInput();
    await expect(dynamicControlsPage.textInput).toBeEnabled();
    const message = await dynamicControlsPage.getMessage();
    expect(message).toBe(INPUT_ENABLED_MESSAGE);
  });

  test('Verify input field is disabled when clicking the Disable button', async ({ dynamicControlsPage }) => {
    await dynamicControlsPage.enableInput();
    await dynamicControlsPage.disableInput();
    await expect(dynamicControlsPage.textInput).toBeDisabled();
    const message = await dynamicControlsPage.getMessage();
    expect(message).toBe(INPUT_DISABLED_MESSAGE);
  });
});
