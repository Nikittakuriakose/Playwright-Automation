import test from '@playwright/test';
import { customTest } from '../utils-typescript/test-base';

import PageObjectManger from '../pageobjects-typescript/PageObjectManager';
import dataSet from '../utils/placeOrderTestData.json' assert { type: 'json' };

for (const data of dataSet) {
    test(`@Web Website complete navigation ${data.productName}`, async ({
        page,
    }) => {
        const pageObjectManger = new PageObjectManger(page);

        const loginPage = pageObjectManger.getLoginPage();
        const dashboardPage = pageObjectManger.getDashboardPage();
        const cartPage = pageObjectManger.getCartPage();
        const checkoutPage = pageObjectManger.getCheckoutPage();
        const orderSummaryPage = pageObjectManger.getOrderSummaryPage();
        const ordresPage = pageObjectManger.getOrdersPage();

        await loginPage.gotTo();
        await loginPage.validLogin(data.email, data.password);

        await dashboardPage.addingProductToCart(data.productName);
        await dashboardPage.navigateToCart();

        await cartPage.verifyProductInCart(data.productName);
        await cartPage.clickCheckoutButton();

        await checkoutPage.selectCountry('ind', 'India');
        await checkoutPage.verifyEmail(data.email);
        await checkoutPage.placeOrder();

        await orderSummaryPage.verifyText('Thankyou');
        const id = await orderSummaryPage.getOrderId();
        await orderSummaryPage.goToOrders();

        await ordresPage.gotoViewOrder(id);

        await orderSummaryPage.verifyId(id);
    });
}

customTest(`Custom test`, async ({ page ,testDataForOrder}) => {
    const pageObjectManger = new PageObjectManger(page);

    const loginPage = pageObjectManger.getLoginPage();
    const dashboardPage = pageObjectManger.getDashboardPage();
    const cartPage = pageObjectManger.getCartPage();
    const checkoutPage = pageObjectManger.getCheckoutPage();


    await loginPage.gotTo();
    await loginPage.validLogin(testDataForOrder.email, testDataForOrder.password);

    await dashboardPage.addingProductToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    await cartPage.verifyProductInCart(testDataForOrder.productName);
    await cartPage.clickCheckoutButton();

    await checkoutPage.selectCountry('ind', 'India');
    await checkoutPage.verifyEmail(testDataForOrder.email);
    await checkoutPage.placeOrder();
});
