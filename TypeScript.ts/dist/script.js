"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function Vtiger() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("http://localhost:8888/");
    let userName = await page.locator("//input[@name='user_name']");
    await userName.fill("admin");
    let password = await page.locator("//input[@name='user_password']");
    await password.fill("Abcd@123");
    let loginBottun = await page.locator("//input[@id='submitButton']");
    await loginBottun.click();
    await page.locator("//img[@src='themes/softed/images/info.PNG']").hover();
    await page.locator("//a[text()='Help']").click();
    await page.locator("//img[@src='themes/softed/images/info.PNG']").hover();
    let feedBack = await page.locator("//a[text()='Feedback']");
    await feedBack.click();
    await page.screenshot({ path: "test/help.png" });
    await page.waitForTimeout(60000);
    let pageArry = await context.pages();
    let feedbackPage = null;
    for (let i = 0; i < pageArry.length; i++) {
        let pegeObj = pageArry[i];
        let url = await pegeObj.url();
        if (url === "https://www.vtiger.com/products/crm/feedback.php?uid=cd5845ce390053a772d647b78dd09c73&version=5.4.0&email=abcd@gmail.com") {
            console.log("found");
            feedbackPage = pegeObj;
            break;
        }
    }
    if (feedbackPage) {
        await feedbackPage.locator("//textarea[@name='description']").fill("hello");
        await page.close();
    }
}
Vtiger();
