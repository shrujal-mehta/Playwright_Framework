const {test, expect} = require("@playwright/test");
const testData = JSON.parse(JSON.stringify(require("../testData.json")));

test("Login with dynamic data", async({page}) => {
   await page.goto("https://freelance-learn-automation.vercel.app/login");
   // const email = await page.locator("//input[@id='email1']");
   // const password = await page.locator("//input[@id='password1']");
   await page.locator("//input[@id='email1']").fill(testData.username);
   // await page.pause();
   await page.locator("//input[@id='password1']").fill(testData.password);
   // console.log("Email is: " + testData.username);
   // console.log("Password is: " + testData.password);
   await page.pause();
   
});