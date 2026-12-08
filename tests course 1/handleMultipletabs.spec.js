const {test, expect}= require('@playwright/test');
const { promises } = require('node:dns');

test("Working with multiple tabs", async({browser}) => {
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://freelance-learn-automation.vercel.app/login");
   const [newPage] = await Promise.all([
      context.waitForEvent("page") ,
      page.locator("//a[contains(@href,'facebook.com')]").first().click()
   ]);
   // await newPage.waitForTimeout(3000);
   await newPage.locator("(//input[@name='email'])[2]").fill("shrujal40@gmail.com");
   // await newPage.waitForTimeout(3000);
   await newPage.close();
   await page.locator("#email1").fill("abc@mail.com");
   // await page.waitForTimeout(3000);
})