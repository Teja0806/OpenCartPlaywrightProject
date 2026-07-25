# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logout.spec.ts >> User logout test @master @regression
- Location: tests\Logout.spec.ts:47:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected: "Your Store"
Received: "Register Account"
Timeout:  5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    13 × unexpected value "Register Account"

```

```yaml
- navigation:
  - button "$ Currency ":
    - strong: $
    - text: Currency 
  - list:
    - listitem:
      - link "":
        - /url: http://localhost/opencart/upload/index.php?route=information/contact
      - text: "123456789"
    - listitem:
      - link " My Account":
        - /url: http://localhost/opencart/upload/index.php?route=account/account
    - listitem:
      - link " Wish List (0)":
        - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link " Shopping Cart":
        - /url: http://localhost/opencart/upload/index.php?route=checkout/cart
    - listitem:
      - link " Checkout":
        - /url: http://localhost/opencart/upload/index.php?route=checkout/checkout
- banner:
  - link "Your Store":
    - /url: http://localhost/opencart/upload/index.php?route=common/home
    - img "Your Store"
  - textbox "Search"
  - button ""
  - button " 0 item(s) - $0.00"
- navigation:
  - list:
    - listitem:
      - link "Desktops":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=20
    - listitem:
      - link "Laptops & Notebooks":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=18
    - listitem:
      - link "Components":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=25
    - listitem:
      - link "Tablets":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=57
    - listitem:
      - link "Software":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=17
    - listitem:
      - link "Phones & PDAs":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=24
    - listitem:
      - link "Cameras":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=33
    - listitem:
      - link "MP3 Players":
        - /url: http://localhost/opencart/upload/index.php?route=product/category&path=34
- list:
  - listitem:
    - link "":
      - /url: http://localhost/opencart/upload/index.php?route=common/home
  - listitem:
    - link "Account":
      - /url: http://localhost/opencart/upload/index.php?route=account/account
  - listitem:
    - link "Register":
      - /url: http://localhost/opencart/upload/index.php?route=account/register
- heading "Register Account" [level=1]
- paragraph:
  - text: If you already have an account with us, please login at the
  - link "login page":
    - /url: http://localhost/opencart/upload/index.php?route=account/login
  - text: .
- group "Your Personal Details":
  - text: Your Personal Details * First Name
  - textbox "* First Name":
    - /placeholder: First Name
  - text: "* Last Name"
  - textbox "* Last Name":
    - /placeholder: Last Name
  - text: "* E-Mail"
  - textbox "* E-Mail":
    - /placeholder: E-Mail
  - text: "* Telephone"
  - textbox "* Telephone":
    - /placeholder: Telephone
- group "Your Password":
  - text: Your Password * Password
  - textbox "* Password":
    - /placeholder: Password
  - text: "* Password Confirm"
  - textbox "* Password Confirm":
    - /placeholder: Password Confirm
- group "Newsletter":
  - text: Newsletter Subscribe
  - radio "Yes"
  - text: "Yes"
  - radio "No" [checked]
  - text: "No"
- text: I have read and agree to the
- link "Privacy Policy":
  - /url: http://localhost/opencart/upload/index.php?route=information/information/agree&information_id=3
- checkbox
- button "Continue"
- complementary:
  - link "Login":
    - /url: http://localhost/opencart/upload/index.php?route=account/login
  - link "Register":
    - /url: http://localhost/opencart/upload/index.php?route=account/register
  - link "Forgotten Password":
    - /url: http://localhost/opencart/upload/index.php?route=account/forgotten
  - link "My Account":
    - /url: http://localhost/opencart/upload/index.php?route=account/account
  - link "Address Book":
    - /url: http://localhost/opencart/upload/index.php?route=account/address
  - link "Wish List":
    - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
  - link "Order History":
    - /url: http://localhost/opencart/upload/index.php?route=account/order
  - link "Downloads":
    - /url: http://localhost/opencart/upload/index.php?route=account/download
  - link "Recurring payments":
    - /url: http://localhost/opencart/upload/index.php?route=account/recurring
  - link "Reward Points":
    - /url: http://localhost/opencart/upload/index.php?route=account/reward
  - link "Returns":
    - /url: http://localhost/opencart/upload/index.php?route=account/return
  - link "Transactions":
    - /url: http://localhost/opencart/upload/index.php?route=account/transaction
  - link "Newsletter":
    - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "About Us":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=4
    - listitem:
      - link "Delivery Information":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=6
    - listitem:
      - link "Privacy Policy":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=3
    - listitem:
      - link "Terms & Conditions":
        - /url: http://localhost/opencart/upload/index.php?route=information/information&information_id=5
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: http://localhost/opencart/upload/index.php?route=information/contact
    - listitem:
      - link "Returns":
        - /url: http://localhost/opencart/upload/index.php?route=account/return/add
    - listitem:
      - link "Site Map":
        - /url: http://localhost/opencart/upload/index.php?route=information/sitemap
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: http://localhost/opencart/upload/index.php?route=product/manufacturer
    - listitem:
      - link "Gift Certificates":
        - /url: http://localhost/opencart/upload/index.php?route=account/voucher
    - listitem:
      - link "Affiliate":
        - /url: http://localhost/opencart/upload/index.php?route=affiliate/login
    - listitem:
      - link "Specials":
        - /url: http://localhost/opencart/upload/index.php?route=product/special
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: http://localhost/opencart/upload/index.php?route=account/account
    - listitem:
      - link "Order History":
        - /url: http://localhost/opencart/upload/index.php?route=account/order
    - listitem:
      - link "Wish List":
        - /url: http://localhost/opencart/upload/index.php?route=account/wishlist
    - listitem:
      - link "Newsletter":
        - /url: http://localhost/opencart/upload/index.php?route=account/newsletter
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
      - /url: http://www.opencart.com
    - text: Your Store © 2026
```

# Test source

```ts
  1   | import { tr } from "@faker-js/faker";
  2   | import {Page,test,Locator, expect} from "@playwright/test"
  3   | 
  4   | export class homePage{
  5   | 
  6   |     //locators
  7   | 
  8   |     private readonly page:Page;
  9   | 
  10  |     private readonly lnkMyAccount:Locator;
  11  |     private readonly lnkRegister:Locator;
  12  |     private readonly lnkLogin:Locator;
  13  |     private readonly txtSearchBox:Locator;
  14  |     private readonly btnSearch:Locator;
  15  | 
  16  | 
  17  |     //constructor
  18  | 
  19  |     constructor(page:Page){
  20  | 
  21  |         this.page=page;
  22  | 
  23  |         this.lnkMyAccount = page.locator("//a[@title='My Account']");
  24  |         this.lnkRegister = page.locator("//a[normalize-space()='Register']");
  25  |         this.lnkLogin = page.locator("//a[normalize-space()='Login']");
  26  |         this.txtSearchBox = page.locator("//input[@placeholder='Search']");
  27  |         this.btnSearch = page.locator("//button[@class='btn btn-default btn-lg']");
  28  |     }
  29  | 
  30  |     //action methods
  31  | 
  32  |     //Check is home page exists : Additional Methos
  33  | 
  34  |     async isHomePageExists(){
  35  | 
  36  |         let title:string = await this.page.title();
  37  |         if(title){
> 38  |             await expect(this.page).toHaveTitle("Your Store");
      |                                     ^ Error: expect(page).toHaveTitle(expected) failed
  39  |            return true;
  40  |         }
  41  |         else return false;
  42  |     }
  43  | 
  44  |     //click on MyAccount Link
  45  | 
  46  |     async clickMyAccount(){
  47  | 
  48  |         try {
  49  |             await this.lnkMyAccount.click()
  50  |         } catch (error) {
  51  | 
  52  |             console.log("Exception Occured while clicking on My Account" , error);
  53  |             throw error;   
  54  |         }
  55  |         
  56  |     }
  57  | 
  58  |     //Click on Registration Linl
  59  | 
  60  |     async clickOnRegister(){
  61  | 
  62  |         try {
  63  |             await this.lnkRegister.click()
  64  |         } catch (error) {
  65  | 
  66  |             console.log("Exception Occured while clicking on My Account" , error);
  67  |             throw error;   
  68  |         }
  69  |         
  70  |     }
  71  | 
  72  |     //Click on Login click
  73  |     
  74  |     async clickOnLogin(){
  75  | 
  76  |         try {
  77  |             await this.lnkLogin.click()
  78  |         } catch (error) {
  79  | 
  80  |             console.log("Exception Occured while clicking on My Account" , error);
  81  |             throw error;   
  82  |         }
  83  |       
  84  |     }
  85  | 
  86  |     //Enter Product Name in the search box
  87  | 
  88  |     async productSearch(pname:string){
  89  |         try{
  90  |             await this.txtSearchBox.fill("Laptop");
  91  |         }
  92  |         catch(error){
  93  |             console.log("Exception Occured while clicking on My Account" , error);
  94  |             throw error;   
  95  |         }
  96  | 
  97  |     }
  98  |       
  99  |     //Click on search Button
  100 | 
  101 |     async clickOnSearch(){
  102 |         try {
  103 | 
  104 |             await this.btnSearch.click();            
  105 |         } catch (error) {
  106 | 
  107 |             console.log("Exception Occured while clicking on My Account" , error);
  108 |             throw error;   
  109 |             
  110 |         }
  111 |     }
  112 | 
  113 | }
```