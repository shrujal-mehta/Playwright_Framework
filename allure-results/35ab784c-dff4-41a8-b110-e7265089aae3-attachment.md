# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTest.spec.js >> Login to Sauce Demo website
- Location: tests/LoginTest.spec.js:4:5

# Error details

```
ReferenceError: page is not defined
```

# Test source

```ts
  1  | export class LoginPage {
  2  |    constructor(page){
  3  |       this.page = page;
  4  |    }
  5  |    async login(username, password) {
> 6  |       await page.goto("https://saucedemo.com");
     |       ^ ReferenceError: page is not defined
  7  |       await page.fill('input[name=user-name]', username);
  8  |       await page.fill("//*[@id='password']", password);
  9  |       await page.click('input[value=Login]');
  10 |    }
  11 | }
  12 | 
  13 | // module.exports = LoginPage;
```