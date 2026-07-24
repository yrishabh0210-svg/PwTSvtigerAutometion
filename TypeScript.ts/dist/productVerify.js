"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function filipkart() {
    let browser = await playwright_1.chromium.launch({ headless: false });
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=mobile+5g&sid=tyy%2C4io&as=on&as-show=on&otracker=AS_QueryStore_OrganicAutoSuggest_1_2_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_2_na_na_na&as-pos=1&as-type=HISTORY&suggestionId=mobile+5g%7CMobiles&requestId=8ae7da41-91fe-417f-9f8a-378d1a35271b");
    let productName = await page.locator("//div[@class='RG5Slk']").all();
    let productPriceArray = await page.locator("//div[@class='hZ3P6w DeU9vF']").all();
    for (let i = 0; i < productName.length; i++) {
        let productNameLink = await productName[i];
        let productPrice = productPriceArray[i];
        let productPriceValue = await productPrice.innerText();
        console.log(productPriceValue);
        await productNameLink.click();
        await page.waitForTimeout(5000);
        let allPagesArray = await context.pages();
        let newPage = allPagesArray[1];
        await page.waitForTimeout(5000);
        let productPriceProductPage = await newPage.locator("//div[@class='v1zwn21j v1zwn20 _1psv1zeb9 _1psv1ze0']").innerText();
        if (productPriceValue === productPriceProductPage) {
            console.log("passed Price is Matching");
        }
        else {
            console.log("Failed.Price is not matching");
        }
        newPage.close();
    }
}
filipkart();
