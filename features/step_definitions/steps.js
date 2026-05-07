import {When ,Then, Given, Before, setDefaultTimeout} from '@cucumber/cucumber';
import {POManager} from '../../pageobject/POManager.js';
import {expect} from '@playwright/test';
import playwright from '@playwright/test';

setDefaultTimeout(60 * 1000);

Given('A loging to Ecommerce application with {string} and {string}', async function (username, password) {
           // Write code here that turns the phrase above into concrete actions
        const browser = await playwright.chromium.launch({
            channel: 'msedge',
            headless: true
        });
        const context = await browser.newContext();
        this.page = await context.newPage();
        this.poManager = new POManager(this.page);
        const loginPage = this.poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(username, password);
         });

    When('Add {string} to Cart', async function (productName) {
        // Write code here that turns the phrase above into concrete actions
        const dashBoardPage = this.poManager.getDashBoardPage();
        await dashBoardPage.searchProductAddCart(productName);
        await dashBoardPage.navigateToCart();    
        });
        
    Then('Verify {string} is diplayed in the Cart', async function (productName) {
           // Write code here that turns the phrase above into concrete actions
        const cartPage = this.poManager.getCartPage();
        const bool = await cartPage.findCart(productName);
        await expect(bool).toBeTruthy();
        await cartPage.buyNow();
         });

    When('Enter valid details and Place the Order', async function (dataTable) {
        const data = dataTable.rowsHash();
           // Write code here that turns the phrase above into concrete actions
        const bayerInfo = this.poManager.getBayerInfo();
        await bayerInfo.SpenderCardInfo(
            data.creditCardNumber,
            data.cvv,
            data.day,
            data.month
            );
        await bayerInfo.spenderPlace();
        const spenderEmail = await bayerInfo.SpenderName();
        await expect(spenderEmail).toContainText(username);
        await bayerInfo.placeOrder();
        const finOrder = this.poManager.getFinishedOrder()
        const textFinOrder = this.page.locator('.hero-primary');
        await expect(textFinOrder).toContainText(' Thankyou for the order. ');
        const oredrID = await finOrder.finshedOredrId();
        console.log(oredrID);
           
         });

    Then('Verify order in present in the OrderHistory',async function () {
           // Write code here that turns the phrase above into concrete actions
        await this.poManager.getOrderClick().orderLink();
        const cleanedOredrId = oredrID.replace(/\|/g,'').trim();
        const viewmyOrder = this.poManager.getViewMyOrder();
        await viewmyOrder.SearchForMyOrder(cleanedOredrId);
        await expect(this.page.locator('.col-text')).toContainText(cleanedOredrId);
    });
         