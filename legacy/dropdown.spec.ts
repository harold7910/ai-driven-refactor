import { test, expect } from '@playwright/test';

test('Verify dropdown value is updated when selecting Option 1', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.selectOption('#dropdown', '1');
  await page.waitForTimeout(500);
  const value = await page.$eval('#dropdown', (el: HTMLSelectElement) => el.value);
  expect(value).toBe('1');
});

test('Verify dropdown value is updated when selecting Option 2', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.selectOption('#dropdown', '2');
  await page.waitForTimeout(500);
  const value = await page.$eval('#dropdown', (el: HTMLSelectElement) => el.value);
  expect(value).toBe('2');
});

test('Verify default placeholder is shown when page loads without selection', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');
  await page.waitForTimeout(500);
  const text = await page.$eval(
    '#dropdown option[selected]',
    (el: HTMLOptionElement) => el.textContent
  );
  expect(text).toBe('Please select an option');
});
