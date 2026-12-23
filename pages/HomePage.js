import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.installationHeading = page.getByRole('heading', { name: 'Installation' });
  }

  async open() {
    await this.page.goto('/');
  }

  async clickGetStarted() {
    await expect(this.getStartedLink).toBeVisible();
    await this.getStartedLink.click();
  }
}
