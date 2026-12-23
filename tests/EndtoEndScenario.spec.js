const {test,expect}=require('@playwright/test');

test("End to End Scenario",async({page})=>{
     
 

    const products=await page.locator(".card-body");
    const products1=await page.locator(".card-body b");
    const email="gopi.guntupalli18@gmail.com";
    const product_Name="ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client");
      await page.locator('#userEmail').fill("gopi.guntupalli18@gmail.com");
    await page.locator('#userPassword').fill("Gopi@659");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").last().waitFor();
   

    const count=await products.count();
    const products_Names=await  products1.allTextContents();
    console.log(products_Names); 

    for(let i=0;i<count;i++)
    {
        if(await products.locator('b').nth(i).textContent()===product_Name)
        {

            await products.nth(i).locator("text=add To Cart").click();
            break;
        }
    }
   //await page.locator("[routerlink*='cart']").click();
     await page.waitForLoadState('networkidle');
    
   await page.locator("[routerlink*='cart']").click();
   // await page.locator(".btn.btn-custom").nth(3).click();
   await page.locator("h3:has-text('ZARA COAT 3')").first().waitFor();
    const t=await page.locator("h3:has-text('ZARA COAT 3')").first().isVisible();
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