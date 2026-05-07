export class BayerInfo {
    constructor(page) {
        this.cardInfo = page.locator('[type=text]');
        this.expireCard = page.locator('.payment__cc select');
        this.cardName = page.locator('.field input');
        this.cantry = page.locator('[placeholder="Select Country"]');
        this.india = page.locator('.ta-results',{hasText:' India'});
        this.spenderName = page.locator('.details__user label');
        this.submit = page.locator('.action__submit');
    }

    async SpenderCardInfo(creditCardNumber ,cvv, day, month) {
        await this.cardInfo.nth(0).fill(creditCardNumber);
        await this.cardInfo.nth(1).fill(cvv);
        await this.expireCard.nth(1).selectOption({label:day});
        await this.expireCard.selectOption({label:month});
        await this.cardName.nth(2).fill('MasterCard');   
    }

    async spenderPlace() {
        await this.cantry.pressSequentially('ind');
        await this.india.click();
    }

    async SpenderName() {
        return this.spenderName;
    }

    async placeOrder() {
        await this.submit.click();
    }

}
