const { test, expect } = require("@playwright/test");

test("@Web Browser Context PlayWright test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  // await page.route('**/*.{jpg,png,jpeg}', route=> route.abort());

  const userName = page.locator("#username");
  const security = page.locator("[type='password']");
  const singIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  page.on("request", (request) => console.log(request.url()));
  page.on("response", (response) =>
    console.log(response.url(), response.status()),
  );
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  //css
  await userName.fill("ahulshettyacademy");
  await security.fill("Learning@830$3mK2");
  await singIn.click();
  console.log(await page.locator("[style*='block']").textContent());
  await page.locator("[style*='block']").textContent("Incorect");
  //
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await security.fill("");
  await security.fill("Learning@830$3mK2");
  await singIn.click();
  console.log(await cardTitles.first().textContent());
  console.log(await cardTitles.nth(1).textContent());
  const allTitels = await cardTitles.allTextContents();
  console.log(allTitels);
});

test("page PlayWright test", async ({ page }) => {
  await page.goto("https://google.com");
  //get title - assertion
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("@Web UI Cotrols", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  const documentLink = page.locator("[href*='documents-request']");
  // await page.pause();
  await page.locator(".radiotextsty").nth(1).click();
  await page.locator("#okayBtn").click();
  //assertion
  await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
  // console.log(page.locator(".radiotextsty").nth(1)).isCheck();

  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(documentLink).toHaveAttribute("class", "blinkingText");
  // await page.pause();
});

test("Child windows hadl", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    documentLink.click(),
  ]);

  const text = await newPage.locator(".red").textContent();
  const arrayText = text.split("@");
  const domain = arrayText[1].split(" ")[0];
  const name = domain[1].split(".com")[0];
  console.log(name);
  await userName.fill(name);
  console.log(await userName.inputValue());
});
