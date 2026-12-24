import { Page, Locator, expect } from '@playwright/test';

export class OrdersPage {
    readonly page: Page;
    readonly ordersNavButton: Locator;
    readonly tableBody: Locator;
    readonly rows: Locator;
    readonly orderIdDetails: Locator;

    constructor(page: Page) {
        this.page = page;
        this.ordersNavButton = page.locator("button[routerlink*='myorders']");
        this.tableBody = page.locator('tbody');
        this.rows = page.locator('tbody tr');
        this.orderIdDetails = page.locator('.col-text');
    }

    async navigateToOrders(): Promise<void> {
        await this.ordersNavButton.click();
        await this.tableBody.waitFor();
    }

    async viewOrder(orderId: string): Promise<void> {
        const cleanId: string = orderId.replace(/\|/g, '').trim();

        await this.rows
            .filter({ hasText: cleanId })
    }
  }
  