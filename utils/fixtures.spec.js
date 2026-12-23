const base=require('@playwright/test');
const {APiUtils}=require('./APiUtils.spec.js');
const {request}=require('@playwright/test');

const loginPayLoad={ userEmail:'gopi.guntupalli18@gmail.com',userPassword:'Hello1230'};

exports.customtest=base.test.extend({

    authecatedPage: async({page},use)=>{

         await page.goto("https://rahulshettyacademy.com/client");
         await page.locator("#userEmail").fill("gopi.guntupalli18@gmail.com");
         await page.locator("#userPassword").fill("Gopi@659");
         await page.locator("[value='Login']").click();
         await page.waitForLoadState("networkidle");


         await use(page);
    },

    createOrder:async({},use)=>{


        const apiContext=await request.newContext();
        const apiUtils=new APiUtils(apiContext,loginPayLoad);
        response=await apiUtils.createOrder(orderPayload);
        use(response);
    }



})