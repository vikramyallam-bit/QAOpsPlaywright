const {test,expect} = require('@playwright/test');
const{POManager} = require('../PageObjectModel/POManager.spec');
const {customtest}=require('../utils/test-base');
//Json-String-jsObject
const dataset=JSON.parse(JSON.stringify(require("../utils/placeordersTestData.json")));


customtest(`End to End Scenario `,async({page,testDataForOrder})=>{
     
 
    const poManager=new POManager(page);

    const products=await page.locator(".card-body");
    const products1=await page.locator(".card-body b");
    const email=testDataForOrder.username;
    const password=testDataForOrder.password;
      const product_Name=testDataForOrder.productName;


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




    //const CartPage=poManager.getCartPage();
    //CartPage.VerifyProductIsDisplayed(product_Name);
    //CartPage.Checkout();
   
    await page.locator(`h3:has-text("${product_Name}")`).first().waitFor();
    const t=await page.locator(`h3:has-text("${product_Name}")`).first().isVisible();
    expect(t).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 150 });
    
      const dropdown=await page.locator(".ta-results");
      await dropdown.waitFor();
      const b_count=await dropdown.locator("button").count();
      for(let i=0;i<b_count;++i)
      {
        const text=await dropdown.locator("button").nth(i).textContent();
        if(text===" India")
        {
            
          await dropdown.locator("button").nth(i).click();
          break;
        }
      }

      expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
     // expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
     await page.locator("text=Place Order ").click();
       await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
       const orderNo=(await page.locator("table .ng-star-inserted label").textContent()).replace(/\|/g, '').trim();
       console.log(orderNo);
      await page.waitForTimeout(3000);
      await page.locator("[routerlink*='myorders']").first().click();

      await page.locator("tbody tr th").first().waitFor();

      const orders_count=await page.locator("tbody tr th").count();
      const orders_list=await page.locator("tbody tr th");
      const view=await page.locator("tbody tr");
      for(let i=0;i<orders_count;i++)
      {
             console.log(await orders_list.nth(i).textContent());
             if(await orders_list.nth(i).textContent()=== orderNo)
             {
                await view.nth(i).locator("button").first().click();
                break;
             }
      }
     // expect(await page.locator(".email.col-text")).toHaveText(orderNo);
      
      const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderNo.includes(orderIdDetails)).toBeTruthy();
    
})
