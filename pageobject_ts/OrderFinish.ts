import type {Page, Locator} from '@playwright/test';


export class OrderFinish {
    page: Page;
    finishId: Locator;
    constructor(page: Page) {
        this.page = page;
        this.finishId = page.locator('.em-spacer-1 .ng-star-inserted')
    }

    async finshedOredrId() {
        return await this.finishId.textContent();
    }
}



