import { LoginPage } from "../pageobject_ts/LoginPage.js";
import { DashBoardPage } from "./DashBoardPage.js";
import { CartPage } from "./CartPage.js";
import {BayerInfo} from './BayerInfo.js';
import {OrderClick}  from "./OrderClick.js";
import {OrderFinish}  from './OrderFinish.js';
import {ViewMyOrder}  from './ViewMyOreder.js';
import type {Page} from '@playwright/test';

export class POManager {
    loginPage: LoginPage;
    page: Page;
    dashBoardPage: DashBoardPage;
    cartPage: CartPage;
    bayerInfo: BayerInfo;
    ordersClick: OrderClick;
    orderFinish: OrderFinish;
    viewMyOrder: ViewMyOrder;

    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashBoardPage = new DashBoardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.bayerInfo = new BayerInfo(this.page);
        this.ordersClick = new OrderClick(this.page);
        this.orderFinish = new OrderFinish(this.page);
        this.viewMyOrder = new ViewMyOrder(this.page)
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashBoardPage() {
        return this.dashBoardPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getBayerInfo() {
        return this.bayerInfo;
    }

    getFinishedOrder() {
        return this.orderFinish;
    }

    getOrderClick() {
        return this.ordersClick;
    }

    getViewMyOrder() {
        return this.viewMyOrder;
    }
}

