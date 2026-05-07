//login UI -> .json
//test browser-> .json, cart-, orederdetails, orderhistory

const {test,expect} = require('@playwright/test');
let webContext;

test.beforeAll(async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').fill('denisdvoracko@gmail.com');
    await page.locator('#userPassword').fill('Nikolina1607');
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});
})

test('Login page test', async () => {
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const products = page.locator('.card-body');
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents()
    console.log(titles);

    // zara coat 3
    const count = await products.count();
    for(let i=0; i<count; i++)
    {
       if (await products.nth(i).locator("b").textContent() === productName)
       {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
       }
    }
  
    await page.locator('[routerlink="/dashboard/cart"]').click();

    // Cart
    await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    await page.locator('.cart').filter({hasText: 'ZARA COAT 3' })
    .getByRole('button',{name:'Buy Now'}).click();
    
    // Buy Now - Card info
    await page.locator('[type=text]').nth(0).fill('1993 1992 2022 2000');
    await page.locator('[type=text]').nth(1).fill('167');

    const expireDay = page.locator('.payment__cc select').nth(1);
    await expireDay.selectOption('25');
    const selectValueDay = await expireDay.inputValue();
    expect(selectValueDay).toBe('25');

    const expireMonth = page.locator('.payment__cc select').nth(0);
    await expireMonth.selectOption('10');
    const selectValueMonth = await expireMonth.inputValue('');
    expect(selectValueMonth).toBe('10');

    await page.locator('.field input').nth(2).fill('MasterCard');
    // page.locator('.field input').nth(3).fill('afjjfa');

    //User input
    // await page.locator('.details__user input').nth(1).fill('Serbia'); work
    await page.locator('[placeholder="Select Country"]').pressSequentially('ind');
    await page.locator('.ta-results',{hasText:' India'}).click();
 

    const userName = 'denisdvoracko@gmail.com';
    await expect(page.locator('.details__user label')).toContainText(userName);

    await page.locator('.action__submit').click();

    //order finish

    await expect(page.locator('.hero-primary')).toContainText(' Thankyou for the order. ');
    const oredrID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(oredrID);

    //click on Oreders
    await page.locator('button[routerlink="/dashboard/myorders"]').filter({hasText:'  ORDERS'}).click();
    
    //view my orders
    const cleanedOredrId = oredrID.replace(/\|/g,'').trim();

    const row = page.locator('tbody tr');
    await row.first().waitFor();
    const filterOrder = await row.count();
    console.log(filterOrder);
    for(let i=0; i < filterOrder; i++) {
      const text = await row.nth(i).textContent();
      console.log(text);
   
      if ( text && text.includes(cleanedOredrId)) 
         {
            await row.nth(i).getByRole('button', {name:'View'}).click();
            break;
         }
    }

    //check id oreder to contain in oredr details
    await expect(page.locator('.col-text')).toContainText(cleanedOredrId);

    
});

test('Test case 2', async () => {
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client');
    const products = page.locator('.card-body');
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents()
    console.log(titles);
});