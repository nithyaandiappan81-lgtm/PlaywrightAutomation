const { test: base } = require('@playwright/test');

const customtest = base.extend({

    testDataForOrder: async ({}, use) => {

        const data = {
            username: 'nithya.andiappan81@gmail.com',
            password: 'Nithya@2026',
            productName: 'ZARA COAT 3'
        };

        await use(data);
    }

});

module.exports = { customtest };

