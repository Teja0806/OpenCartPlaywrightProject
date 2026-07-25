# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> UserRegistrationTest
- Location: tests\AccountRegistration.spec.ts:23:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | /* Test Account Regisstration
  2  | 
  3  | Tags:  @regression @sanity @master
  4  | 
  5  | steps:
  6  | 
  7  | 1. Navigate to application URL
  8  | 2. Go to My Account and click on Register
  9  | 3. Fill in Registration form with random testdata
  10 | 4. Check the radio buttons and agreement checkbox
  11 | 5. Click on Continue
  12 | 6. Validate the success message
  13 | 
  14 | */
  15 | 
  16 | 
  17 | import {test,expect} from "@playwright/test"
  18 | import { homePage } from "../pages/HomePage";
  19 | import { RegistrationPage } from "../pages/RegistrationPage";
  20 | import { TestConfig } from "../test.config";
  21 | import { RandomDataUtil } from "../utils/randomtdatagenerator";
  22 | 
  23 | test("UserRegistrationTest", async ({page})=>{
  24 | 
  25 |     const config = new TestConfig;
  26 |     await page.goto(config.appUrl);
  27 | 
  28 |     const homepage = new homePage(page);
  29 |     homepage.clickMyAccount();
  30 |     homepage.clickOnRegister();
  31 | 
  32 |     const regpage = new RegistrationPage(page);
  33 |     await regpage.enterFirstName(RandomDataUtil.getFirstName());
  34 |     await regpage.enterLastName(RandomDataUtil.getLastName());
  35 |     await regpage.enterEmail(RandomDataUtil.getEmail());
  36 |     await regpage.enterTelephone(RandomDataUtil.getTelephone());
  37 |     let password = RandomDataUtil.getPassword();
  38 |     await regpage.enterPassword(password);
  39 |     await regpage.confirmPassword(password);
  40 |    // await regpage.clickOnRadioButton();
  41 |     await regpage.checkbox();
  42 |     await regpage.clickOncontinue();
  43 |     const confrmssg = await regpage.getSuccessMessage();
  44 |     expect(confrmssg).toContain("Your Account Has Been Created!");
  45 | 
> 46 |     page.waitForTimeout(3000);
     |          ^ Error: page.waitForTimeout: Test ended.
  47 | 
  48 | })
  49 | 
```