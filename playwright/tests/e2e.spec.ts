import { test, expect } from '../fixtures/test';

test.describe('E2E User Journey', () => {
  const testUser = {
    email: 'test@example.com',
    password: 'Test123!@#',
    firstName: 'Test',
    lastName: 'User',
  };

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('complete user registration flow', async ({ page }) => {
    await page.click('text=Sign Up');
    await page.waitForURL(/\/register/);

    await page.fill('[data-testid="first-name"]', testUser.firstName);
    await page.fill('[data-testid="last-name"]', testUser.lastName);
    await page.fill('[data-testid="email"]', testUser.email);
    await page.fill('[data-testid="password"]', testUser.password);

    const submitButton = page.locator('[data-testid="submit"]');
    await submitButton.click();

    await page.waitForURL(/\/dashboard/, { timeout: 5000 });
    const greeting = await page
      .locator('[data-testid="greeting"]')
      .textContent();

    expect(greeting).toContain(testUser.firstName);
  });

  test('handle form validation errors', async ({ page }) => {
    await page.click('text=Sign Up');

    const submitButton = page.locator('[data-testid="submit"]');
    await submitButton.click();

    const errorMessages = page.locator('[data-testid="error"]');
    const errorCount = await errorMessages.count();

    expect(errorCount).toBeGreaterThan(0);
  });

  test('handle network failure gracefully', async ({ page }) => {
    await page.context().setOffline(true);

    const errorNotice = page.locator('[data-testid="offline-notice"]');
    await expect(errorNotice).toBeVisible({ timeout: 2000 });

    await page.context().setOffline(false);
    await page.click('text=Retry');

    await expect(errorNotice).toBeHidden();
  });

  test('preserve form state on navigation', async ({ page }) => {
    await page.click('text=Sign Up');

    const emailInput = page.locator('[data-testid="email"]');
    await emailInput.fill(testUser.email);

    await page.click('text=Back');
    await page.goBack();

    const preservedEmail = await emailInput.inputValue();
    expect(preservedEmail).toBe(testUser.email);
  });

  test('handle dynamic content loading', async ({ page }) => {
    await page.click('text=Dashboard');
    await page.waitForURL(/\/dashboard/);

    const loadingSpinner = page.locator('[data-testid="loading"]');
    await expect(loadingSpinner).toBeVisible();

    const usersList = page.locator('[data-testid="users-list"]');
    await expect(usersList).toBeVisible({ timeout: 10000 });
    await expect(loadingSpinner).toBeHidden();

    const userItems = page.locator('[data-testid="user-item"]');
    expect(await userItems.count()).toBeGreaterThan(0);
  });
});
