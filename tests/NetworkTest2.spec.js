const { test, expect } = require("@playwright/test");

test("Security test request intercept", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("denisdvoracko@gmail.com");
  await page.locator("#userPassword").fill("Nikolina1607");
  await page.locator("#login").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  console.log(await page.locator(".card-body b").allTextContents());
  await page.locator('[routerlink="/dashboard/myorders"]').click();

  //login and reach orders page
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) =>
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69dbdd43f96ba51a655ec20a",
      }),
  );
  await page.locator('button:has-text("View")').first().click();

  await expect(page.locator('p').last()).toHaveText('You are not authorize to view this order');
});
