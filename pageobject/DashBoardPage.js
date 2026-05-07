export class DashBoardPage {
    constructor(page) {
         this.products = page.locator('.card-body');
         this.productText = page.locator('.card-body b');
         this.cart = page.locator('[routerlink="/dashboard/cart"]');
    }

    async searchProductAddCart(productName) {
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

