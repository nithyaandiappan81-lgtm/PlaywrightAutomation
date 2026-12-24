const { expect } = require('@playwright/test');

class OrdersPage {
  constructor(page) {
    this.page = page;
    this.ordersNavButton = page.locator("button[routerlink*='myorders']");
    this.tableBody = page.locator('tbody');
    this.rows = page.locator('tbody tr');
    this.orderIdDetails = page.locator('.col-text');
  }

  async navigateToOrders() {
    await this.ordersNavButton.click();
    await this.tableBody.waitFor();
  }

  async viewOrder(orderId) {
    const cleanId = orderId.replace(/\|/g, '').trim();
    await this.rows
      .filter({ hasText: cleanId })
      .locator('button')
      .first()
      .click();
  }

  async verifyOrderDetails(orderId) {
    const cleanId = orderId.replace(/\|/g, '').trim();
    await expect(this.orderIdDetails).toContainText(cleanId);
  }
}

module.exports = { OrdersPage };