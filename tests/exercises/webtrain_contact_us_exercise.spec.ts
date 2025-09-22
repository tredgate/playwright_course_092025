import { test } from "@playwright/test";

test("Cvičení: vyplnění formuláře", async ({ page }) => {
  await page.goto("https://tredgate.com/webtrain/contact.html");
  await page.locator("#full-name").fill("Petr Fifka");
  await page.locator("#email").fill("petr@test.cz");
  await page.locator("#contact-date").fill("2025-10-20");
  await page.locator("#role").selectOption("instructor");
  await page.locator("#comments").fill("Nějaký komentář...");
  await page.locator("#newsletter").check();
  await page.locator('[data-testid="button-submit"]').click();
});
