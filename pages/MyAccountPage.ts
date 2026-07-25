import {Page,Locator} from "@playwright/test"
import { logOutPage } from "./LogoutPage";

export class MyAccountPage{

    //Locators

    private readonly page:Page;
    private readonly loggedInText:Locator;
    private readonly logoutLink : Locator;

    //constructor

    constructor(page:Page){

        this.page = page;
        this.loggedInText = page.locator('h2:has-text("My Account")');
        this.logoutLink = page.locator("a:nth-child(13)");
    }

    async loggedInValidation():Promise<Boolean>{

        try{
            const isvisible = await this.loggedInText.isVisible();
            return isvisible;
        }
        catch(error){
            console.log("Exception occurred while accessing MyAccountPage", error);
            throw error;
        }

}

async clickOnLogout(){
    await this.logoutLink.click();
    return new logOutPage(this.page);
}
}