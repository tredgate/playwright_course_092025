//failing_tests.spec.ts

import { test, expect } from "@playwright/test";

test("Padající kontrola", async ({ page }) => {
  let username = "Petr";
  await page.goto("https://tredgate.com/pmtool");
  username = "Jana";
  await expect(page.locator("#not_existing")).toBeVisible();
});

// ! Ukázat jak vypadají chybějící awaity
test("Padající akce", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool");
  await page.locator("#not_existing").click();
});
