import { expect, Locator, Page, test } from "@playwright/test";
import { LoginFluentPage } from "./login_fluent_page.ts";

export class DashboardFluentPage {
  readonly page: Page;
  readonly profileButton: Locator;
  readonly logoutButton: Locator;
  readonly notificationIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileButton = page.locator("#user_dropdown");
    this.logoutButton = page.locator("#logout");
    this.notificationIcon = page.locator("#user_notifications_report");
  }

  async logout() {
    await test.step("Odhlášení", async () => {
      await expect(this.notificationIcon).toBeVisible();
      await this.profileButton.click();
      await this.logoutButton.click();
    });
    return new LoginFluentPage(this.page);
  }
}
