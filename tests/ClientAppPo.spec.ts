import {test, expect,} from '@playwright/test';
import {POManager} from '../pageobject_ts/POManager.js';
import {custumtest} from'../utils_ts/test-base.js';
//Json=>sting=>js object
import dataSet from '../utils_ts/placeorderTestData.json' with{type: 'json'};

for(const data of dataSet) {
test(`@Web Client app Login ${data.productName}`, async ({page}) => {
    const poManger = new POManager(page);

    //Login
    const loginPage = poManger.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username, data.password);

    //dashboard
    const dashBoardPage = poManger.getDashBoardPage();
    await dashBoardPage.searchProductAddCart(data.productName);
    await dashBoardPage.navigateToCart();
    
    // Cart
    const cartPage = poManger.getCartPage();
    const bool = await cartPage.findCart(data.productName);
    await expect(bool).toBeTruthy();
    await cartPage.buyNow();
    
    // Buy Now - Card info
    const bayerInfo = poManger.getBayerInfo();
    await bayerInfo.SpenderCardInfo(data.creditCardNumber, data.cvv);
    await bayerInfo.cardExpire(data.day,data.month);
    await bayerInfo.nameOnCard();
    await bayerInfo.spenderPlace();
    const spenderEmail = await bayerInfo.SpenderName();
    await expect(spenderEmail).toContainText(data.username);
    await bayerInfo.placeOrder();

    //order finish
    const finOrder = poManger.getFinishedOrder()
    const textFinOrder = page.locator('.hero-primary');
    await expect(textFinOrder).toContainText(' Thankyou for the order. ');
    
    const oredrID:any = await finOrder.finshedOredrId();
    console.log(oredrID);

    //click on Orders
    await poManger.getOrderClick().orderLink();
    
    //view my orders
    const cleanedOredrId = oredrID.replace(/\|/g,'').trim();

    const viewmyOrder = poManger.getViewMyOrder();
    await viewmyOrder.SearchForMyOrder(cleanedOredrId);

    //check id oreder to contain in oredr details
    await expect(page.locator('.col-text')).toContainText(cleanedOredrId);
});
}

custumtest('New Login test ', async ({page,testDataForOrder}) => {
    const poManger = new POManager(page);

    //Login
    const loginPage = poManger.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);

    //dashboard
    const dashBoardPage = poManger.getDashBoardPage();
    await dashBoardPage.searchProductAddCart(testDataForOrder.productName);
    await dashBoardPage.navigateToCart();
    
    // Cart
    const cartPage = poManger.getCartPage();
    const bool = await cartPage.findCart(testDataForOrder.productName);
    expect(bool).toBeTruthy();
});

