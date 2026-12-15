const { test, expect } = require("@playwright/test");

test("Hamburger-Menü: Smartphone und Hero bleiben funktional", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  const button = page.locator(".mobile-nav-toggle");
  const nav = page.locator(".site-header > nav");
  await expect(page.locator("#hero-title")).toContainText("Prithish");
  await expect(button).toBeVisible();
  await expect(nav).toBeHidden();
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await expect(nav).toBeVisible();

  await nav.getByRole("link", { name: "Projekte" }).click();
  await expect(nav).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(button).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
});

test("Desktop behält die originale Navigation", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".mobile-nav-toggle")).toBeHidden();
  await expect(page.locator(".site-header > nav")).toBeVisible();
  await expect(page.locator("#hero-title")).toContainText("Chandramoorthy");
});
