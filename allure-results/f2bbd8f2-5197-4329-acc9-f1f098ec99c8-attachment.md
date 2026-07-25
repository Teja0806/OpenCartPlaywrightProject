# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logout.spec.ts >> User logout test @master @regression
- Location: tests\Logout.spec.ts:47:5

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('.btn.btn-primary') resolved to 2 elements:
    1) <a class="btn btn-primary" href="http://localhost/opencart/upload/index.php?route=account/register">Continue</a> aka getByRole('link', { name: 'Continue' })
    2) <input type="submit" value="Login" class="btn btn-primary"/> aka getByRole('button', { name: 'Login' })

Call log:
    - checking visibility of locator('.btn.btn-primary')

```

# Test source

```ts
  1  | import { Page, Locator } from "@playwright/test";
  2  | import { homePage } from "../pages/HomePage";
  3  | export class logOutPage {
  4  | 
  5  |     //Locators
  6  | 
  7  |     private readonly page: Page;
  8  |     private readonly logoutvalidation: Locator;
  9  |     private readonly btnContinue: Locator;
  10 | 
  11 |     constructor(page: Page) {
  12 |         this.page = page;
  13 |         this.logoutvalidation = page.locator("div[id='content'] h1");
  14 |         this.btnContinue = page.locator(".btn.btn-primary");
  15 |     }
  16 | 
  17 |     async clickOncontinue() {
  18 |         await this.btnContinue.click();
  19 |         return new homePage(this.page);
  20 |     }
  21 | 
  22 |     async isContinueButtonVisible(): Promise<boolean> {
> 23 |         return await this.btnContinue.isVisible();
     |                                       ^ Error: locator.isVisible: Error: strict mode violation: locator('.btn.btn-primary') resolved to 2 elements:
  24 |     }
  25 | }
  26 | 
```