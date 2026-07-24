"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function URL() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.meesho.com/search?q=tshirt&searchType=POPULAR_SEARCHES&searchIdentifier=text_search");
    let url = await page.url();
    let title = await page.title();
    console.log(url);
    console.log(title);
    let pageText = await page.locator("//body").textContent();
}
URL();
