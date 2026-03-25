import { test } from '@playwright/test';
import { AuthPage } from './pages/AuthPage';

test.describe('Login and Registration', () => {
  test('positive flow: user can register and then login successfully', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.registerUser('Alicia', 'alicia@example.com', 'StrongPass1');
    await authPage.expectRegisterMessage('Registration successful.');

    await authPage.loginUser('alicia@example.com', 'StrongPass1');
    await authPage.expectLoginMessage('Login successful. Welcome, Alicia!');
  });

  test('negative flow: login fails with invalid credentials', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.loginUser('unknown@example.com', 'wrongpass');
    await authPage.expectLoginMessage('Invalid email or password.');
  });

  test('negative flow: duplicate registration is rejected', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.registerUser('Sam', 'sam@example.com', 'Password9');
    await authPage.expectRegisterMessage('Registration successful.');

    await authPage.registerUser('Sam Duplicate', 'sam@example.com', 'Password9');
    await authPage.expectRegisterMessage('An account with this email already exists.');
  });

  test('edge case: registration with empty fields is rejected', async ({ page }) => {
    const authPage = new AuthPage(page);
    await authPage.goto();

    await authPage.registerSubmit.click();
    await authPage.expectRegisterMessage('All registration fields are required.');
  });
});