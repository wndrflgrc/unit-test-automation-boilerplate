import { Page } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async waitForReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  protected async click(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  protected async fill(selector: string, value: string): Promise<void> {
    await this.page.locator(selector).fill(value);
  }

  protected async getText(selector: string): Promise<string> {
    const text = await this.page.locator(selector).textContent();
    return text || '';
  }

  protected async isVisible(selector: string): Promise<boolean> {
    return this.page.locator(selector).isVisible();
  }
}
