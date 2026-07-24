"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function flipkart() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=laptop+black+glass&as=on&as-show=on&otracker=AS_Query_OnlineSuffix_3_18_na_na_na&otracker1=AS_Query_OnlineSuffix_3_18_na_na_na&as-pos=3&as-type=HISTORY&suggestionId=laptop+black+glass&requestId=74bef9d4-70d4-4386-a9bc-997ae30dbd43");
    let leptopName = await page.locator("//div[@class='RG5Slk']").all();
    let leptopPrice = await page.locator("//div[@class='hZ3P6w DeU9vF']").all();
    for (let i = 0; i < leptopName.length; i++) {
        let leptopNamelink = await leptopName[i];
        let leptopPriceValue = await leptopPrice[i];
        let leptopNameArray = await leptopNamelink.innerText();
        console.log(leptopNameArray);
        let leptopNameValue = await leptopPriceValue.innerText();
        console.log(leptopNameValue);
        await leptopNamelink.click();
        if (leptopNameArray === leptopNameValue) {
            console.log("Passed the Price is matching");
        }
        else {
            console.log("Faild Product name is not matching");
        }
        //await page.close();
    }
}
flipkart();
