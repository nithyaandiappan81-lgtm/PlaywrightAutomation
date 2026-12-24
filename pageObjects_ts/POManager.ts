

import { Page } from '@playwright/test';

import { Loginpage } from './Loginpage';
import { DashboardPage } from './Dashboardpage';
import { OrderViewPage } from './OrderViewPage';
import { OrdersPage } from './orderspage';
import { OrderConfirmationPage } from './orderconfirmationpage';

export class POManager {

    readonly page: Page;
    readonly loginpage: Loginpage;
    readonly DashboardPage: DashboardPage;
    readonly orderviewpage: OrderViewPage;
    readonly orderPage: OrdersPage;
    readonly orderconfirmationpage: OrderConfirmationPage;

    constructor(page: Page) {
        this.page = page;

        this.loginpage = new Loginpage(page);
        this.DashboardPage = new DashboardPage(page);
        this.orderviewpage = new OrderViewPage(page);
        this.orderPage = new OrdersPage(page);
        this.orderconfirmationpage = new OrderConfirmationPage(page);
    }

    getLoginPage(): Loginpage {
        return this.loginpage;
    }

    getDashboardpage(): DashboardPage {
        return this.DashboardPage;
    }

    getorderviewpage(): OrderViewPage {
        return this.orderviewpage;
    }

    getorderconfirmationpage(): OrderConfirmationPage {
        return this.orderconfirmationpage;
    }

    getorderPage(): OrdersPage {
        return this.orderPage;
    }
}