import CartPage from './CartPage';
import CheckoutPage from './CheckoutPage';
import DashboardPage from './DashboardPage';
import LoginPage from './LoginPage';
import OrdersPage from './OrdersPage';
import OrderSummaryPage from './OrderSummaryPage';

export default class PageObjectManger {

    loginPage:LoginPage
    dashboardPage:DashboardPage
    cartPage:CartPage
    checkoutPage:CheckoutPage
    orderSummaryPage:OrderSummaryPage
    ordresPage:OrdersPage

    constructor(page:any) {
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
