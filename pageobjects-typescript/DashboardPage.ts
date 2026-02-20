import { Locator, Page } from "@playwright/test";

export default class DashboardPage {

    page:Page
    products:Locator
    productTexts:Locator
    cart:Locator

    constructor(page:any) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productTexts = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
    }

    async addingProductToCart(productName:string) {
        await this.productTexts.first().waitFor();
        const count = await this.products.count();

        for (let i = 0; i < count; i++) {
            if (
                (await this.products.nth(i).locator('b').textContent()) ===
                productName
            ) {
                await this.products.nth(i).locator('text=Add To Cart').click();
                break;
            }
        }
    }

    async navigateToCart() {
        await this.cart.click();
    }
}
