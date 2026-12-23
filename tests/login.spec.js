// @ts-check
import { test, expect } from '@playwright/test';
import loginData from '../test-data/login.json';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('OrangeHRM login', () => {
  test('TC-001: login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(
      loginData.valid.username,
      loginData.valid.password
    );

    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('TC-002: show an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(
      loginData.invalid.username,
      loginData.invalid.password
    );

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
  });
});
