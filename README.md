# Practice Framework

A Playwright test automation framework using JavaScript and the Page Object Model (POM) pattern.

## Technology Stack

- Node.js
- Playwright Test
- Allure Playwright reporter
- Jenkins pipeline

## Project Structure

```text
Practice_Framework/
|-- pages/
|   `-- HomePage.js
|-- tests/
|   `-- home.spec.js
|-- playwright.config.js
|-- package.json
|-- Jenkinsfile
`-- README.md
```

## Page Object Model

Tests interact with pages through page classes instead of using locators directly. This keeps locators and page actions in a reusable place.

- `pages/HomePage.js` contains locators and actions for the Playwright documentation home page.
- `tests/home.spec.js` contains test scenarios and assertions.
- `playwright.config.js` configures browsers, retries, traces, and reporting.

## Test Scenarios

| Test Case | Scenario | Steps | Expected Result |
|---|---|---|---|
| TC-001 | Verify home page title | Open the Playwright documentation website | The browser title contains `Playwright` |
| TC-002 | Navigate to Installation | Open the home page and click `Get started` | The Installation heading is visible with the text `Installation` |

## Prerequisites

- Node.js 18 or later
- Jenkins agent with Node.js and network access to Playwright

## Setup

```powershell
npm ci
npx playwright install
```

To install OS dependencies when required:

```powershell
npx playwright install --with-deps
```

## Run Tests

Run all configured browsers:

```powershell
npm test
```

Run with Playwright UI:

```powershell
npm run test:ui
```

Run with a browser window:

```powershell
npm run test:headed
```

Run only Chromium:

```powershell
npx playwright test --project=chromium
```

## Reports

Playwright HTML report:

```powershell
npx playwright show-report
```

Allure raw results are generated in `allure-results/`.

## Jenkins Execution

The Jenkins pipeline:

1. Checks out the repository.
2. Runs `npm ci`.
3. Installs Playwright browsers.
4. Runs `npm test`.
5. Publishes Allure results.
6. Archives Playwright, Allure, and test-result artifacts.
7. Sends pass/failure email notifications.

The pipeline is scheduled to run every day at 22:00 using:

```groovy
cron('0 22 * * *')
```

Notifications are sent to `vedantvyapari12@gmail.com`.

Jenkins prerequisites:

- Email Extension plugin
- SMTP configured in Jenkins
- Allure plugin
- Windows-compatible agent with PowerShell
