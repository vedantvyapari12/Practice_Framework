export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.oxd-alert-content-text');
  }

  async open() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    const validationResponse = this.page.waitForResponse(
      response =>
        response.url().includes('/auth/validate') &&
        response.request().method() === 'POST'
    );

    await this.loginButton.click();
    await validationResponse;
    await this.page.waitForLoadState('domcontentloaded');
  }
}
