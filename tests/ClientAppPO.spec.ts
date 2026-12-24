import { test, expect } from '@playwright/test';
import { customTest } from '../Utils_ts/test-base';
import { POManager } from '../pageObjects_ts/POManager';

import dataset from '../Utils/placeorderTestData.json';

// Test using JSON data
for (const data of dataset) {

    test(`Client App login for ${data.productName}`, async ({ page }) => {

        const poManager = new POManager(page);

        const loginpage = poManager.getLoginPage();

        await loginpage.goto();

        await loginpage.validLogin(
            data.username,
            data.password
        );

        const dashboardPage = poManager.getDashboardpage();

        await dashboardPage.searchProduct(data.productName);

        await dashboardPage.navigateToCart();

        const orderviewpage = poManager.getorderviewpage();

        await orderviewpage.orderDetails('ind', 'India');

        const orderconfirmationpage =
            poManager.getorderconfirmationpage();

        const ordersPage = poManager.getorderPage();

    });
}


// Test using custom fixture
customTest('Client App login using fixture', async ({
    page,
    testDataForOrder
}) => {

    const poManager = new POManager(page);

    const loginpage = poManager.getLoginPage();

    await loginpage.goto();

    await loginpage.validLogin(
        testDataForOrder.username,
        testDataForOrder.password
    );

    const dashboardPage = poManager.getDashboardpage();

    await dashboardPage.searchProduct(
        testDataForOrder.productName
    );

    await dashboardPage.navigateToCart();

    const orderviewpage = poManager.getorderviewpage();

    await orderviewpage.orderDetails('ind', 'India');

    const orderconfirmationpage =
        poManager.getorderconfirmationpage();

    const ordersPage = poManager.getorderPage();

});

