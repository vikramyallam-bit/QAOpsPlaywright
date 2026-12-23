const{Given,When,Then}=require('@cucumber/cucumber');
const{POManager} = require('../../PageObjectModel/POManager.spec');
const {expect} = require('@playwright/test');
const playwright=require('@playwright/test');

Given('a login to Ecommerce applications with {string} and {string}', async function (email, password) {


    //const browser=await playwright.chromium.launch({
      //headless: false
    //});
    //const context=await browser.newContext();
    //this.page=await context.newPage();

      
    //this.poManager=new POManager(this.page);

    const products=this.page.locator(".card-body");
    //const products1=await this.page.locator(".card-body b");
   // const email=data.username;
    //const password=data.password;
    //const product_Name=data.productName;


    const loginpage=this.poManager.getLoginPage();
    loginpage.goTo();
    //loginpage.goTo(page);
    loginpage.validLogin(email,password);
    await this.page.waitForTimeout(1000);
});

When('Add {string} to Cart', async function (product_Name) {
    this.Dashboard =this.poManager.getDashboard();
    this.Dashboard.searchProductAddCart(product_Name);
    await this.page.waitForTimeout(3000);
    this.Dashboard.navigateToCart();
});

Then('verify {string} is displayed in the Cart',async  function (product_Name) {
        const cartPage = this.poManager.getCartPage();
        
        await cartPage.VerifyProductIsDisplayed(product_Name);
        await cartPage.Checkout();
});

When('Enter valid details and Place the Order',async  function () {
        const ordersReviewPage =this.poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect("ind","India");
        this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
        console.log(this.orderId);
});

Then('Verify order in present in OrderHistory',async  function () {
       await this.Dashboard.navigateToOrders();
       const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
       await ordersHistoryPage.searchOrderAndSelect(this.orderId);
       expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});
Given('a login to Ecommerce2 applications with {string} and {string}', async function (userName, password) {

     const userName1=await this.page.getByPlaceholder("email@example.com");
     const password1=await this.page.getByPlaceholder("enter your passsword");
   const signIn=await this.page.getByRole('button',{name:"Login"});
 await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 console.log(await this.page.title());
 await userName1.type(userName);
 await this.page.locator("[type='password']").type(password);
 await signIn.click();
});

Then('Verify Error message is displayed',async  function () {
    console.log(await this.page.locator("//div[@aria-label='Incorrect email or password.']").textContent());
   await expect(this.page.locator("//div[@aria-label='Incorrect email or password.']")).toContainText("Incorrect email or password");
 
});
