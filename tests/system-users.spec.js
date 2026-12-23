// @ts-check
import { test, expect } from '@playwright/test';
import loginData from '../test-data/login.json';
import systemUserData from '../test-data/system-users.json';
import { LoginPage } from '../pages/LoginPage.js';
import { UserManagementPage } from '../pages/UserManagementPage.js';

async function openSystemUsersPage(page) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(loginData.valid.username, loginData.valid.password);
  await expect(page).toHaveURL(/\/dashboard\/index/);

  const usersPage = new UserManagementPage(page);
  await usersPage.open();
  await expect(usersPage.heading).toBeVisible();
  return usersPage;
}

test.describe('OrangeHRM Admin - System Users', () => {
  test('TC-001: verify the System Users page and table', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await expect(usersPage.heading).toHaveText('System Users');
    await expect(usersPage.table).toBeVisible();
    await expect(usersPage.table).toContainText('Username');
    await expect(usersPage.table).toContainText('User Role');
    await expect(usersPage.table).toContainText('Employee Name');
    await expect(usersPage.table).toContainText('Status');
  });

  test('TC-002: search for an existing username', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await usersPage.searchByUsername(systemUserData.existingUsername);

    await expect(usersPage.table).toContainText(systemUserData.existingUsername);
  });

  test('TC-003: search for a missing username', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await usersPage.searchByUsername(systemUserData.missingUsername);

    await expect(page.locator('.orangehrm-horizontal-padding').getByText('No Records Found')).toBeVisible();
  });

  test('TC-004: reset clears the username search', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await usersPage.usernameInput.fill(systemUserData.missingUsername);
    await usersPage.reset();

    await expect(usersPage.usernameInput).toBeEmpty();
  });

  test('TC-005: open the Add User form', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await usersPage.addButton.click();

    await expect(page).toHaveURL(/\/admin\/saveSystemUser/);
    await expect(page.getByRole('heading', { name: 'Add User' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(usersPage.saveButton).toBeVisible();
  });

  test('TC-006: Add User requires mandatory fields', async ({ page }) => {
    const usersPage = await openSystemUsersPage(page);

    await usersPage.addButton.click();
    await usersPage.saveButton.click();

    await expect(page.getByText('Required').first()).toBeVisible();
  });
});
