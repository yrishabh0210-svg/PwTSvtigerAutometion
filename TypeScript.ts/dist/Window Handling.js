"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function windowHandling() {
    const browser = await playwright_1.chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    // Open website
    await page.goto("https://demo.automationtesting.in/Windows.html");
    await page.waitForTimeout(20000);
    // Click on "Open New Tabbed Windows"
    await page.locator("//button[text()='    click   ']").click();
    //title
    await page.locator("");
    await browser.close();
}
windowHandling();
