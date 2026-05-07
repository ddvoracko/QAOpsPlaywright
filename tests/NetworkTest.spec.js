const { test, expect, request } = require("@playwright/test");
const { APiUtils } = require("../utils/APiUtils");

const orederPayLoad = {
  orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};
const loginPayLoad = {
  userEmail: "denisdvoracko@gmail.com",
  userPassword: "Nikolina1607",
};
const fakePlayLoadOrders = { data: [], message: "No Orders" };

let response;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const apiUtils = new APiUtils(apiContext, loginPayLoad);
  response = await apiUtils.createOrder(orederPayLoad);
});

test("Place the order", async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.token);

  await page.goto("https://rahulshettyacademy.com/client/");
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePlayLoadOrders);
      route.fulfill({
        response,
        body,
      });
      //intercepting response - Api response->|||{fakeresponse}->browser->render data on front end
    },
  );

  await page
    .locator('button[routerlink="/dashboard/myorders"]')
    .filter({ hasText: "  ORDERS" })
    .click();
  await page.waitForResponse(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
  );
  console.log(await page.locator(".mt-4").textContent());
});
