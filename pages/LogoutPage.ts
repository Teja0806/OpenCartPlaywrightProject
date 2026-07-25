import { Page, Locator } from "@playwright/test";
import { homePage } from "../pages/HomePage";
export class logOutPage {

    //Locators

    private readonly page: Page;
    private readonly logoutvalidation: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;
        this.logoutvalidation = page.locator("div[id='content'] h1");
        this.btnContinue = page.getByRole('link', { name: 'Continue' });
    }

    async clickOncontinue() {
        await this.btnContinue.click();
        return new homePage(this.page);
    }

    async isContinueButtonVisible(): Promise<boolean> {
        return await this.btnContinue.isVisible();
    }
}
