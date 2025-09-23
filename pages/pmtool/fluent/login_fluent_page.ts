import { Locator, Page, test } from "@playwright/test";
import { DashboardFluentPage } from "./dashboard_fluent_page.ts";

export class LoginFluentPage {
  readonly page: Page;
  readonly url = "https://tredgate.com/pmtool";
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.locator(".btn");
  }

  // ? Návratový typ Promise<this> není povinný, ale zajišťuje větší kontrolu nad hodnotou return
  async openPmtool(): Promise<this> {
    await this.page.goto(this.url);
    return this;
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
    return this;
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
    return this;
  }

  async clickLoginButton() {
    await this.loginButton.click();
    return new DashboardFluentPage(this.page);
  }

  async login(username: string, password: string) {
    await test.step("Přihlášení", async () => {
      this.fillUsername(username);
      this.fillPassword(password);
      this.clickLoginButton();
    });
    return new DashboardFluentPage(this.page);
  }
}
