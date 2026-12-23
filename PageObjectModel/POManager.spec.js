const {DashboardPage} = require('./DashboardPage.spec');
const {LoginPage} = require('./LoginPage.spec');
const {CartPage}=require('./CartPage.spec');
const {OrdersHistoryPage} = require('./OrdersHistoryPage.spec');
const {OrdersReviewPage} = require('./OrdersReviewPage.spec');
class POManager{
    constructor(page)
    {    this.page=page;
         this.loginPage = new LoginPage(this.page);
         this.dashboard = new DashboardPage(this.page);
         this.CartPage=new CartPage(this.page);
         this.ordersHistoryPage = new OrdersHistoryPage(this.page);
         this.ordersReviewPage = new OrdersReviewPage(this.page);
         
    }

    getLoginPage()
    {
        return this.loginPage;
    }
    getDashboard()
    {
        return this.dashboard;
    }
    getCartPage(){
        return this.CartPage;
    }

    getOrdersHistoryPage()
    {
        return this.ordersHistoryPage;
    }

    getOrdersReviewPage()
    {
        return this.ordersReviewPage;
    }

}
module.exports={POManager};