const {test, expect} = require('@playwright/test');
const { count } = require('node:console');

test("Verify Wait For Load State", async function({page}) {
   await page.goto("https://freelance-learn-automation.vercel.app/login");
   await page.getByText("New user? Signup").click();
   
   // await page.waitForTimeout(6000);
   await page.waitForLoadState("networkidle");

   const count = await page.locator("//input[@type='checkbox']").count();
   console.log("Total checkboxes are: " + count);
   expect(count).toBe(8);
})