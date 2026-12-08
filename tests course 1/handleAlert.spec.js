const {test, expect} = require('@playwright/test');
const { TIMEOUT } = require('node:dns');

test("Handle Alert", async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   page.on("dialog", async (d) => {
      console.log(d.message());
      // expect(d.type()).toContain("alert");
      expect(d.type()).toBe("alert");
      expect(d.message()).toBe("I am a JS Alert");
      await d.accept();
   })
   await page.locator("//button[text()='Click for JS Alert']").click();

})

test("Handle Confirm Box", async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   page.on("dialog", async (dialogWindow) => {
      console.log(dialogWindow.message());
      // expect(d.type()).toContain("confirm");
      expect(dialogWindow.type()).toBe("confirm");
      expect(dialogWindow.message()).toBe("I am a JS Confirm");
      // expect(dialogWindow.message()).toBe("I am a JS Cfirm");
      await page.waitForTimeout(2000);
      await dialogWindow.dismiss();
   })
   await page.locator("//button[text()='Click for JS Confirm']").click();
})

test("Handle Prompt Box", async({page})=>{
   await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
   page.on("dialog", async (dialogWindow) => {
      console.log(dialogWindow.message());
      expect(dialogWindow.type()).toBe("prompt");
      expect(dialogWindow.message()).toBe("I am a JS prompt");
      await page.waitForTimeout(1000);
      await dialogWindow.accept("Playwright");
      // await dialogWindow.dismiss();
   })
   await page.locator("//button[text()='Click for JS Prompt']").click();
   await page.waitForTimeout(5000);
})

