# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logout.spec.ts >> User logout test @master @regression
- Location: tests\Logout.spec.ts:47:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | /**
  2  |  * Test Case: User Logout
  3  |  * 
  4  |  * Tags: @master @regression
  5  |  * 
  6  |  * Steps:
  7  |  * 1) Navigate to the application URL
  8  |  * 2) Go to Login page from Home page
  9  |  * 3) Login with valid credentials
  10 |  * 4) Verify 'My Account' page
  11 |  * 5) Click on Logout link
  12 |  * 6) Click on Continue button
  13 |  * 7) Verify user is redirected to Home Page
  14 |  */
  15 | 
  16 | import { test, expect } from '@playwright/test';
  17 | import { TestConfig } from '../test.config';
  18 | import { homePage } from "../pages/HomePage";
  19 | import { loginPage } from "../pages/LoginPage";
  20 | import { MyAccountPage } from '../pages/MyAccountPage';
  21 | import { logOutPage } from '../pages/LogoutPage';
  22 | 
  23 | // Declare shared variables
  24 | let config: TestConfig;
  25 | let homepage: homePage;
  26 | let lp: loginPage;
  27 | let myAccountPage: MyAccountPage;
  28 | let logoutPage: logOutPage;
  29 | 
  30 | // Setup before each test
  31 | test.beforeEach(async ({ page }) => {
  32 |   config = new TestConfig(); // Load test config
> 33 |   await page.goto(config.appUrl); // Step 1: Navigate to app URL
     |              ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  34 | 
  35 |   // Initialize page objects
  36 |   homepage = new homePage(page);
  37 |   lp = new loginPage(page);
  38 |   myAccountPage = new MyAccountPage(page);
  39 |   //logoutPage = new LogoutPage(page);
  40 | });
  41 | 
  42 | // Optional cleanup after each test
  43 | test.afterEach(async ({ page }) => {
  44 |   await page.close(); // Close the browser tab (helps keep tests clean)
  45 | });
  46 | 
  47 | test('User logout test @master @regression', async () => {
  48 |   // Step 2: Navigate to Login page
  49 |   await homepage.clickMyAccount();
  50 |   await homepage.clickOnLogin();
  51 | 
  52 |   // Step 3: Perform login using valid credentials
  53 |     lp.enterUserName(config.email);
  54 |     lp.enterPassWord(config.password);
  55 |     lp.loginButtonClick();
  56 | 
  57 |   // Step 4: Verify successful login
  58 |   expect(await myAccountPage.loggedInValidation()).toBeTruthy();
  59 | 
  60 |   // Step 5: Click Logout, which returns LogoutPage instance
  61 |   logoutPage = await myAccountPage.clickOnLogout();
  62 | 
  63 |   // Step 6: Verify "Continue" button is visible before clicking
  64 |   expect(await logoutPage.isContinueButtonVisible()).toBe(true);
  65 | 
  66 |   // Step 7: Click Continue and verify redirection to HomePage
  67 |   homepage = await logoutPage.clickOncontinue();
  68 |   expect(await homepage.isHomePageExists()).toBe(true);
  69 | });
  70 | 
```