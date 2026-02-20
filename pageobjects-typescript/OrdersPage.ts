import { Locator, Page } from "@playwright/test";

export default class OrdersPage {

    page:Page
    rows:Locator

    constructor(page:any) {
        this.page = page;
        this.rows=page.locator('tbody .ng-star-inserted')
    }

    async gotoViewOrder(id:any) {
     
        await this.rows.last().waitFor();
        const idCount = await this.rows.count();

        for (let i = 0; i < idCount; i++) {
            if ((await this.rows.locator('th').nth(i).textContent()) === id) {
                await this.rows.nth(i).locator('button').first().click();
                break;
            }
        }
    }
}
