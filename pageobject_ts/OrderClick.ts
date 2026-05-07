import type {Page, Locator} from '@playwright/test';

export class OrderClick {
    page: Page;
    orders: Locator;

    constructor(page:Page) {
        this.page = page;
        this.orders = page.locator('button[routerlink="/dashboard/myorders"]');
    }

    async orderLink() {
        await this.orders.filter({hasText:'  ORDERS'}).click();
    }
}
