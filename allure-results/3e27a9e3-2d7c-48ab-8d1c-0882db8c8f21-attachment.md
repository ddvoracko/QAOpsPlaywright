# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasictest.spec.js >> @Web Browser Context PlayWright test
- Location: tests\UIBasictest.spec.js:3:1

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('[style*=\'block\']')

```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | 
  3  | test("@Web Browser Context PlayWright test", async ({ browser }) => {
  4  |   const context = await browser.newContext();
  5  |   const page = await context.newPage();
  6  |   // await page.route('**/*.{jpg,png,jpeg}', route=> route.abort());
  7  | 
  8  |   const userName = page.locator("#username");
  9  |   const security = page.locator("[type='password']");
  10 |   const singIn = page.locator("#signInBtn");
  11 |   const cardTitles = page.locator(".card-body a");
  12 |   page.on("request", (request) => console.log(request.url()));
  13 |   page.on("response", (response) =>
  14 |     console.log(response.url(), response.status()),
  15 |   );
  16 |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  17 |   console.log(await page.title());
  18 |   //css
  19 |   await userName.fill("rahulshettyacademy");
  20 |   await security.fill("Learning@830$3mK2");
  21 |   await singIn.click();
> 22 |   console.log(await page.locator("[style*='block']").textContent());
     |                                                      ^ Error: locator.textContent: Target page, context or browser has been closed
  23 |   await page.locator("[style*='block']").textContent("Incorect");
  24 |   //
  25 |   await userName.fill("");
  26 |   await userName.fill("rahulshettyacademy");
  27 |   await security.fill("");
  28 |   await security.fill("Learning@830$3mK2");
  29 |   await singIn.click();
  30 |   console.log(await cardTitles.first().textContent());
  31 |   console.log(await cardTitles.nth(1).textContent());
  32 |   const allTitels = await cardTitles.allTextContents();
  33 |   console.log(allTitels);
  34 | });
  35 | 
  36 | test("page PlayWright test", async ({ page }) => {
  37 |   await page.goto("https://google.com");
  38 |   //get title - assertion
  39 |   console.log(await page.title());
  40 |   await expect(page).toHaveTitle("Google");
  41 | });
  42 | 
  43 | test("@Web UI Cotrols", async ({ page }) => {
  44 |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  45 |   await page.locator("#username").fill("rahulshettyacademy");
  46 |   await page.locator("[type='password']").fill("Learning@830$3mK2");
  47 |   const dropdown = page.locator("select.form-control");
  48 |   await dropdown.selectOption("consult");
  49 |   const documentLink = page.locator("[href*='documents-request']");
  50 |   // await page.pause();
  51 |   await page.locator(".radiotextsty").nth(1).click();
  52 |   await page.locator("#okayBtn").click();
  53 |   //assertion
  54 |   await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
  55 |   // console.log(page.locator(".radiotextsty").nth(1)).isCheck();
  56 | 
  57 |   await page.locator("#terms").click();
  58 |   await expect(page.locator("#terms")).toBeChecked();
  59 |   await page.locator("#terms").uncheck();
  60 |   expect(await page.locator("#terms").isChecked()).toBeFalsy();
  61 |   await expect(documentLink).toHaveAttribute("class", "blinkingText");
  62 |   // await page.pause();
  63 | });
  64 | 
  65 | test("Child windows hadl", async ({ browser }) => {
  66 |   const context = await browser.newContext();
  67 |   const page = await context.newPage();
  68 |   const userName = page.locator("#username");
  69 |   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  70 |   const documentLink = page.locator("[href*='documents-request']");
  71 | 
  72 |   const [newPage] = await Promise.all([
  73 |     context.waitForEvent("page"),
  74 |     documentLink.click(),
  75 |   ]);
  76 | 
  77 |   const text = await newPage.locator(".red").textContent();
  78 |   const arrayText = text.split("@");
  79 |   const domain = arrayText[1].split(" ")[0];
  80 |   const name = domain[1].split(".com")[0];
  81 |   console.log(name);
  82 |   await userName.fill(name);
  83 |   console.log(await userName.inputValue());
  84 | });
  85 | 
```