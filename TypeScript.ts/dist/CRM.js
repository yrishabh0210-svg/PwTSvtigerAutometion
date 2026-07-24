"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const playwright_1 = require("playwright");
async function vtiger() {
    let age = 100;
    // declaration & Initialization in same line
    //declaration = initialization
    let br = await playwright_1.chromium.launch({ headless: false });
    //chromium.launch()-Browser open krta hai.//headless:false-Brower visible mode
    let bc; //declaration
    bc = await br.newContext(); // initialzation
}
