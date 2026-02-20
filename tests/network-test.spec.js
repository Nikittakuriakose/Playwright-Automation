import test, { expect, request } from '@playwright/test';
import APIUtils from '../utils/APIUtils';

const loginPayload = {
    userEmail: 'hangi@example.com',
    userPassword: 'Learning@830$3mK2',
};
const orderPayload = {
    orders: [{ country: 'Cuba', productOrderedId: '6960eae1c941646b7a8b3ed3' }],
};

const fakePayLoadOrders = { data: [], message: 'No Orders' };

let response;

test.beforeAll(async () => {
    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true,
    });

    const apiUtils = new APIUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
});

test('@API Placing order', async ({ page }) => {
    await page.addInitScript((value) => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto('https://rahulshettyacademy.com/client');

    await page.route(
        'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async (route) => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response,
                body,
            });

            //Intercepting the response(Changing the response in a way we want) -> API Response -> Fake Response (Using Playwright) -> Browser -> Render data on frond end
        }
    );

    await page.locator("li [routerlink*='/myorders']").click();

    // This also works
    // await page.getByText('No Orders').waitFor(); 

    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
    console.log(await page.getByText('No Orders').textContent());
});
