const {test,expect} = require('@playwright/test');

// test.describe.configure({mode:'parallel'});
// test.describe.configure({mode:'serial'});
test('Popup validations', async({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // await page.goto('http://google.com');
    // await page.goBack();
    // await page.goForward();
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
   
    await page.locator('#confirmbtn').click();
    page.on('dialog', dialog => dialog.accept());
    // await page.locator('#confirmbtn').click();
    // page.on('dialog', dialog => dialog.dismiss());
    await page.locator('#mousehover').hover();

    const framePage = page.frameLocator('#courses-iframe');
    await framePage.locator('li a[href="lifetime-access"]:visible').click();
    const pagefollowers =await framePage.locator(".text h2").textContent();
    console.log(pagefollowers.split(' ')[1]);    
});

test('Screen shoot & Visual comparision', async({page}) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.locator('#displayed-text').screenshot({path: 'screenshot2.png'});
    await page.locator('#hide-textbox').click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator('#displayed-text')).toBeHidden();
});

test('Visual', async({page}) => {
    await page.goto('https://www.flightaware.com/');
    expect ( await page.screenshot()).toMatchSnapshot('landing.png');
});