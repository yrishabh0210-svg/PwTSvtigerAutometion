"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function iframe() {
    let br = await playwright_1.chromium.launch({ headless: false });
    let bc = await br.newContext();
    let pg = await bc.newPage();
    await pg.goto("https://www.w3schools.com/");
    //FrameLocator
    let frameLoc = await pg.frameLocator("//iframe[@id='howto_iframe']");
    let nextButton = await frameLoc.locator("//a[@class='next']");
    await frameLoc.locator("//a[@class='prev']").click();
    await nextButton.click();
    await pg.locator("//a[text()='HTML']").click();
}
iframe();
