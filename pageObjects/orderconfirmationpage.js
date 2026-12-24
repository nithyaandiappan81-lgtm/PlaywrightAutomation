

class OrderConfirmationPage {
  constructor(page) {
    this.page = page;
    this.thankYouMessage = page.locator('.hero-primary');
    this.orderIdLabel = page.locator('.em-spacer-1 .ng-star-inserted');
  }

  async verifyThankYou() {
    await expect(this.thankYouMessage).toHaveText('Thankyou for the order.');
  }

  async getOrderId() {
    return await this.orderIdLabel.textContent();
  }
}

module.exports = { OrderConfirmationPage };