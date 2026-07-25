import{Page,Locator} from "@playwright/test"

export class loginPage{

    //Locators

    private readonly page:Page;
    private readonly loginusername:Locator;
    private readonly loginpassword:Locator;
    private readonly btnlogin:Locator;
    private readonly txterrormsg:Locator;

    //Constructor

    constructor(page:Page){

        this.page = page;
        this.loginusername = page.locator("#input-email");
        this.loginpassword = page.locator(" #input-password");
        this.btnlogin = page.locator("input[value='Login']");
        this.txterrormsg = page.locator(".alert.alert-danger.alert-dismissible");

    }

    async enterUserName(uname:string){
        await this.loginusername.fill(uname);
    }

    async enterPassWord(password:string){
        await this.loginpassword.fill(password);
    }

    async loginButtonClick(){await this.btnlogin.click();}

    async errormessg(){
        return this.txterrormsg.textContent();
    }


}