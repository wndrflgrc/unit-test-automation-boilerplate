import { Page } from '@playwright/test';
import { BasePage } from './base.page';
export declare class LoginPage extends BasePage {
    private readonly emailInput;
    private readonly passwordInput;
    private readonly submitButton;
    private readonly errorMessage;
    constructor(page: Page);
    login(email: string, password: string): Promise<void>;
    getErrorMessage(): Promise<string>;
    isErrorDisplayed(): Promise<boolean>;
    isFormVisible(): Promise<boolean>;
}
