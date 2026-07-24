"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function demo() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://demo.automationtesting.in/Windows.html");
    let url = await page.url();
    console.log(url);
    let title = await page.title();
    console.log(title);
    let pageText = await page.locator("//body").innerText();
}
demo();
