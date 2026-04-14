import { test, expect } from '@playwright/test';

test('Verify checkbox is hidden when clicking the Remove button', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  const checkbox = page.locator('#checkbox-example input[type="checkbox"]');
  await expect(checkbox).toBeVisible();
  await page.click('#checkbox-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  await expect(checkbox).not.toBeVisible();
  const message = await page.locator('#message').textContent();
  expect(message).toBe("It's gone!");
});

test('Verify checkbox is visible when clicking the Add button', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  await page.click('#checkbox-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  await page.click('#checkbox-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  const checkbox = page.locator('#checkbox-example input[type="checkbox"]');
  await expect(checkbox).toBeVisible();
  const message = await page.locator('#message').textContent();
  expect(message).toBe("It's back!");
});

test('Verify input field is enabled when clicking the Enable button', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  const input = page.locator('#input-example input[type="text"]');
  await expect(input).toBeDisabled();
  await page.click('#input-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  await expect(input).toBeEnabled();
  const message = await page.locator('#message').textContent();
  expect(message).toBe("It's enabled!");
});

test('Verify input field is disabled when clicking the Disable button', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  const input = page.locator('#input-example input[type="text"]');
  await page.click('#input-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  await page.click('#input-example button');
  await page.waitForSelector('#loading', { state: 'visible' });
  await page.waitForSelector('#loading', { state: 'hidden' });
  await page.waitForTimeout(500);
  await expect(input).toBeDisabled();
  const message = await page.locator('#message').textContent();
  expect(message).toBe("It's disabled!");
});
