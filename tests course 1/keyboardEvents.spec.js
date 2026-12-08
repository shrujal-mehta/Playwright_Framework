const{test,expect}=require('@playwright/test');

test("Verify Keyboard Events",async({page})=>{
   await page.goto("https://www.google.com/");
   // await page.locator("textarea[name='q']").type("Shrujal Mehta");
   await page.locator("textarea[name='q']").focus();
   await page.keyboard.type("Playwright vs Selenium!");
   await page.keyboard.press("ArrowLeft");
   await page.keyboard.down("Shift");
   for(let i=0;i<12;i++){
       await page.keyboard.press("ArrowLeft");
   }
   await page.keyboard.up("Shift");
   await page.keyboard.press("Backspace");
   
   /* await page.keyboard.press("Meta+A");
   await page.keyboard.press("Meta+C");
   await page.keyboard.press("Backspace");
   await page.keyboard.press("Meta+V");
   await page.keyboard.press("Enter");*/
})