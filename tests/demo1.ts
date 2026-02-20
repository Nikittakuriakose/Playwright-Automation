import {type Locator, type Page } from '@playwright/test';

let message1: string = 'Hello';
message1 = 'Hi';
let age1= 20;
let isActive: boolean = false;
let numbres1: number[] = [1, 2, 3];
let data: any = 'any';
data = 34;
data = 'jy';

console.log(message1, numbres1, age1, isActive, data);

function add(a: number, b: number): number {
    return a + b;
}

const output: number = add(3, 7);
console.log(output);

let user: {name:string,age:number,location:string} = { name: 'Bob', age: 34, location:"USA" };
user.location="UK";

console.log(user)


import { expect, PageScreenshotOptions } from "@playwright/test";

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
