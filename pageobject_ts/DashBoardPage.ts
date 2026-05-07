import type {Page, Locator} from '@playwright/test';


export class DashBoardPage {
    page: Page;
    products: Locator;
    productText: Locator;
    cart: Locator;
    constructor(page:Page) {
        this.page = page;
         this.products = page.locator('.card-body');
         this.productText = page.locator('.card-body b');
         this.cart = page.locator('[routerlink="/dashboard/cart"]');
    }

    async searchProductAddCart(productName:string) {
        await this.products.first().waitFor();
        const title = await this.productText.allTextContents()
        console.log(title);

        const count = await this.products.count();
        for(let i=0; i<count; i++)
         {
        if (await this.products.nth(i).locator("b").textContent() === productName)
            {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
                }
            }
        }
    async navigateToCart() {
        await this.cart.click();
    }
}

