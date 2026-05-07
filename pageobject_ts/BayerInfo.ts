import type { Page, Locator} from '@playwright/test';

export class BayerInfo {
    page: Page;
    cardInfo: Locator;
    expireCard: Locator;
    cardName: Locator;
    cantry: Locator;
    india: Locator;
    spenderName: Locator;
    submit: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cardInfo = page.locator('[type=text]');
        this.expireCard = page.locator('.payment__cc select');
        this.cardName = page.locator('.field input');
        this.cantry = page.locator('[placeholder="Select Country"]');
        this.india = page.locator('.ta-results',{hasText:' India'});
        this.spenderName = page.locator('.details__user label');
        this.submit = page.locator('.action__submit');
    }

    async SpenderCardInfo(creditCardNumber:string , cvv:string) {
        await this.cardInfo.nth(0).fill(creditCardNumber);
        await this.cardInfo.nth(1).fill(cvv);    
    }

    async cardExpire(day:string, month:string) {
        await this.expireCard.nth(1).selectOption(day);
        await this.expireCard.nth(0).selectOption(month);
    }

    async nameOnCard() {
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


