const base = require('@playwright/test');
const { request } = require('@playwright/test');

const loginPayLoad = {
    userEmail: 'rahulshettyw@gmail.com',
    userPassword: 'Learning@830$3mK3'
};

const orderPayLoad = {
    orders: [
        {
            country: 'India',
            productOrderedId: '6960eac0c941646b7a8b3e68'
        }
    ]
};

exports.customtest = base.test.extend({

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://rahulshettyacademy.com/client');

        await page.locator('#userEmail')
            .fill(loginPayLoad.userEmail);

        await page.locator('#userPassword')
            .fill(loginPayLoad.userPassword);

        await page.locator("[value='Login']").click();

        await page.waitForLoadState('networkidle');

        await use(page);

        await context.close();
    },

    createOrder: async ({}, use) => {

        // Login API
        const apiContext = await request.newContext();

        const loginResponse = await apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                data: loginPayLoad
            }
        );

        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;

        console.log("Token :", token);

        // Create Order API
        const orderResponse = await apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: orderPayLoad,
                headers: {
                    Authorization: token,
                    'Content-Type': 'application/json'
                }
            }
        );

        const orderResponseJson = await orderResponse.json();

        console.log(orderResponseJson);

        const orderId = orderResponseJson.orders[0];

        await use({
            token,
            orderId
        });
    },

    testDataForOrder: async ({}, use) => {

        await use({
            productName: 'ADIDAS ORIGINAL',
            userEmail: 'rahulshettyw@gmail.com',
            userPassword: 'Learning@830$3mK3'
        });

    }

});

exports.expect = base.expect;