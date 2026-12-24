

const { test, expect } = require('@playwright/test');
const {customtest}= require('../Utils/test-base');
const {POManager} = require ('../pageObjects/POManager');
//Json->string->js object
const dataset = JSON.parse(JSON.stringify(require("../Utils/placeorderTestData.json")));
for (const data of dataset)

 {
test(`Client App login for ${data.productName}`,async ({ page }) => 
    {
        const poManager = new POManager(page);
   //js file- Login js, DashboardPage

   const products = page.locator(".card-body");
   const loginpage = poManager.getLoginPage();
   await loginpage.goto();
   await loginpage.validLogin(data.username,data.password);
   const dashboardPage = poManager.getDashboardpage();
   await dashboardPage.searchProduct(data.productName);
   await dashboardPage.navigateToCart();
   const orderviewpage = poManager.getorderviewpage();
   await orderviewpage.orderDetails('ind', 'India');
   const orderconfirmationpage = poManager.getorderconfirmationpage();
   const ordersPage = poManager.getorderPage();
   
 
});
 
 }
 customtest('Client App login using fixture',async ({ page,testDataForOrder }) => 
    {
        const poManager = new POManager(page);
   //js file- Login js, DashboardPage

   const products = page.locator(".card-body");
   const loginpage = poManager.getLoginPage();
   await loginpage.goto();
   await loginpage.validLogin(testDataForOrder.username,testDataForOrder.password);
   const dashboardPage = poManager.getDashboardpage();
   await dashboardPage.searchProduct(testDataForOrder.productName);
   await dashboardPage.navigateToCart();
   const orderviewpage = poManager.getorderviewpage();
   await orderviewpage.orderDetails('ind', 'India');
   const orderconfirmationpage = poManager.getorderconfirmationpage();
   const ordersPage = poManager.getorderPage();
   
 
});
 