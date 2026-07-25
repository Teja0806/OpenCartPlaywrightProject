import {test,expect,Locator,Page} from "@playwright/test"

export class RegistrationPage{

    //Locators

    private readonly page:Page;

    private readonly textfirstName:Locator;
    private readonly textlastName:Locator;
    private readonly textemail:Locator;
    private readonly texttelephone:Locator;
    private readonly textpassword:Locator;
    private readonly textconfirmPassword:Locator;
    private readonly subscribeRadioButton:Locator;
    private readonly agreementCheckBox:Locator;
    private readonly btnContinue:Locator;
    private readonly msgconfirmation:Locator;

    //Constructor

    constructor(page:Page){

        this.page = page;
        this.textfirstName = page.locator("#input-firstname");
        this.textlastName = page.locator("#input-lastname");
        this.textemail = page.locator("#input-email");
        this.texttelephone = page.locator("#input-telephone");
        this.textpassword = page.locator("#input-password");
        this.textconfirmPassword = page.locator("#input-confirm");
        this.subscribeRadioButton = page.locator("input[value='1'][name='newsl");
        this.agreementCheckBox = page.locator("input[value='1'][name='agree']");
        this.btnContinue = page.locator("input[value='Continue']");
        this.msgconfirmation = page.locator("div[id='content'] h1");
    }

    //Action methods

    async enterFirstName(fname: string):Promise<void>{
        try{
            await this.textfirstName.fill(fname);
        }
        catch(error){
            console.log("Exception occured while entering firstname",error);
            throw error;
        }
    }

    async enterLastName(lname: string):Promise<void>{
        try{
            await this.textlastName.fill(lname);
        }
        catch(error){
            console.log("Exception occured while entering lasstname",error);
            throw error;
        }
    }


    async enterEmail(email: string):Promise<void>{
        try{
            await this.textemail.fill(email);
        }
        catch(error){
            console.log("Exception occured while entering email",error);
            throw error;
        }
    }

    async enterTelephone(tnumber: string):Promise<void>{
        try{
            await this.texttelephone.fill(tnumber);
        }
        catch(error){
            console.log("Exception occured while entering number ",error);
            throw error;
        }
    }

    async enterPassword(password : string):Promise<void>{
        try{
            await this.textpassword.fill(password);
        }
        catch(error){
            console.log("Exception occured while entering password",error);
            throw error;
        }
    }

    async confirmPassword(confirmpwd: string):Promise<void>{
        await this.textconfirmPassword.fill(confirmpwd);
    }

    async clickOnRadioButton():Promise<void>{await this.subscribeRadioButton.click();}

    async checkbox():Promise<void>{await this.agreementCheckBox.check();}
    
    async clickOncontinue():Promise<void>{await this.btnContinue.click();}

    async getSuccessMessage():Promise<String>{ 
        return await this.msgconfirmation.textContent()??'';
    }

    async completeRegistration(userdata:{fname:string, lname:string, email:string, telephone:string, pwd: string}):Promise<void>{

        await this.textfirstName.fill(userdata.fname);
        await this.textlastName.fill(userdata.lname);
        await this.textemail.fill(userdata.email);
        await this.texttelephone.fill(userdata.telephone);
        await this.textpassword.fill(userdata.pwd);
        await this.textconfirmPassword.fill(userdata.pwd);
        await this.subscribeRadioButton.click();
        await this.agreementCheckBox.check();
        await this.btnContinue.click();
        await expect(this.msgconfirmation).toBeVisible();


    }
}