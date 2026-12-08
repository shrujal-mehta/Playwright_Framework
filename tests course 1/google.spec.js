const {test,expect} = require('@playwright/test')

test("Verify Application Title",async({page})=>{
   await page.goto("https://www.google.com/");  
   const url = await page.url();
   console.log("Title URL:", url);
   const title = await page.title();
   console.log("Title:", title);
   await expect(page).toHaveTitle("Google");
   // await expect(title).toBe("Google");
})

