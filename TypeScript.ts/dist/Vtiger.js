"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function Vtiger() {
    // Lanch Browser=====================
    let Browser = await playwright_1.chromium.launch({ headless: false });
    let Context = await Browser.newContext();
    let page = await Context.newPage();
    await page.goto("http://localhost:8888/");
}
Vtiger();
