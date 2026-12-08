# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTest.spec.js >> Login to Sauce Demo website
- Location: tests/LoginTest.spec.js:4:5

# Error details

```
TypeError: LoginPage is not a constructor
```

# Test source

```ts
  1 | import {test, expect} from "@playwright/test";
  2 | const {LoginPage} = require('../pages/LoginPage.js')
  3 | 
  4 | test('Login to Sauce Demo website', async ({page}) => {
> 5 |   const loginPage = new LoginPage(page);
    |                     ^ TypeError: LoginPage is not a constructor
  6 |   await loginPage.login("standard_user", "secret_sauce");
  7 | });
```