"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BasePage = void 0;
class BasePage {
    constructor(page) {
        this.page = page;
    }
    async goto(path = '/') {
        await this.page.goto(path);
    }
    async waitForReady() {
        await this.page.waitForLoadState('networkidle');
    }
    async click(selector) {
        await this.page.locator(selector).click();
    }
    async fill(selector, value) {
        await this.page.locator(selector).fill(value);
    }
    async getText(selector) {
        const text = await this.page.locator(selector).textContent();
        return text || '';
    }
    async isVisible(selector) {
        return this.page.locator(selector).isVisible();
    }
}
exports.BasePage = BasePage;
