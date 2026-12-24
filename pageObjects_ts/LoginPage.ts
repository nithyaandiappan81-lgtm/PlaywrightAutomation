import { Page, Locator } from '@playwright/test';

export class Loginpage {
    readonly page: Page;
    readonly signInbutton: Locator;
    readonly username: Locator;
    readonly password: Locator;

    constructor(page: Page) {
        this.page = page;
        this.signInbutton = page.locator("[type='submit']");
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
    }

    async goto(): Promise<void> {
        await this.page.goto(
            "https://rahulshettyacademy.com/client/#/auth/login"
        );
    }

    async validLogin(username: string, password: string): Promise<void> {
        if (typeof username !== "string" || typeof password !== "string") {
            throw new Error("Username and password must be strings");
        }

        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInbutton.click();
    }
}