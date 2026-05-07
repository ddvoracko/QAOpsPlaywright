import type {Page, Locator} from '@playwright/test';

export class CartPage {
    cartItem: Locator;
    buy: Locator;
    page: Page;
    constructor(page: Page) {
        this.page = page;
        this.cartItem = page.locator('div li');
        this.buy = page.getByRole('button',{name:'Buy Now'});
    }

    async findCart(productName: string) {
        await this.cartItem.first().waitFor();
        return await this.page.locator(`h3:has-text('${productName}')`).isVisible();
    }

    async buyNow() {
        await this.buy.click();
    }

}


