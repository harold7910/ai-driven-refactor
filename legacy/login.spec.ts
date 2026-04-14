import { test, expect } from '@playwright/test';

test('Verify user is redirected to secure area when logging in with valid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/secure');
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('You logged into a secure area');
});

test('Verify error message is displayed when logging in with invalid username', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'invaliduser');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('Your username is invalid!');
});

test('Verify user is redirected to login page when clicking logout', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/secure');
  await page.click('a[href="/logout"]');
  await page.waitForTimeout(1000);
  expect(page.url()).toContain('/login');
  const flashText = await page.locator('#flash').textContent();
  expect(flashText).toContain('You logged out');
});
