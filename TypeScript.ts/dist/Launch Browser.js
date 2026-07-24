"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function TV() {
    let Browser = await playwright_1.chromium.launch({ headless: false });
    let Context = await Browser.newContext();
    let page = await Context.newPage();
    await page.goto("https://www.amazon");
    //fill
    await page.locator("//input[@id='twotabsearchtextbox']").fill("TV");
    //click
    await page.locator("//input[@id='nav-search-submit-button']").click();
    //click
    await page.locator("//span[text()='Up to ₹21,000']").click();
}
TV();
