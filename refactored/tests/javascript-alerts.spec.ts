import { test, expect } from '../src/fixtures';
import {
  ALERT_MESSAGE,
  CONFIRM_MESSAGE,
  PROMPT_MESSAGE,
  ALERT_RESULT,
  CONFIRM_OK_RESULT,
  CONFIRM_CANCEL_RESULT,
  PROMPT_INPUT_TEXT,
  PROMPT_RESULT,
  PROMPT_NULL_RESULT,
} from '../src/constants/javascript-alerts.constants';

test.describe('JavaScript Alerts Page', () => {
  test('Verify result message is displayed when accepting a JS alert', async ({ javaScriptAlertsPage }) => {
    javaScriptAlertsPage.page.on('dialog', async (dialog) => {
      expect(dialog.message()).toBe(ALERT_MESSAGE);
      await dialog.accept();
    });
    await javaScriptAlertsPage.triggerAlert();
    const result = await javaScriptAlertsPage.getResult();
    expect(result).toBe(ALERT_RESULT);
  });

  test('Verify Ok result is displayed when accepting a JS confirm', async ({ javaScriptAlertsPage }) => {
    javaScriptAlertsPage.page.on('dialog', async (dialog) => {
      expect(dialog.message()).toBe(CONFIRM_MESSAGE);
      await dialog.accept();
    });
    await javaScriptAlertsPage.triggerConfirm();
    const result = await javaScriptAlertsPage.getResult();
    expect(result).toBe(CONFIRM_OK_RESULT);
  });

  test('Verify Cancel result is displayed when dismissing a JS confirm', async ({ javaScriptAlertsPage }) => {
    javaScriptAlertsPage.page.on('dialog', async (dialog) => {
      await dialog.dismiss();
    });
    await javaScriptAlertsPage.triggerConfirm();
    const result = await javaScriptAlertsPage.getResult();
    expect(result).toBe(CONFIRM_CANCEL_RESULT);
  });

  test('Verify entered text is displayed when submitting a JS prompt', async ({ javaScriptAlertsPage }) => {
    javaScriptAlertsPage.page.on('dialog', async (dialog) => {
      expect(dialog.message()).toBe(PROMPT_MESSAGE);
      await dialog.accept(PROMPT_INPUT_TEXT);
    });
    await javaScriptAlertsPage.triggerPrompt();
    const result = await javaScriptAlertsPage.getResult();
    expect(result).toBe(PROMPT_RESULT);
  });

  test('Verify null is displayed when dismissing a JS prompt', async ({ javaScriptAlertsPage }) => {
    javaScriptAlertsPage.page.on('dialog', async (dialog) => {
      await dialog.dismiss();
    });
    await javaScriptAlertsPage.triggerPrompt();
    const result = await javaScriptAlertsPage.getResult();
    expect(result).toBe(PROMPT_NULL_RESULT);
  });
});
