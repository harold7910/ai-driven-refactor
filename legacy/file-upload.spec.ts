import { test, expect } from '@playwright/test';
import path from 'path';

test('Verify success message is shown when uploading a valid file', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.waitForTimeout(500);
  const filePath = path.resolve(__dirname, '..', 'test-data', 'sample.txt');
  await page.setInputFiles('#file-upload', filePath);
  await page.click('#file-submit');
  await page.waitForTimeout(1000);
  const header = await page.locator('h3').textContent();
  expect(header).toBe('File Uploaded!');
  const uploadedFile = await page.locator('#uploaded-files').textContent();
  expect(uploadedFile).toContain('sample.txt');
});

test('Verify upload button is visible when navigating to the upload page', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.waitForTimeout(500);
  const submitButton = page.locator('#file-submit');
  await expect(submitButton).toBeVisible();
  const buttonValue = await submitButton.getAttribute('value');
  expect(buttonValue).toBe('Upload');
});

test('Verify file input is visible when navigating to the upload page', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
  await page.waitForTimeout(500);
  const fileInput = page.locator('#file-upload');
  await expect(fileInput).toBeVisible();
});
