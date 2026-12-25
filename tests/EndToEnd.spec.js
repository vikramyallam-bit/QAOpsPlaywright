import {expect,test} from'@playwright/test';
test("End to End Test case from test By role and Get by Label ",async({page})=>{



    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("gopi.guntupalli18@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Gopi@659");
   await page.getByRole('button',{name:"Login"}).click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();
  //  await page.locator('.card-body b').filter({hasText:' Add To Cart'}).click();

        await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();





  //  await page.getByRole("button",{name:'Cart'}).click();

     await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();


    await page.locator('div li').first().waitFor();
    await page.getByText('ZARA COAT 3').isVisible();
     await page.getByText('ZARA COAT 3').isVisible();
    await page.getByRole("button",{name:'Checkout'}).click();
    await page.getByPlaceholder('Select Country').pressSequentially('ind');
   // await page.getByRole('button',{name:'India'}).nth(2).click();
      await page.getByRole("button",{name :"India"}).nth(1).click();
   //this is for testing purpose 

  // await page.getByRole('button',{name:"Place Order "}).click();
  //await 
    await page.getByText("PLACE ORDER").click();
    //hello testing purpose 
    await expect(page.getByText(' Thankyou for the order. ')).toBeVisible();


})