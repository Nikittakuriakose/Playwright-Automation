export default class LoginPage {
    constructor(page) {

        this.page=page

        this.userEmail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.signInButton = page.locator("[value='Login']");
    }

    async gotTo() {
        await this.page.goto('https://rahulshettyacademy.com/client');
    }

    async validLogin(email, password) {
        await this.userEmail.fill(email);
        await this.password.fill(password);
        await this.signInButton.click();

        
    }
}
