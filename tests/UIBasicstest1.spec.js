const { test ,expect} = require('@playwright/test');

test ('Browser context Playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const UserName = page.locator("[id='user-name']");
    const Signin = page.locator("[name='login-button']");
    const ProductTitle = page.locator("[data-test='inventory-item-name']");
    await page.goto("https://www.saucedemo.com/");
    console.log(await page.title());
    await UserName.fill("stduser");
    await page.locator("[id='password']").fill("secret_sauce");
    await Signin.click();
    await expect(page).toHaveTitle('Swag Labs');    
    console.log(await page.locator("[data-test='error']").textContent());
    await expect(page.locator("[data-test='error']")).toContainText('Epic sadface');
    await UserName.fill("");
    await UserName.fill("standard_user");
    await Signin.click();
    console.log(await ProductTitle.first().textContent());
    await expect(ProductTitle.first()).toContainText('Backpack');
    console.log(await ProductTitle.nth(1).textContent());
    await expect(ProductTitle.nth(1)).toContainText('Light');
    const allProducts = await ProductTitle.allTextContents();
    console.log(allProducts);

});


test ('UI Controls', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      const Username = page .locator("[id='username']");
      const Password = page .locator("[id='password']");
      const dropdown = page .locator("select.form-control");
      const doclink = page.locator("[href*='documents-request']");
      await dropdown.selectOption("Teacher");
      await page.locator("[class='radiotextsty']").last().click();
      await page.locator("[id='okayBtn']").click();
      console.log(page.locator("[class='radiotextsty']").last().isChecked());
      await expect (page.locator("[class='radiotextsty']").last()).toBeChecked();
      await page.locator("[type='checkbox']").click();
      await expect (page.locator("[type='checkbox']")).toBeChecked();
      await page.locator("[type='checkbox']").uncheck();
      await expect ( page.locator("[type='checkbox']")).not.toBeChecked();
      await expect(doclink).toHaveAttribute('class','blinkingText');



});

test ('Child Windows handling', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("[id='username']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const doclink = page.locator("[href*='documents-request']");
    const [newPage]= await Promise.all
    (
        [context.waitForEvent('page'), doclink.click()],
    )
   
    const  text = await newPage.locator("[class='im-para red']").textContent();
    console.log(text);
    const arrayText= text.split("@");
    const domain = arrayText[1].split(" ")[0];
    //console.log(domain);
    await username.fill(domain);
    await page.pause();
    //console.log(await page.locator("[id='username']").textContent());
    console.log(await page.locator("[id='username']").inputValue());
});

