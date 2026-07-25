/*steps

1. Navigate to application URL
2. click on login in MyAccount Page
3. Enter Username and Password
4. Click on Logout
5. click on continue
6. Verify successfulll Login by validating My Account Test

*/

import { test, expect, Page } from "@playwright/test"
import { homePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { TestConfig } from "../test.config";
import { MyAccountPage } from "../pages/MyAccountPage";
import { loginPage } from "../pages/LoginPage";


let homepage:homePage;
let config:TestConfig;
let myaccountpage: MyAccountPage;
let lp:loginPage;

test.beforeEach(async({page})=>{

    config = new TestConfig();
    page.goto(config.appUrl);

    homepage = new homePage(page);
    myaccountpage = new MyAccountPage(page);
    lp = new loginPage(page);
    
})

test.afterEach(async({page})=>{
    await page.waitForTimeout(3000);
    page.close();
})

test("Login Test @master @sanity @regression", ()=>{

    homepage.clickMyAccount();
    homepage.clickOnLogin();

    lp.enterUserName(config.email);
    lp.enterPassWord(config.password);
    lp.loginButtonClick();

    const isloggedin = myaccountpage.loggedInValidation();
    expect(isloggedin).toBeTruthy();
})
