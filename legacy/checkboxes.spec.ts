import { test, expect } from '@playwright/test';

test('Verify checkbox 1 is unchecked when page loads', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.waitForTimeout(500);
  const checkbox1 = page.locator('#checkboxes input[type="checkbox"]').nth(0);
  expect(await checkbox1.isChecked()).toBe(false);
});

test('Verify checkbox 2 is checked when page loads', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.waitForTimeout(500);
  const checkbox2 = page.locator('#checkboxes input[type="checkbox"]').nth(1);
  expect(await checkbox2.isChecked()).toBe(true);
});

test('Verify checkbox 1 becomes checked when clicking on it', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.waitForTimeout(500);
  const checkbox1 = page.locator('#checkboxes input[type="checkbox"]').nth(0);
  await checkbox1.check();
  await page.waitForTimeout(500);
  expect(await checkbox1.isChecked()).toBe(true);
});

test('Verify checkbox 2 becomes unchecked when clicking on it', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.waitForTimeout(500);
  const checkbox2 = page.locator('#checkboxes input[type="checkbox"]').nth(1);
  await checkbox2.uncheck();
  await page.waitForTimeout(500);
  expect(await checkbox2.isChecked()).toBe(false);
});

test('Verify both checkboxes swap state when toggling them', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.waitForTimeout(500);
  const checkbox1 = page.locator('#checkboxes input[type="checkbox"]').nth(0);
  const checkbox2 = page.locator('#checkboxes input[type="checkbox"]').nth(1);
  await checkbox1.check();
  await checkbox2.uncheck();
  await page.waitForTimeout(500);
  expect(await checkbox1.isChecked()).toBe(true);
  expect(await checkbox2.isChecked()).toBe(false);
});
