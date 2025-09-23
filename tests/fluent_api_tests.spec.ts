// fluent_api_tests.spec.ts;

import { test } from "@playwright/test";
import { LoginFluentPage } from "../pages/pmtool/fluent/login_fluent_page.ts";

test("Fluent API testování pomocí chainingu (řetězení)", async ({ page }) => {
  const pmtool = new LoginFluentPage(page);
  await pmtool
    .openPmtool()
    .then((login) => login.fillUsername("playwright_jaro24"))
    .then((login) => login.fillPassword("Playwright!2024"))
    .then((login) => login.clickLoginButton())
    .then((dashboard) => dashboard.logout());
});
