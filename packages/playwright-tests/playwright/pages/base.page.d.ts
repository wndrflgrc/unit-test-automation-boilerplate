import { Page } from '@playwright/test';
export declare class BasePage {
    protected page: Page;
    constructor(page: Page);
    goto(path?: string): Promise<void>;
    waitForReady(): Promise<void>;
    protected click(selector: string): Promise<void>;
    protected fill(selector: string, value: string): Promise<void>;
    protected getText(selector: string): Promise<string>;
    protected isVisible(selector: string): Promise<boolean>;
}
