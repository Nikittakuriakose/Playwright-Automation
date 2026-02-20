import { expect } from '@playwright/test';

export default class OrderSummaryPage {
    constructor(page) {
        this.page = page;
        this.heading = page.locator('.hero-primary');
        this.orderIds = page.locator('.em-spacer-1 .ng-star-inserted');
        this.orders = page.locator("li [routerlink*='/myorders']");
        this.orderId = page.locator('small + div');
    }

    async verifyText(expectedText) {
        await expect(this.heading).toContainText(expectedText);
    }

    async getOrderId() {
        await expect(this.orderIds).toHaveCount(1);
        const orderCount = await this.orderIds.count();
        let id;

        for (let i = 0; i < orderCount; i++) {
            id = await this.orderIds.textContent();
            id = id.replaceAll('|', '');
            id = id.trim();
            console.log(id);
        }

        return id;
    }

    async goToOrders() {
        await this.orders.click();
    }

    async verifyId(id) {
        const text = await this.orderId.textContent();
        expect(text.includes(id)).toBeTruthy();
    }
}
