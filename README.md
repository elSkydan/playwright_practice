# Playwright TypeScript Automation: Login & Registration

This repository contains:
- A concise test plan for login and registration.
- Playwright automated tests written in **TypeScript**.
- A small demo auth page used as the test target.

## Project Structure
- `TEST_PLAN.md` – test scope, positive/negative scenarios, edge cases, assumptions, and out-of-scope items.
- `app/index.html` – demo login/registration page under test.
- `tests/auth.spec.ts` – end-to-end scenarios.
- `tests/pages/AuthPage.ts` – page object for reusable locators and actions.
- `playwright.config.ts` – Playwright configuration and local web server setup.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browser(s):
   ```bash
   npx playwright install chromium
   ```

## Run Tests
- Run all tests:
  ```bash
  npm test
  ```
- Run tests in headed mode:
  ```bash
  npm run test:headed
  ```
- Open Playwright UI mode:
  ```bash
  npm run test:ui
  ```

## Notes
- Tests use explicit assertions and resilient locators (`data-testid`).
- No hard sleeps are used.
- Flows covered:
  - Positive: successful registration and login
  - Negative: invalid login and duplicate registration
  - Edge: empty registration field submission