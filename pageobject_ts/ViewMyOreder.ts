import type { Locator, Page } from "@playwright/test";

export class ViewMyOrder {
    page: Page;
    row: Locator;


    constructor(page:Page) {
        this.page = page;
        this.row = page.locator('tbody tr');
    }

    async SearchForMyOrder(cleanedOredrId:any) {
        await this.row.first().waitFor();
        const filterOrder = await this.row.count();
        console.log(filterOrder);
        for(let i=0; i < filterOrder; i++) {
        const text = await this.row.nth(i).textContent();
        console.log(text);
    
        if ( text && text.includes(cleanedOredrId)) 
            {
                await this.row.nth(i).getByRole('button', {name:'View'}).click();
                break;
            }
        }
        }
}

