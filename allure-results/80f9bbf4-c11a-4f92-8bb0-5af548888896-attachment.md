# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logout.spec.ts >> User logout test @master @regression
- Location: tests\Logout.spec.ts:47:5

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('h2:nth-child(1)') resolved to 2 elements:
    1) <h2>New Customer</h2> aka getByRole('heading', { name: 'New Customer' })
    2) <h2>Returning Customer</h2> aka getByRole('heading', { name: 'Returning Customer' })

Call log:
    - checking visibility of locator('h2:nth-child(1)')

```

# Test source

```ts
  1  | import {Page,Locator} from "@playwright/test"
  2  | import { logOutPage } from "./LogoutPage";
  3  | 
  4  | export class MyAccountPage{
  5  | 
  6  |     //Locators
  7  | 
  8  |     private readonly page:Page;
  9  |     private readonly loggedInText:Locator;
  10 |     private readonly logoutLink : Locator;
  11 | 
  12 |     //constructor
  13 | 
  14 |     constructor(page:Page){
  15 | 
  16 |         this.page = page;
  17 |         this.loggedInText= page.locator("h2:nth-child(1)");
  18 |         this.logoutLink = page.locator("a:nth-child(13)");
  19 |     }
  20 | 
  21 |     async loggedInValidation(){
  22 | 
  23 |         try{
> 24 |             const isvisible = await this.loggedInText.isVisible();
     |                                                       ^ Error: locator.isVisible: Error: strict mode violation: locator('h2:nth-child(1)') resolved to 2 elements:
  25 |             return isvisible;
  26 |         }
  27 |         catch(error){
  28 |             console.log("Exception occurred while accessing MyAccountPage", error);
  29 |             throw error;
  30 |         }
  31 | 
  32 | }
  33 | 
  34 | async clickOnLogout(){
  35 |     await this.logoutLink.click();
  36 |     return new logOutPage(this.page);
  37 | }
  38 | }
```