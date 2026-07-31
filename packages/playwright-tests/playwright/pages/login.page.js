"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginPage = void 0;
const base_page_1 = require("./base.page");
class LoginPage extends base_page_1.BasePage {
    constructor(page) {
        super(page);
        this.emailInput = '[data-testid="email-input"]';
        this.passwordInput = '[data-testid="password-input"]';
        this.submitButton = '[data-testid="submit-button"]';
        this.errorMessage = '[data-testid="error-message"]';
    }
    async login(email, password) {
        await this.fill(this.emailInput, email);
        await this.fill(this.passwordInput, password);
        await this.click(this.submitButton);
    }
    async getErrorMessage() {
        return this.getText(this.errorMessage);
    }
    async isErrorDisplayed() {
        return this.isVisible(this.errorMessage);
    }
    async isFormVisible() {
        return this.isVisible(this.emailInput);
    }
}
exports.LoginPage = LoginPage;
