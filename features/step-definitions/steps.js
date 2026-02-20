import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given(
    'Login to E-commerce with {string} and {string}',
    { timeout: 30 * 1000 },
    async function (email, password) {
        this.email = email;

        const loginPage = this.pageObjectManger.getLoginPage();

        await loginPage.gotTo();
        await loginPage.validLogin(email, password);
    }
);

When(
    'Add {string} to cart',
    { timeout: 30 * 1000 },
    async function (productName) {
        const dashboardPage = this.pageObjectManger.getDashboardPage();

        await dashboardPage.addingProductToCart(productName);
    }
);

Then(
    'verify {string} is displayed in the cart',
    { timeout: 30 * 1000 },
    async function (productName) {
        const dashboardPage = this.pageObjectManger.getDashboardPage();
        const cartPage = this.pageObjectManger.getCartPage();

        await dashboardPage.navigateToCart();
        await cartPage.verifyProductInCart(productName);
    }
);

When(
    'Enter valid details and place order',
    { timeout: 30 * 1000 },
    async function () {
        const cartPage = this.pageObjectManger.getCartPage();
        const checkoutPage = this.pageObjectManger.getCheckoutPage();
        const orderSummaryPage = this.pageObjectManger.getOrderSummaryPage();

        await cartPage.clickCheckoutButton();

        await checkoutPage.selectCountry('ind', 'India');
        await checkoutPage.verifyEmail(this.email);
        await checkoutPage.placeOrder();

        await orderSummaryPage.verifyText('Thankyou');
    }
);

Then(
    'verify order is present in order history page',
    { timeout: 30 * 1000 },
    async function () {
        const orderSummaryPage = this.pageObjectManger.getOrderSummaryPage();
        const ordresPage = this.pageObjectManger.getOrdersPage();

        const id = await orderSummaryPage.getOrderId();
        await orderSummaryPage.goToOrders();

        await ordresPage.gotoViewOrder(id);

        await orderSummaryPage.verifyId(id);
    }
);

Given(
    'Login to E-commerce2 with {string} and {string}', {timeout:30*1000},
    async function (email, password) {
        const userName = this.page.locator('#username');
        const signIn = this.page.locator('#signInBtn');

        await this.page.goto(
            'https://rahulshettyacademy.com/loginpagePractise/'
        );

        await userName.fill(email);
        await this.page.locator("[type='password']").fill(password);
        await signIn.click();
    }
);

Then('Verified error message is displayed', {timeout:30*1000}, async function () {
    await expect(this.page.locator("[style*='block']")).toContainText(
        'Incorrect'
    );
});
