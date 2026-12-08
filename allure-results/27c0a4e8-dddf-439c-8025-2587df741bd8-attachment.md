# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.test.ts >> Open sauce demo website
- Location: tests/Login.test.ts:3:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'login-button' })

```

# Test source

```ts
  1 | import {test, expect} from "@playwright/test"
  2 | 
  3 | test('Open sauce demo website', async ({page}) => {
  4 |  await page.goto("https://saucedemo.com");
  5 |    // await page.click("text=Login");
> 6 |    await page.getByRole('button',{name:'login-button'}).click();
    |                                                         ^ Error: locator.click: Target page, context or browser has been closed
  7 | });
```