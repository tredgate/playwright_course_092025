// test_steps.spec.ts
import { expect, test } from "@playwright/test";

test("test.step - kroky v testech", async ({ page }) => {
  await test.step("Otevření Pmtool", async () => {
    await page.goto("https://tredgate.com/pmtool/");
  });

  await test.step("Přihlášení", async () => {
    await page.locator("#username").fill("playwright_jaro24");
    await page.locator("#password").fill("Playwright!2024");
    await page.locator(".btn").click();
  });

  await test.step("Kontrola Dashboard", async () => {
    await expect(
      page.locator("#welcome-page-header"),
      "Dashboard vítací zpráva je viditelná"
    ).toBeVisible();
  });
});
