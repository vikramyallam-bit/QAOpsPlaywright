const {test, expect} = require('@playwright/test');

test('Client App login', async ({page})=>
{

        const email = "gopi,guntupalli18@gmail.com";
        const productName = 'Zara Coat 4';
        const products = page.locator(".card-body");
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill(email);
        await page.locator("#userPassword").type("Gopi@659");
          await page.locator("[value='Login']").click();
            await page.waitForLoadState('networkidle');

        const titles= await page.locator(".card-body b").allTextContents();

        console.log(titles);

        const count = await products.count();

        for(let i=0; i < count; ++i)
        {

        
        
        }



})
