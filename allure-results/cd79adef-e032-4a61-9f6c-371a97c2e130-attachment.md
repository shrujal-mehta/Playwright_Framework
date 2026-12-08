# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.test.ts >> Open sauce demo website
- Location: tests/Login.test.ts:3:5

# Error details

```
Error: page.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[value=login]')

```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | 
  3  | test('Open sauce demo website', async ({page}) => {
  4  |  await page.goto("https://saucedemo.com");
  5  |    // await page.click("text=Login");
  6  |    // await page.getByRole('textbox',{name:'Username'}).fill('standard_user');
  7  |    // await page.getByRole('textbox',{name:'Password'}).fill('secret_sauce');
  8  |    // await page.getByRole('button',{name:'login'}).click();
  9  |    // await page.fill('#user-name','standard_user');
  10 |    // await page.fill('#password','secret_sauce');
  11 |    // await page.click('.submit-button');
  12 |    await page.fill('input[name=user-name]','standard_user');
  13 |    await page.fill('input[id=password]','secret_sauce');
> 14 |    await page.click('input[value=login]');
     |               ^ Error: page.click: Target page, context or browser has been closed
  15 | });
```