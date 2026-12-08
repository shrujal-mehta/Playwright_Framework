// export class LoginPage {
//    constructor(page){
//       this.page = page;
//    }
//    async login(username, password) {
//       await this.page.goto("https://saucedemo.com");
//       await this.page.fill('input[name=user-name]', username);
//       await this.page.fill("//*[@id='password']", password);
//       await this.page.click('input[value=Login]');
//    }
// }

import { expect } from "allure-playwright";

// module.exports = LoginPage;

export class LoginPage {
   constructor(page){
      this.page = page;
      this.usernameInput = page.locator("#user-name");
      this.passwordInput = page.locator("#password");
      this.loginButton = page.locator("#login-button");
      this.productTitle = page.locator(".title");
   }

   async gotoLoginPage() {
      await this.page.goto("https://saucedemo.com");
   }
   async login(username, password) {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
   }

   async verifyLoginSuccess() {
      await expect(this.productTitle).toHaveText("Products")
   }
}