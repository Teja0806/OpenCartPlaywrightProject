import { tr } from "@faker-js/faker";
import { Page, test, Locator, expect } from "@playwright/test"

export class homePage {

    //locators

    private readonly page: Page;

    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearchBox: Locator;
    private readonly btnSearch: Locator;


    //constructor

    constructor(page: Page) {

        this.page = page;

        this.lnkMyAccount = page.locator("//a[@title='My Account']");
        this.lnkRegister = page.locator("//a[normalize-space()='Register']");
        this.lnkLogin = page.locator("//a[normalize-space()='Login']");
        this.txtSearchBox = page.locator("//input[@placeholder='Search']");
        this.btnSearch = page.locator("//button[@class='btn btn-default btn-lg']");
    }

    //action methods

    //Check is home page exists : Additional Methos

    async isHomePageExists() {

        const title = await this.page.title();
        console.log("Actual Page Title:", title);
        if (title) {
            await expect(this.page).toHaveTitle("Your Store");
            return true;
        }
        else return false;
    }

    //click on MyAccount Link

    async clickMyAccount() {

        try {
            await this.lnkMyAccount.click()
        } catch (error) {

            console.log("Exception Occured while clicking on My Account", error);
            throw error;
        }

    }

    //Click on Registration Linl

    async clickOnRegister() {

        try {
            await this.lnkRegister.click()
        } catch (error) {

            console.log("Exception Occured while clicking on My Account", error);
            throw error;
        }

    }

    //Click on Login click

    async clickOnLogin() {

        try {
            await this.lnkLogin.click()
        } catch (error) {

            console.log("Exception Occured while clicking on My Account", error);
            throw error;
        }

    }

    //Enter Product Name in the search box

    async productSearch(pname: string) {
        try {
            await this.txtSearchBox.fill("Laptop");
        }
        catch (error) {
            console.log("Exception Occured while clicking on My Account", error);
            throw error;
        }

    }

    //Click on search Button

    async clickOnSearch() {
        try {

            await this.btnSearch.click();
        } catch (error) {

            console.log("Exception Occured while clicking on My Account", error);
            throw error;

        }
    }

}