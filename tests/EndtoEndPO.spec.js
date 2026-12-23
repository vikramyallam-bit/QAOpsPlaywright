const {test,expect,playwright} = require('@playwright/test');
const{POManager} = require('../PageObjectModel/POManager.spec');
//Json-String-jsObject
const dataset=JSON.parse(JSON.stringify(require("../utils/placeordersTestData.json")));

for(const data of dataset)
{
test(`End to End Scenario  ${data.productName}`,async({page})=>{
     
 
    const poManager=new POManager(page);

    const products=await page.locator(".card-body");
    const products1=await page.locator(".card-body b");
    const email=data.username;
    const password=data.password;
    const product_Name=data.productName;


    const loginpage=poManager.getLoginPage();
    loginpage.goTo(page);
    //loginpage.goTo(page);
    loginpage.validLogin(email,password);
    await page.waitForTimeout(1000);

    await page.locator(".card-body b").last().waitFor();


   
    await page.waitForTimeout(3000);

    const Dashboard =poManager.getDashboard();
    Dashboard.searchProductAddCart(product_Name);
    await page.waitForTimeout(3000);
    Dashboard.navigateToCart();

    const cartPage = poManager.getCartPage();
        
        await cartPage.VerifyProductIsDisplayed(product_Name);
        await cartPage.Checkout();
    
        const ordersReviewPage = poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect("ind","India");
        const orderId = await ordersReviewPage.SubmitAndGetOrderId();
       console.log(orderId);
       await Dashboard.navigateToOrders();
       const ordersHistoryPage = poManager.getOrdersHistoryPage();
       await ordersHistoryPage.searchOrderAndSelect(orderId);
       expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
    
    
})
}