import { test } from '@playwright/test';

test("URL handling and Hidden Elements", async ({ page }) => {

    await page.goto(
        "https://rahulshettyacademy.com/AutomationPractice/",
        { waitUntil: "domcontentloaded" }
    );

    /*await page.goto(
        "https://google.com",
        { waitUntil: "domcontentloaded" }
    );

    await page.goBack({
        waitUntil: "domcontentloaded"
    });

    await page.goForward({
        waitUntil: "domcontentloaded"
    });

    await page.pause();*/

    await page.locator("#displayed-text").isVisible();
    await page.locator("#hide-textbox").click();
    await page.locator("#displayed-text").isHidden();
     await page.pause();
    await page.on("dialog",dialog=>dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    await page.waitForTimeout(5000);
});