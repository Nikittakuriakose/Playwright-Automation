import { expect, Locator, Page } from "@playwright/test";

export default class CartPage {

    page: Page
    productList:Locator
    checkoutButton:Locator

    constructor(page:any) {
        this.page = page;
        this.productList = page.locator("div[class='cart'] li");
        this.checkoutButton = page.locator("button[type='button']");
    }

    async verifyProductInCart(productName:any) {
        await this.productList.first().waitFor();

        const isPresent = this.page
            .locator(`h3:has-text('${productName}')`)
            .isVisible();
        expect(isPresent).toBeTruthy();
    }

    async clickCheckoutButton() {
        await this.checkoutButton.nth(1).click();
    }
}
