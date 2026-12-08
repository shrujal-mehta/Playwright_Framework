const {test,expect} = require('@playwright/test');
const testData = JSON.parse(JSON.stringify(require("../testLogin.json")));
// test.use({viewport:{width:748, height:602}});
test.describe("Login tests using datadriven approach", () => {
   for (const [index, data] of testData.entries()) {
      test.describe(`Login with User: ${data.id}`, ()=>{
         test(`Valid Login for multiple users - ${data.id}`, async({page})=>{
            await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
            await page.getByPlaceholder("Username").type(data.username,{delay:200});
            await page.locator("input[placeholder='Password']").type(data.password,{delay:100});
      
            await page.locator("//button[@type='submit']").click(); //X path

            // await page.pause();
            // await expect(page).toHaveURL(/dashboard/);
            // await page.getByAltText("profile picture").first().click();
            // await page.getByText("Logout").click();
            // await page.waitForTimeout(3000);
            // await expect(page).toHaveURL(/login/);
         });
      })
   }
})

