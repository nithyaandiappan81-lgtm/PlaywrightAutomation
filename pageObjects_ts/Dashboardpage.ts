import { Page, Locator } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly products: Locator;
    readonly productsText: Locator;
    readonly cart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productsText = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
    }

    async searchProduct(productName: string): Promise<void> {
        await this.productsText.first().waitFor();

        const titles: string[] = await this.productsText.allTextContents();
        console.log(titles);

        await this.products
            .filter({ hasText: productName })
            .getByRole('button', { name: 'Add To Cart' })
            .click();
    }

    async navigateToCart(): Promise<void> {
        await this.cart.click();
    }
}