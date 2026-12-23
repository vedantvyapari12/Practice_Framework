# Playwright OrangeHRM Automation Framework

## 1. Framework Overview

This project is a Playwright Test automation framework for testing the OrangeHRM demo application.

Application under test:

```text
https://opensource-demo.orangehrmlive.com/
```

The framework uses the Page Object Model and stores test data in JSON files.

## 2. Framework Structure

```text
Practice_Framework/
├── pages/
│   ├── LoginPage.js
│   └── UserManagementPage.js
├── test-data/
│   ├── login.json
│   └── system-users.json
├── tests/
│   ├── login.spec.js
│   └── system-users.spec.js
├── playwright.config.js
├── package.json
└── FRAMEWORK_DETAILS.md
```

## 3. Playwright Configuration

[playwright.config.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/playwright.config.js) controls test execution.

```js
testDir: './tests'
baseURL: 'https://opensource-demo.orangehrmlive.com/'
```

Configuration details:

- `testDir` defines the folder containing test specifications.
- `baseURL` allows page navigation using short paths such as `/web/index.php/auth/login`.
- `fullyParallel` allows tests to run in parallel.
- `workers` uses parallel workers locally and one worker in CI.
- `retries` retries failed tests two times in CI.
- `trace: 'on-first-retry'` captures a trace after a test retry.
- `projects` includes Chromium, Firefox, and WebKit.
- HTML and Allure reporters generate test reports.

## 4. Package Scripts

[package.json](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/package.json) contains the project scripts.

```json
{
  "build": "playwright test --list",
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:ui": "playwright test --ui"
}
```

Useful commands:

```powershell
npm test
npx playwright test --project=chromium
npx playwright test --headed
npx playwright test --ui
```

## 5. Login Page Object

[LoginPage.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/pages/LoginPage.js) represents the OrangeHRM login page.

Responsibilities:

- Open the login page.
- Store the username input locator.
- Store the password input locator.
- Store the Login button locator.
- Store the invalid-credentials alert locator.
- Perform the login action.

Example:

```js
await loginPage.open();
await loginPage.login(username, password);
```

### Login Locators

```js
this.usernameInput = page.locator('input[name="username"]');
this.passwordInput = page.locator('input[name="password"]');
this.loginButton = page.locator('button[type="submit"]');
this.errorMessage = page.locator('.oxd-alert-content-text');
```

## 6. System Users Page Object

[UserManagementPage.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/pages/UserManagementPage.js) represents the Admin > User Management > System Users page.

Responsibilities:

- Open the System Users page.
- Store the page heading locator.
- Store search input, search button, reset button, Add button, Save button, and table locators.
- Search for a username.
- Reset the entered search value.

Example:

```js
const usersPage = new UserManagementPage(page);
await usersPage.open();
await usersPage.searchByUsername('Admin');
```

## 7. Test Data

Test data is stored separately in JSON files so data changes do not require changing test logic.

### Login Data

[login.json](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/test-data/login.json):

```json
{
  "valid": {
    "username": "Admin",
    "password": "admin123"
  },
  "invalid": {
    "username": "invalid_user",
    "password": "invalid_password"
  }
}
```

### System Users Data

[system-users.json](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/test-data/system-users.json):

```json
{
  "existingUsername": "Admin",
  "missingUsername": "__missing_user_179804__",
  "employeeName": "John Doe"
}
```

JSON data is imported into test files using JavaScript imports.

## 8. Login Test Scenarios

[login.spec.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/tests/login.spec.js) contains login tests.

### TC-001: Valid Login

Precondition:

- The OrangeHRM login page is available.

Test data:

- Username: `Admin`
- Password: `admin123`

Steps:

1. Open the login page.
2. Enter the valid username.
3. Enter the valid password.
4. Click the Login button.

Expected result:

- The browser opens the Dashboard.
- The Dashboard heading is visible.
- The URL contains `/dashboard/index`.

### TC-002: Invalid Login

Precondition:

- The OrangeHRM login page is available.

Test data:

- An invalid username.
- An invalid password.

Steps:

1. Open the login page.
2. Enter the invalid username.
3. Enter the invalid password.
4. Click the Login button.

Expected result:

- The login page remains open.
- The `Invalid credentials` message is visible.

## 9. System Users Test Scenarios

[system-users.spec.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/tests/system-users.spec.js) contains Admin System Users tests.

### TC-001: Verify System Users Page

Steps:

1. Login with valid credentials.
2. Open Admin > User Management > System Users.

Expected result:

- The `System Users` heading is visible.
- The users table is visible.
- The table contains Username, User Role, Employee Name, and Status columns.

### TC-002: Search Existing Username

Steps:

1. Open the System Users page.
2. Enter `Admin` in the Username filter.
3. Click Search.

Expected result:

- The table contains the `Admin` username.

### TC-003: Search Missing Username

Steps:

1. Open the System Users page.
2. Enter a non-existing username.
3. Click Search.

Expected result:

- The page displays `No Records Found`.

### TC-004: Reset Username Filter

Steps:

1. Open the System Users page.
2. Enter a username in the Username field.
3. Click Reset.

Expected result:

- The Username field becomes empty.

### TC-005: Open Add User Form

Steps:

1. Open the System Users page.
2. Click Add.

Expected result:

- The browser opens `/admin/saveSystemUser`.
- The `Add User` heading is visible.
- User Role, Employee Name, Username, Password, Confirm Password, Cancel, and Save controls are available.

### TC-006: Add User Mandatory Validation

Steps:

1. Open the Add User form.
2. Click Save without completing required fields.

Expected result:

- Required-field validation messages are displayed.
- The user is not saved.

## 10. Test Execution Flow

A typical test follows this sequence:

1. Playwright launches Chromium, Firefox, or WebKit.
2. The test creates a page object.
3. The page object opens the required application URL.
4. The test reads values from a JSON test-data file.
5. The page object enters values and clicks controls.
6. Playwright assertions verify the visible result or URL.
7. Playwright creates reports and traces.

## 11. Assertions

Examples of assertions used in the framework:

```js
await expect(page).toHaveURL(/\/dashboard\/index/);
await expect(loginPage.errorMessage).toHaveText('Invalid credentials');
await expect(usersPage.heading).toBeVisible();
await expect(usersPage.table).toContainText('Username');
await expect(usersPage.usernameInput).toBeEmpty();
```

Assertion rules:

- `toBeVisible` verifies that an element is displayed.
- `toHaveURL` verifies the browser URL.
- `toHaveText` verifies exact text.
- `toContainText` verifies that an element contains text.
- `toBeEmpty` verifies that an input has no value.

## 12. Page Object Model Benefits

The Page Object Model provides:

- Centralized locators.
- Reusable login and navigation methods.
- Separate test data.
- Readable test cases.
- Easier maintenance when UI locators change.
- Less duplicated Playwright code.

## 13. Reports

HTML report:

```powershell
npx playwright show-report
```

Allure report data is generated in `allure-results/`.

## 14. Running the Framework

Run all tests:

```powershell
npm test
```

Run login tests:

```powershell
npx playwright test tests/login.spec.js --project=chromium
```

Run System Users tests:

```powershell
npx playwright test tests/system-users.spec.js --project=chromium
```

Run tests in headed mode:

```powershell
npx playwright test --headed
```

Run tests in Playwright UI mode:

```powershell
npx playwright test --ui
```

## 15. Existing Legacy Page

[HomePage.js](/C:/Users/vision/OneDrive/Desktop/Practice_Framework/pages/HomePage.js) contains the original Playwright documentation example.

It is not used by the current OrangeHRM login or System Users tests. It can be retained as a reference or removed if it is no longer required.

## 16. Jenkins Email Notification

The Jenkins pipeline sends one email after every build, including success and failure.

Required Jenkins configuration:

1. Install the Jenkins **Email Extension** plugin.
2. Open **Manage Jenkins > System**.
3. Configure **SMTP server** and **SMTP port**.
4. Configure Jenkins credentials for the mailbox used to send emails.
5. Enable SMTP authentication and TLS/SSL if required.
6. Configure **Extended E-mail Notification** with the sender address.
7. Set the recipient in the pipeline environment:

```groovy
NOTIFICATION_EMAIL = 'vedantvyapari12@gmail.com'
```

For Gmail, use an app password instead of the normal account password when SMTP authentication is enabled.

The pipeline uses `emailext` in the `always` post section, sends the `SUCCESS`, `FAILURE`, `UNSTABLE`, or `ABORTED` build status, and attaches the Jenkins console log.
