class OrderViewPage
 {
  constructor(page)
   {
    this.page = page;
    this.listItems = page.locator('div li').first();
    this.productName = page.locator("h3:has-text('ZARA COAT 3')");
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.countryInput = page.getByPlaceholder('Select Country');
    this.countryDropdown = page.locator('.ta-results');
  }

  async orderDetails(countryPrefix = 'ind', countryName = 'India') 
  {
    await this.listItems.waitFor();
    
    await this.checkoutButton.click();

    await this.countryInput.pressSequentially(countryPrefix, { delay: 150 });
    await this.countryDropdown.waitFor();

    await this.countryDropdown
      .locator('button')
      .filter({ hasText: new RegExp(`^\\s*${countryName}\\s*$`) })
      .click();
  }
}

module.exports = { OrderViewPage };


   



