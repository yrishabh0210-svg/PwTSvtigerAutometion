"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function testFooter() {
    // Launch browser
    const browser = await playwright_1.chromium.launch({ headless: false });
    // Create context & page
    const context = await browser.newContext();
    const page = await context.newPage();
    // Open URL
    await page.goto("https://www.amazon.in");
    // Search for product
    await page.locator("//input[@id='twotabsearchtextbox']").fill("TV");
    await page.locator("//input[@id='nav-search-submit-button']").click();
    // Wait for results to load
    await page.waitForLoadState("domcontentloaded");
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    // Wait a bit (important)
    await page.waitForTimeout(3000);
    // Verify footer visibility
    const footer = await page.locator("text=Get to Know Us").isVisible();
    console.log("Footer Visible: ", footer);
    // Close browser
    await browser.close();
}
testFooter();
