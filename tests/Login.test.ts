import {test, expect} from "@playwright/test"

test('Open sauce demo website', async ({page}) => {
 await page.goto("https://saucedemo.com");
   // await page.click("text=Login");
   // await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
   // await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
   // await page.getByRole('button',{name:'login'}).click();
   // await page.fill('#user-name','standard_user');
   // await page.fill('#password','secret_sauce');
   // await page.click('.submit-button');
   await page.fill('input[name=user-name]','standard_user');
   await page.fill("//*[@id='password']",'secret_sauce');
   await page.click('input[value=Login]');
});