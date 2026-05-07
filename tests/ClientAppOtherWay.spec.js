const {test,expect} = require('@playwright/test');
const { userInfo } = require('node:os');

test('Login page test', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());

    const email = 'denisdvoracko@gmail.com';
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    await page.getByPlaceholder('email@example.com').fill(email);
    await page.getByPlaceholder('enter your passsword').fill('Nikolina1607');
    await page.getByRole('button', {name: 'Login'} ).click();
// // zara coat 3
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();

    await page.locator('.card-body').filter({hasText:'ZARA COAT 3'})
    .getByRole('button', {name: 'Add To Cart'}).click(); 

    await page.getByRole('listitem').getByRole('button', {name:'   Cart '}).click();

    // // Cart
    await expect(page.getByText('ZARA COAT 3')).toBeVisible();
    await page.getByRole('button',{name:'Checkout'}).click();
    
    // // Buy Now - Card info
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

    // //User input
    await page.getByPlaceholder("Select Country").pressSequentially('ind');
    await page.getByRole('button',{name:' India'}).nth(1).click();
 

    const userName = 'denisdvoracko@gmail.com';
    await expect(page.locator('.details__user label')).toContainText(userName);

    await page.getByText('Place Order ').click();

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