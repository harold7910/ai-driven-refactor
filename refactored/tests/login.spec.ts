import { test, expect } from '../src/fixtures';
import {
  VALID_USERNAME,
  VALID_PASSWORD,
  INVALID_USERNAME,
  LOGIN_SUCCESS_MESSAGE,
  LOGIN_INVALID_USERNAME_MESSAGE,
  LOGOUT_MESSAGE,
} from '../src/constants/login.constants';

test.describe('Login Page', () => {
  test('Verify user is redirected to secure area when logging in with valid credentials', async ({ loginPage }) => {
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    expect(loginPage.page.url()).toContain('/secure');
    const flashText = await loginPage.getFlashMessage();
    expect(flashText).toContain(LOGIN_SUCCESS_MESSAGE);
  });

  test('Verify error message is displayed when logging in with invalid username', async ({ loginPage }) => {
    await loginPage.login(INVALID_USERNAME, VALID_PASSWORD);
    const flashText = await loginPage.getFlashMessage();
    expect(flashText).toContain(LOGIN_INVALID_USERNAME_MESSAGE);
  });

  test('Verify user is redirected to login page when clicking logout', async ({ loginPage }) => {
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);
    expect(loginPage.page.url()).toContain('/secure');
    await loginPage.logout();
    expect(loginPage.page.url()).toContain('/login');
    const flashText = await loginPage.getFlashMessage();
    expect(flashText).toContain(LOGOUT_MESSAGE);
  });
});
