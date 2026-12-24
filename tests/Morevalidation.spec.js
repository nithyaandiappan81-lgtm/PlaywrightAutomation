import { test, expect } from '@playwright/test';

test.describe.configure({mode:'parallel'});
test('popup validations', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.locator('#displayed-text')).toBeVisible();

    await page.locator('#hide-textbox').click();

    await expect(page.locator('#displayed-text')).toBeHidden();

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });

    await page.locator('#confirmbtn').click();

    await page.locator('#mousehover').hover();

    const frame = page.frameLocator('#courses-iframe');

    const heading = frame.getByRole('heading', {
        name: 'JOIN OUR ACADEMY'
    });

    await expect(heading).toBeVisible();

    const academyText = await heading.textContent();

    console.log('Heading Text:', academyText);
});

test("Screenshot & Visual comparison", async({page})=>
{
await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.locator('#displayed-text')).toBeVisible();
     await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'});

    await page.locator('#hide-textbox').click();
    await page.screenshot({path:'screenshot.png'});

    await expect(page.locator('#displayed-text')).toBeHidden();


});

  test.only('Visual',async({page})=>
  {

await page.goto("https://google.com");
expect (await page.screenshot()).toMatchSnapshot('landingpage.png');

  });