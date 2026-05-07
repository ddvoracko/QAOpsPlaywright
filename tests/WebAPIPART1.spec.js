const {test,expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');
const orederPayLoad = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const loginPayLoad = {userEmail: "denisdvoracko@gmail.com", userPassword: "Nikolina1607"};

let response;

test.beforeAll(async()=> {
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext, loginPayLoad);
    response = await apiUtils.createOrder(orederPayLoad);
});

// test.beforeEach(() => {

// });

test('Place the order', async ({page}) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token',value)
    }, response.token);
    await page.goto('https://rahulshettyacademy.com/client/');
    await page.locator('button[routerlink="/dashboard/myorders"]').filter({hasText:'  ORDERS'}).click();
    const row = page.locator('tbody tr');
    await row.first().waitFor();
    // const filterOrder = await row.count();
   
    // for(let i=0; i < filterOrder; i++) {
    //   const text = await row.nth(i).textContent();
   
    //   if ( response.orederId.includes(cleanedOredrId)) 
    //      {
    //         await row.nth(i).getByRole('button', {name:'View'}).click();
    //         break;
    //      }
    // }
       
});