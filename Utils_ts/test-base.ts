import { test as base } from '@playwright/test';

type TestDataForOrder = {
    username: string;
    password: string;
    productName: string;
};

type MyFixtures = {
    testDataForOrder: TestDataForOrder;
};

export const customTest = base.extend<MyFixtures>({

    testDataForOrder: async ({}, use) => {

        const data: TestDataForOrder = {
            username: 'nithya.andiappan81@gmail.com',
            password: 'Nithya@2026',
            productName: 'ZARA COAT 3'
        };

        await use(data);
    }

});

