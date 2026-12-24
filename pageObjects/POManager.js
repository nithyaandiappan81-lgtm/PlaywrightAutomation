const { Loginpage } = require("./LoginPage");
const { DashboardPage } = require("../pageObjects/Dashboardpage");
const { OrderViewPage } = require("./OrderViewPage");
const { OrdersPage } = require("./orderspage");
const { OrderConfirmationPage } = require("./orderconfirmationpage");

class POManager {
    constructor(page) {
        this.page = page;

        this.loginpage = new Loginpage(page);
        this.DashboardPage = new DashboardPage(page);
        this.orderviewpage = new OrderViewPage(page);
        this.orderPage = new OrdersPage(page);
        this.orderconfirmationpage = new OrderConfirmationPage(page);
    }

    getLoginPage() {
        return this.loginpage;
    }

    getDashboardpage() {
        return this.DashboardPage;
    }

    getorderviewpage() {
        return this.orderviewpage;
    }

    getorderconfirmationpage() {
        return this.orderconfirmationpage;
    }

    getorderPage() {
        return this.orderPage;
    }
}

module.exports = { POManager };