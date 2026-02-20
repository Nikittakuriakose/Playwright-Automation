import CartPage from './CartPage.js';
import CheckoutPage from './CheckoutPage.js';
import DashboardPage from './DashboardPage.js';
import LoginPage from './LoginPage.js';
import OrdersPage from './OrdersPage.js';
import OrderSummaryPage from './OrderSummaryPage.js';

export default class PageObjectManger {
    constructor(page) {
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage=new CartPage(page);
        this.checkoutPage=new CheckoutPage(page);
        this.orderSummaryPage=new OrderSummaryPage(page);
        this.ordresPage=new OrdersPage(page);
    }

    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCartPage(){

        return this.cartPage;
    }

    getCheckoutPage(){

        return this.checkoutPage;
    }

    getOrderSummaryPage(){

        return this.orderSummaryPage;
    }

    getOrdersPage(){
        return this.ordresPage;
    }
}
