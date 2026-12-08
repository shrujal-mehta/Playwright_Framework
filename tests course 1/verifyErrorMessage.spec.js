const {test,expect} = require('@playwright/test');

test("Verify Error Message",async function({page}) {
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   await page.getByPlaceholder("Username").type("Admin1");
   await page.getByPlaceholder("Password").type("admin123");
   await page.locator("//button[normalize-space()='Login']").click();
   const errorMessage = await page.locator("//p[contains(@class, 'alert-content-text')]").textContent();
   console.log("Error Message: ", errorMessage); 
   // expect(errorMessage).toBe("Invalid credentials");
   expect(errorMessage.includes("Invalid")).toBeTruthy();
   expect(errorMessage==="Invalid credentials").toBeTruthy();
}) 