const {test, expect} = require('@playwright/test');

test("Select values from Dropdown", async function({page}) {
   // label
   // value
   // index
   await page.goto("https://freelance-learn-automation.vercel.app/signup");
   await page.locator('#state').selectOption({label: 'Goa'});
   // await page.waitForTimeout(1000);
   await page.locator('#state').selectOption({value: 'Himachal Pradesh'});
   // await page.waitForTimeout(1000);
   await page.locator('#state').selectOption({index:3});
   // await page.waitForTimeout(3000);
   /* const value = await page.locator('#state').textContent();
   console.log("All State values are: " + value);
   await expect(value.includes("Kerala")).toBeTruthy();
   await expect(value.includes("Shruti")).toBeTruthy(); */
  
   let state = await page.$('#state');
   let allElements = await state.$$('option');
   let ddStatus = false;   
   for(let i=0; i<allElements.length; i++){
      let elementValue = await allElements[i].textContent();
      if (elementValue.includes("Rajasthan")) {
         ddStatus = true;
         // console.log(i + " dd status: "+ ddStatus);
         break;
      }
      if (i !== 0) {
         console.log(i + " Value from dropdown using for loop: "+ elementValue);
      }   
   }
   console.log(" dd status: "+ ddStatus);
   await expect(ddStatus).toBeTruthy();

   await page.locator('#hobbies').selectOption(['Playing', 'Swimming']);
   await page.waitForTimeout(3000);
})