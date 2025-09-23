// page_objects_tests.spec.ts
import { test } from "@playwright/test";
import { LoginPage } from "../pages/pmtool/login_page.ts";
import { DashboardPage } from "../pages/pmtool/dashboard_page.ts";

test("Page Object Test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.openPmtool();
  await loginPage.fillUsername("playwright_jaro24");
  await loginPage.fillPassword("Playwright!2024");
  await loginPage.clickLoginButton();
  await dashboardPage.logout();
});

test("Page Object Test - Sdružená metoda", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openPmtool();
  await loginPage.login("playwright_jaro24", "Playwright!2024");
});
