export class OrderClick {
    constructor(page) {
       this.orders = page.locator('button[routerlink="/dashboard/myorders"]');
    }

    async orderLink() {
        await this.orders.filter({hasText:'  ORDERS'}).click();
    }
}

