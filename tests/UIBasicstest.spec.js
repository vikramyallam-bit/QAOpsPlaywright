const {test,expect}=require('@playwright/test');
test('First Playwright  test ',async ({browser})=>{


    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    await page.locator("#terms").check();
    await page.locator("#signInBtn").click();
    await page.waitForTimeout(3000);



});

test("Page Playwright Test",async({page})=>{

    await page.goto("https://www.google.com/");
    console.log(await page.title());
   await expect(page).toHaveTitle('Google');

});
test.only("Wait for Network Idle",async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await page.locator("#userEmail").fill("gopi.guntupalli18@gmail.com");
    await page.locator("#userPassword").fill("Gopi@659");
    await page.locator('#login').click();
    await page.locator("div.card-body h5").last().waitFor();
    console.log(await page.locator("div.card-body h5").allTextContents());

});