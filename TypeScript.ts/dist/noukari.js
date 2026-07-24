"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function Noukari() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.naukri.com");
    await page.close();
}
Noukari();
