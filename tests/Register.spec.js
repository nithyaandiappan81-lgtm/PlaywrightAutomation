const { test ,expect} = require('@playwright/test');


test ('Browser context Playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    //const UserName = page.locator("[id='userEmail']");
   // const Signin = page.locator("[type='submit']");
   // const ProductTitle = page.locator("[data-test='inventory-item-name']");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await page.locator("[class='text-reset']").click();
    await page.locator("[type='firstName']").fill("Nithya");
    await page.locator("[type='lastName']").fill("Andiappan");
    await page.locator("[type='email']").fill("nithya.andiappan81@gmail.com");
    await page.locator("[id='userMobile']").fill("9952094640");
    await page.locator("[formcontrolname='occupation']").selectOption("Engineer");
    await page.locator("[value='Female']").click();
    await page.locator("[id='userPassword']").fill("Nithya@2026");
    await page.locator("[id='confirmPassword']").fill("Nithya@2026");
    await page.locator("[type='checkbox']").click();
    await page.locator("[type='submit']").click();

});