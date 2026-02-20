import { Locator, Page } from "@playwright/test";

export default class LoginPage {

    page:Page
    userEmail:Locator
    password:Locator
    signInButton:Locator

    constructor(page:any) {

        this.page=page
        this.userEmail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInButton = page.locator("[value='Login']");
    }

    async gotTo() {
        await this.page.goto('https://rahulshettyacademy.com/client');
    }

    async validLogin(email:string, password:string) {
        await this.userEmail.fill(email);
        await this.password.fill(password);
        await this.signInButton.click();

        
    }
}
