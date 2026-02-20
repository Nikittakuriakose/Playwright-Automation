import { expect } from '@playwright/test';

export default class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.inputCountry = page.locator("[placeholder='Select Country']");
        this.dropdown = page.locator('.ta-results');
        this.options = this.dropdown.locator('button');
        this.email = page.locator(".user__name [type='text']");
        this.placeOrderButton = page.locator('.action__submit');
    }

    async selectCountry(searchValue, countryName) {
        await this.inputCountry.pressSequentially(searchValue, { delay: 150 });

        await this.dropdown.waitFor();
        const optionsCount = await this.options.count();

        for (let i = 0; i < optionsCount; i++) {
            const text = await this.options.nth(i).textContent();

            if (text.trim() === countryName) {
                await this.options.nth(i).click();
                break;
            }
        }
    }

    async verifyEmail(email) {
        expect(this.email.first()).toHaveText(email);
    }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}
