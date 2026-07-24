"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testValidLogin = testValidLogin;
exports.testInValidLogin = testInValidLogin;
const playwright_1 = require("playwright");
//testValidLogin();
async function testValidLogin() {
    const browser = await playwright_1.chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("http://localhost:8888/index.php?action=index&module=Home");
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin");
    await page.locator("//input[@id='submitButton']").click();
    ///  verify Home Link is displaying
    let homeLinkStatus = await page.locator("//a[contains(text(),'Home')]").isVisible();
    if (homeLinkStatus === true) {
        console.log("Validation Passed. Home Link is displaying");
    }
    else {
        console.log("Validation Failed. Home Link is not displaying");
        await page.screenshot({ path: "validLoginError.png" });
    }
    await page.close();
}
//testInValidLogin();
async function testInValidLogin() {
    //console.log("testInValidLogin")
    const browser = await playwright_1.chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("http://localhost:8888/index.php?action=index&module=Home");
    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("123456");
    await page.locator("//input[@id='submitButton']").click();
    await page.close();
}
