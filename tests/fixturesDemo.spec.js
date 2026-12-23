const {expect}=require('@playwright/test');
const {customtest}=require('../utils/fixtures.js');

customtext('Fixtures Demo', async({authecatedPage,createOrder})=>{

     await authecatedPage.goto("https://rahulshettyacademy.com/client");
     await authecatedPage.locator("button[routerlink*='myorder']").click();
     await authecatedPage.locator("tbody").waitfor();
     await expect(authecatedPage.getByText(createOrder.OrderId)).toBeVisible();
     


})