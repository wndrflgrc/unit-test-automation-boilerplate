"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("../fixtures/test");
const login_page_1 = require("../pages/login.page");
test_1.test.describe('Login Flow', () => {
    let loginPage;
    test_1.test.beforeEach(async ({ page }) => {
        loginPage = new login_page_1.LoginPage(page);
        await loginPage.goto('/login');
        await loginPage.waitForReady();
    });
    (0, test_1.test)('should display login form', async () => {
        const isVisible = await loginPage.isFormVisible();
        (0, test_1.expect)(isVisible).toBeTruthy();
    });
    (0, test_1.test)('should successfully login with valid credentials', async ({ page }) => {
        await loginPage.login('user@example.com', 'password123');
        await page.waitForURL('/dashboard');
        (0, test_1.expect)(page.url()).toContain('/dashboard');
    });
    (0, test_1.test)('should display error with invalid credentials', async () => {
        await loginPage.login('user@example.com', 'wrongpassword');
        const isError = await loginPage.isErrorDisplayed();
        (0, test_1.expect)(isError).toBeTruthy();
    });
});
