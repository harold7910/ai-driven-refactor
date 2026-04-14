import { test, expect } from '../src/fixtures';

test.describe('Checkboxes Page', () => {
  test('Verify checkbox 1 is unchecked when page loads', async ({ checkboxesPage }) => {
    expect(await checkboxesPage.isCheckbox1Checked()).toBe(false);
  });

  test('Verify checkbox 2 is checked when page loads', async ({ checkboxesPage }) => {
    expect(await checkboxesPage.isCheckbox2Checked()).toBe(true);
  });

  test('Verify checkbox 1 becomes checked when clicking on it', async ({ checkboxesPage }) => {
    await checkboxesPage.checkCheckbox1();
    expect(await checkboxesPage.isCheckbox1Checked()).toBe(true);
  });

  test('Verify checkbox 2 becomes unchecked when clicking on it', async ({ checkboxesPage }) => {
    await checkboxesPage.uncheckCheckbox2();
    expect(await checkboxesPage.isCheckbox2Checked()).toBe(false);
  });

  test('Verify both checkboxes swap state when toggling them', async ({ checkboxesPage }) => {
    await checkboxesPage.checkCheckbox1();
    await checkboxesPage.uncheckCheckbox2();
    expect(await checkboxesPage.isCheckbox1Checked()).toBe(true);
    expect(await checkboxesPage.isCheckbox2Checked()).toBe(false);
  });
});
