import { test, expect } from '../fixtures/test';
import { LoginPage } from '../pages/login.page';

test.describe('Login Flow', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto('/login');
    await loginPage.waitForReady();
  });

  test('should display login form', async () => {
    const isVisible = await loginPage.isFormVisible();
    expect(isVisible).toBeTruthy();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    await loginPage.login('user@example.com', 'password123');
    await page.waitForURL('/dashboard');
    expect(page.url()).toContain('/dashboard');
  });

  test('should display error with invalid credentials', async () => {
    await loginPage.login('user@example.com', 'wrongpassword');
    const isError = await loginPage.isErrorDisplayed();
    expect(isError).toBeTruthy();
  });
});
