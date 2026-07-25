/**
 * Test Case: User Logout
 * 
 * Tags: @master @regression
 * 
 * Steps:
 * 1) Navigate to the application URL
 * 2) Go to Login page from Home page
 * 3) Login with valid credentials
 * 4) Verify 'My Account' page
 * 5) Click on Logout link
 * 6) Click on Continue button
 * 7) Verify user is redirected to Home Page
 */

import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { homePage } from "../pages/HomePage";
import { loginPage } from "../pages/LoginPage";
import { MyAccountPage } from '../pages/MyAccountPage';
import { logOutPage } from '../pages/LogoutPage';

// Declare shared variables
let config: TestConfig;
let homepage: homePage;
let lp: loginPage;
let myAccountPage: MyAccountPage;
let logoutPage: logOutPage;

// Setup before each test
test.beforeEach(async ({ page }) => {
  config = new TestConfig(); // Load test config
  await page.goto(config.appUrl); // Step 1: Navigate to app URL

  // Initialize page objects
  homepage = new homePage(page);
  lp = new loginPage(page);
  myAccountPage = new MyAccountPage(page);
  //logoutPage = new LogoutPage(page);
});

// Optional cleanup after each test
test.afterEach(async ({ page }) => {
  await page.close(); // Close the browser tab (helps keep tests clean)
});

test('User logout test @master @regression', async () => {
  // Step 2: Navigate to Login page
  await homepage.clickMyAccount();
  await homepage.clickOnLogin();

  // Step 3: Perform login using valid credentials
    await lp.enterUserName(config.email);
    await lp.enterPassWord(config.password);
    await lp.loginButtonClick();

  // Step 4: Verify successful login
  expect(await myAccountPage.loggedInValidation()).toBeTruthy();

  // Step 5: Click Logout, which returns LogoutPage instance
  logoutPage = await myAccountPage.clickOnLogout();

  // Step 6: Verify "Continue" button is visible before clicking
  expect(await logoutPage.isContinueButtonVisible()).toBe(true);

  // Step 7: Click Continue and verify redirection to HomePage
  homepage = await logoutPage.clickOncontinue();
  expect(await homepage.isHomePageExists()).toBe(true);
});
