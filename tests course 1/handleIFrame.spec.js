const {test, expect} = require('@playwright/test');

test("Handle IFrame", async function({page}) {
   await page.goto("https://docs.oracle.com/javase/8/docs/api/");
   const frame = await page.frameLocator("//frame[@title='All Packages']");
   await frame.locator("//a[normalize-space()='java.applet']").click();
   await page.pause();
})