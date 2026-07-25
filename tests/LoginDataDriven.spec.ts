import { test, expect, Page } from "@playwright/test"
import { homePage } from "../pages/HomePage";
import { RegistrationPage } from "../pages/RegistrationPage";
import { TestConfig } from "../test.config";
import { MyAccountPage } from "../pages/MyAccountPage";
import { loginPage } from "../pages/LoginPage";
import { DataProvider } from "../utils/dataprovider";

//Load Json Data from login.JSON file

const jsonPath = "testdata/logindata.json";
const getJsonData = DataProvider.getTestDatafromJSON(jsonPath);

for (const data of getJsonData) {

    test(`LoginDataDriveTest: ${data.testName} @datadriven`, async ({ page }) => {

        const config = new TestConfig();
        await page.goto(config.appUrl);

        const hp = new homePage(page);
        await hp.clickMyAccount();
        await hp.clickOnLogin();

        const lp = new loginPage(page);
        lp.enterUserName(data.email);
        lp.enterPassWord(data.password);
        lp.loginButtonClick();

        if(data.expected.toLowerCase === 'success'){
            const macntpg = new MyAccountPage(page);
            const isloggedin=await macntpg.loggedInValidation();
            expect(isloggedin).toBeTruthy();
        }
        else{

            const errmsg= await lp.errormessg();
            expect(errmsg).toBe(" Warning: No match for E-Mail Address and/or Password.");
        }

    })

}


//Load CSV  Data from login.csv file

const csvPath = "testdata/logindata.csv";
const getcsvData = DataProvider.getTestDatafromCSV(csvPath);

for (const data of getcsvData) {

    test(`LoginDataDriveTestusingCSV: ${data.testName} @datadriven`, async ({ page }) => {

        const config = new TestConfig();
        await page.goto(config.appUrl);

        const hp = new homePage(page);
        await hp.clickMyAccount();
        await hp.clickOnLogin();

        const lp = new loginPage(page);
        lp.enterUserName(data.email);
        lp.enterPassWord(data.password);
        lp.loginButtonClick();

        if(data.expected.toLowerCase === 'success'){
            const macntpg = new MyAccountPage(page);
            const isloggedin=await macntpg.loggedInValidation();
            expect(isloggedin).toBeTruthy();
        }
        else{

            const errmsg= await lp.errormessg();
            expect(errmsg).toBe(" Warning: No match for E-Mail Address and/or Password.");
        }

    })

}