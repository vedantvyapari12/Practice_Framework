export class UserManagementPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'System Users' });
    this.usernameInput = page.locator('.oxd-form input').first();
    this.employeeNameInput = page.getByPlaceholder('Type for hints...');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.table = page.locator('.oxd-table');
  }

  async open() {
    await this.page.goto('/web/index.php/admin/viewSystemUsers');
  }

  async searchByUsername(username) {
    await this.usernameInput.fill(username);
    await this.searchButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }
}
