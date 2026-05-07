export class ViewMyOrder {
    constructor(page) {
        this.row = page.locator('tbody tr');
    }

    async SearchForMyOrder(cleanedOredrId) {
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

