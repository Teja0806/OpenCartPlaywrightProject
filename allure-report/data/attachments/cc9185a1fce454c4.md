# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> UserRegistrationTest
- Location: tests\AccountRegistration.spec.ts:23:5

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('//h1[normalize-space()=\'Your Account Has Been Created!\']')

```

# Test source

```ts
  1   | import {test,expect,Locator,Page} from "@playwright/test"
  2   | 
  3   | export class RegistrationPage{
  4   | 
  5   |     //Locators
  6   | 
  7   |     private readonly page:Page;
  8   | 
  9   |     private readonly textfirstName:Locator;
  10  |     private readonly textlastName:Locator;
  11  |     private readonly textemail:Locator;
  12  |     private readonly texttelephone:Locator;
  13  |     private readonly textpassword:Locator;
  14  |     private readonly textconfirmPassword:Locator;
  15  |     private readonly subscribeRadioButton:Locator;
  16  |     private readonly agreementCheckBox:Locator;
  17  |     private readonly btnContinue:Locator;
  18  |     private readonly msgconfirmation:Locator;
  19  | 
  20  |     //Constructor
  21  | 
  22  |     constructor(page:Page){
  23  | 
  24  |         this.page = page;
  25  |         this.textfirstName = page.locator("#input-firstname");
  26  |         this.textlastName = page.locator("#input-lastname");
  27  |         this.textemail = page.locator("#input-email");
  28  |         this.texttelephone = page.locator("#input-telephone");
  29  |         this.textpassword = page.locator("#input-password");
  30  |         this.textconfirmPassword = page.locator("#input-confirm");
  31  |         this.subscribeRadioButton = page.locator("input[value='1'][name='newsl");
  32  |         this.agreementCheckBox = page.locator("input[value='1'][name='agree']");
  33  |         this.btnContinue = page.locator("input[value='Continue']");
  34  |         this.msgconfirmation = page.locator("//h1[normalize-space()='Your Account Has Been Created!']");
  35  |     }
  36  | 
  37  |     //Action methods
  38  | 
  39  |     async enterFirstName(fname: string):Promise<void>{
  40  |         try{
  41  |             await this.textfirstName.fill(fname);
  42  |         }
  43  |         catch(error){
  44  |             console.log("Exception occured while entering firstname",error);
  45  |             throw error;
  46  |         }
  47  |     }
  48  | 
  49  |     async enterLastName(lname: string):Promise<void>{
  50  |         try{
  51  |             await this.textlastName.fill(lname);
  52  |         }
  53  |         catch(error){
  54  |             console.log("Exception occured while entering lasstname",error);
  55  |             throw error;
  56  |         }
  57  |     }
  58  | 
  59  | 
  60  |     async enterEmail(email: string):Promise<void>{
  61  |         try{
  62  |             await this.textemail.fill(email);
  63  |         }
  64  |         catch(error){
  65  |             console.log("Exception occured while entering email",error);
  66  |             throw error;
  67  |         }
  68  |     }
  69  | 
  70  |     async enterTelephone(tnumber: string):Promise<void>{
  71  |         try{
  72  |             await this.texttelephone.fill(tnumber);
  73  |         }
  74  |         catch(error){
  75  |             console.log("Exception occured while entering number ",error);
  76  |             throw error;
  77  |         }
  78  |     }
  79  | 
  80  |     async enterPassword(password : string):Promise<void>{
  81  |         try{
  82  |             await this.textpassword.fill(password);
  83  |         }
  84  |         catch(error){
  85  |             console.log("Exception occured while entering password",error);
  86  |             throw error;
  87  |         }
  88  |     }
  89  | 
  90  |     async confirmPassword(confirmpwd: string):Promise<void>{
  91  |         await this.textconfirmPassword.fill(confirmpwd);
  92  |     }
  93  | 
  94  |     async clickOnRadioButton():Promise<void>{await this.subscribeRadioButton.click();}
  95  | 
  96  |     async checkbox():Promise<void>{await this.agreementCheckBox.check();}
  97  |     
  98  |     async clickOncontinue():Promise<void>{await this.btnContinue.click();}
  99  | 
  100 |     async getSuccessMessage():Promise<String>{ 
> 101 |         return await this.msgconfirmation.textContent()??'';
      |                                           ^ Error: locator.textContent: Target page, context or browser has been closed
  102 |     }
  103 | 
  104 |     async completeRegistration(userdata:{fname:string, lname:string, email:string, telephone:string, pwd: string}):Promise<void>{
  105 | 
  106 |         await this.textfirstName.fill(userdata.fname);
  107 |         await this.textlastName.fill(userdata.lname);
  108 |         await this.textemail.fill(userdata.email);
  109 |         await this.texttelephone.fill(userdata.telephone);
  110 |         await this.textpassword.fill(userdata.pwd);
  111 |         await this.textconfirmPassword.fill(userdata.pwd);
  112 |         await this.subscribeRadioButton.click();
  113 |         await this.agreementCheckBox.check();
  114 |         await this.btnContinue.click();
  115 |         await expect(this.msgconfirmation).toBeVisible();
  116 | 
  117 | 
  118 |     }
  119 | }
```