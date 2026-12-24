const { test ,expect} = require('@playwright/test');


test ('Browser context Playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const UserName = page.locator("[id='userEmail']");
    const Signin = page.locator("[type='submit']");
    const ProductTitle = page.locator('.card-body h5 b');
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await UserName.fill("nithya.andiappan81@gmail.com");
    await page.locator("[id='userPassword']").fill("Nithya@2026");
    await Signin.click();
    //await expect (page).toHaveTitle('Rahul Shetty Academy');
   await page.waitForLoadState('networkidle');
   const products = page.locator('.card-body');
const productName = 'ZARA COAT 3';

const count = await products.count();

let productFound = false;

for (let i = 0; i < count; i++) {

    const name = await products.nth(i).locator('b').textContent();

    if (name?.trim() === productName) {

        await products.nth(i)
            .getByRole('button', { name: 'Add To Cart' })
            .click();

        productFound = true;

        console.log('Product added to cart:', productName);

        break;
    }
}

expect(productFound).toBe(true);
});