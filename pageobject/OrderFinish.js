export class OrderFinish {
    constructor(page) {
        this.finishId = page.locator('.em-spacer-1 .ng-star-inserted')
    }

    async finshedOredrId() {
        return await this.finishId.textContent();
    }
}

