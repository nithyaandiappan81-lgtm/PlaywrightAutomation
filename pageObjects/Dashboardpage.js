class DashboardPage 
{
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.productsText = page.locator('.card-body b');
    this.cart = page.locator("[routerlink*='cart']");
  }

  async searchProduct(productName) {
    await this.productsText.first().waitFor();
    const titles = await this.productsText.allTextContents();
    console.log(titles);

    await this.products
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add To Cart' })
      .click();
  }

  async navigateToCart() {
    await this.cart.click();
  
   }
  




}



module.exports = { DashboardPage };