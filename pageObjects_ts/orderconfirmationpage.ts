
import { Page, Locator, expect } from '@playwright/test';

export class OrderConfirmationPage {
    readonly page: Page;
    readonly thankYouMessage: Locator;
    readonly orderIdLabel: Locator;

    constructor(page: Page) {
        this.page = page;
        this.thankYouMessage = page.locator('.hero-primary');
        this.orderIdLabel = page.locator('.em-spacer-1 .ng-star-inserted');
    }

    async verifyThankYou(): Promise<void> {
        await expect(this.thankYouMessage).toHaveText(
            'Thankyou for the order.'
        );
    }

    async getOrderId(): Promise<string | null> {
        return await this.orderIdLabel.textContent();
    }
}