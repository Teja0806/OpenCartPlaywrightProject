/* Test Account Regisstration

Tags:  @regression @sanity @master

steps:

1. Navigate to application URL
2. Go to My Account and click on Register
3. Fill in Registration form with random testdata
4. Check the radio buttons and agreement checkbox
5. Click on Continue
6. Validate the success message

*/


import { test, expect, Page } from "@playwright/test"
import { homePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { TestConfig } from "../test.config";
import { RandomDataUtil } from "../utils/randomtdatagenerator";

let homepage: homePage;
let regpage: RegistrationPage;
let page: Page;
let config: TestConfig;


test.beforeEach(async ({ page }) => {

    const config = new TestConfig;
    await page.goto(config.appUrl);

    homepage = new homePage(page);
    regpage = new RegistrationPage(page);
})

test.afterEach(async ({ page }) => {

    await page.waitForTimeout(3000);
    await page.close();
})

test("UserRegistrationTest @master @sanity @regression", async () => {


    homepage.clickMyAccount();
    homepage.clickOnRegister();


    await regpage.enterFirstName(RandomDataUtil.getFirstName());
    await regpage.enterLastName(RandomDataUtil.getLastName());
    await regpage.enterEmail(RandomDataUtil.getEmail());
    await regpage.enterTelephone(RandomDataUtil.getTelephone());
    let password = RandomDataUtil.getPassword();
    await regpage.enterPassword(password);
    await regpage.confirmPassword(password);
    // await regpage.clickOnRadioButton();
    await regpage.checkbox();
    await regpage.clickOncontinue();
    const confrmssg = await regpage.getSuccessMessage();
    expect(confrmssg).toContain("Your Account Has Been Created!");
})
