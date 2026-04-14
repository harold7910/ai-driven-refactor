import { test, expect } from '@playwright/test';

test('Verify result message is displayed when accepting a JS alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Alert');
    await dialog.accept();
  });
  await page.click('button:has-text("Click for JS Alert")');
  await page.waitForTimeout(500);
  const result = await page.locator('#result').textContent();
  expect(result).toBe('You successfully clicked an alert');
});

test('Verify Ok result is displayed when accepting a JS confirm', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Confirm');
    await dialog.accept();
  });
  await page.click('button:has-text("Click for JS Confirm")');
  await page.waitForTimeout(500);
  const result = await page.locator('#result').textContent();
  expect(result).toBe('You clicked: Ok');
});

test('Verify Cancel result is displayed when dismissing a JS confirm', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    await dialog.dismiss();
  });
  await page.click('button:has-text("Click for JS Confirm")');
  await page.waitForTimeout(500);
  const result = await page.locator('#result').textContent();
  expect(result).toBe('You clicked: Cancel');
});

test('Verify entered text is displayed when submitting a JS prompt', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS prompt');
    await dialog.accept('Hello from Playwright');
  });
  await page.click('button:has-text("Click for JS Prompt")');
  await page.waitForTimeout(500);
  const result = await page.locator('#result').textContent();
  expect(result).toBe('You entered: Hello from Playwright');
});

test('Verify null is displayed when dismissing a JS prompt', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.on('dialog', async (dialog) => {
    await dialog.dismiss();
  });
  await page.click('button:has-text("Click for JS Prompt")');
  await page.waitForTimeout(500);
  const result = await page.locator('#result').textContent();
  expect(result).toBe('You entered: null');
});
