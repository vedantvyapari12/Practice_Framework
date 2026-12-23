// @ts-check
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

test.describe('Playwright documentation home page', () => {
  test('TC-001: verify the home page title', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();

    await expect(homePage.pageTitle, 'The Playwright title should be visible in the browser').toHaveTitle(/Playwright/);
  });

  test('TC-002: navigate to the installation page', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.clickGetStarted();

    await expect(homePage.installationHeading).toBeVisible();
    await expect(homePage.installationHeading).toHaveText('Installation');
  });
});
