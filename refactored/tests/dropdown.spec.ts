import { test, expect } from '../src/fixtures';

test.describe('Dropdown Page', () => {
  test('Verify dropdown value is updated when selecting Option 1', async ({ dropdownPage }) => {
    await dropdownPage.selectOption('1');
    const value = await dropdownPage.getSelectedValue();
    expect(value).toBe('1');
  });

  test('Verify dropdown value is updated when selecting Option 2', async ({ dropdownPage }) => {
    await dropdownPage.selectOption('2');
    const value = await dropdownPage.getSelectedValue();
    expect(value).toBe('2');
  });

  test('Verify default placeholder is shown when page loads without selection', async ({ dropdownPage }) => {
    const text = await dropdownPage.getSelectedText();
    expect(text).toBe('Please select an option');
  });
});
