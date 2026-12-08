const {test,expect} = require('@playwright/test');

test("Verify Auto Suggestions", async function({page}) {
   // await page.goto("https://www.google.com/");
   // await page.locator("textarea[name='q']").type("Playwright");
   // await page.waitForSelector("//li[@role='presentation']");
   // // await page.waitForSelector("li[role='presentation']");
   // await page.keyboard.press("ArrowDown");
   // await page.keyboard.press("ArrowDown");
   // await page.keyboard.press("Enter");
   // await page.waitForTimeout(2000);
   // await expect(page).toHaveURL(/.*playwright.*/);

   await page.goto("https://www.google.com/");
   await page.locator("textarea[name='q']").fill("Playwright");
   const suggestions = page.locator("li[role='presentation']");
   const totalSuggestions = await suggestions.count();
   await page.waitForTimeout(2000);
   const isSuggestionAvailable = totalSuggestions > 0;
   console.log("isSuggestionAvailable:", isSuggestionAvailable);
   // await suggestions.first().click();
   if (isSuggestionAvailable) {
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await page.waitForTimeout(2000);
   }
   
   // await expect(page).toHaveURL(/.*playwright.*/i);
   
})

test.only("Verify Auto Suggestions using loop", async function({page}) {
   await page.goto("https://www.google.com/");
   await page.locator("textarea[name='q']").fill("playwright");
   // await page.waitForSelector("//li[@role='presentation']");
   const suggestions = page.locator("li[role='presentation']");
   const totalSuggestions = await suggestions.count();
   const elements = totalSuggestions > 0 ? await page.$$("li[role='presentation']") : [];
   if (elements.length === 0) {
      console.log("No suggestions found");
   }
   
   for (const element of elements) {
      const text = await element.textContent();
      // console.log("Suggestion:", text);
      if (text.toLowerCase().includes("mcp")) {
         await element.click();
         await page.waitForTimeout(2000);
         break;
      }
   }
})
