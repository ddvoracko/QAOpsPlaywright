import { expect } from '@playwright/test';

export class CartPage {
    constructor(page) {
        this.page = page;
        this.cartItem = page.locator('.cart');
        this.buy = page.getByRole('button',{name:'Buy Now'});
    }

    async findCart(productName) {
        const product = this.page.locator(`.cartSection h3:has-text("${productName}")`);

        await expect(product).toBeVisible({ timeout: 10000 });
        return true;
    }

    async buyNow() {
        await this.buy.click();
    }

}

