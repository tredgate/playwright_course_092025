import { test, expect } from "@playwright/test";

test(
  "Cvičení: Kontrola Okna přidávání nového projektu",
  { tag: "@githubactions" },
  async ({ page }) => {
    await page.goto("https://tredgate.com/pmtool/");
    await page.locator("#username").fill("playwright_jaro24");
    await page.locator("#password").fill("Playwright!2024");
    await page.locator(".btn").click();
    await page.locator("#Projects").click();
    await expect(
      page.locator(".table-scrollable table"),
      "Tabulka Projects je viditelná"
    ).toBeVisible();
    await page.locator('[test_id="Add Project"]').click();
    await expect(
      page.locator('div[data-testid="Name"] input'),
      "Pole name je viditelné"
    ).toBeVisible();
    await expect(
      page.locator("button[type='submit']"),
      "Tlačítko uložit má text"
    ).toHaveText("Save");
  }
);
