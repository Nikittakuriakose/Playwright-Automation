import test, { expect, request } from '@playwright/test';
import APIUtils from '../utils/APIUtils';

const loginPayload = {
    userEmail: 'hangi@example.com',
    userPassword: 'Learning@830$3mK2',
};
const orderPayload = {
    orders: [{ country: 'Cuba', productOrderedId: '6960eae1c941646b7a8b3ed3' }],
};

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true,
    });

    const apiUtils = new APIUtils(apiContext, loginPayload);
    response =await apiUtils.createOrder(orderPayload);
});

test('@API Placing order', async ({ page }) => {

    await page.addInitScript((value) => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');

    await page.locator("li [routerlink*='/myorders']").click();

    const rows = page.locator('tbody .ng-star-inserted');
    await rows.last().waitFor();
    const idCount = await rows.count();
    console.log(idCount);

    for (let i = 0; i < idCount; i++) {
        if ((await rows.locator('th').nth(i).textContent()) === response.orderId) {
            await rows.locator('button').first().click();
            break;
        }
    }

    const text = await page.locator('small + div').textContent();

    expect(text.includes(response.orderId)).toBeTruthy();
});
