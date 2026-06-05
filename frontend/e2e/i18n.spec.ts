import { test, expect } from "@playwright/test";

test.describe("SPYPS i18n", () => {
  test("redirects root to a locale prefix", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/(en|de|es|fr|zh|ru|pt)$/);
  });

  test("renders English homepage", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("h1")).toContainText(
      "Local inspections by real people"
    );
  });

  test("renders German login page", async ({ page }) => {
    await page.goto("/de/login");
    await expect(page.locator("h1")).toContainText("Einloggen");
  });

  test("switches language from German to Chinese on login", async ({ page }) => {
    await page.goto("/de/login");
    await page.getByLabel("Sprache").selectOption("zh");
    await expect(page).toHaveURL("/zh/login");
    await expect(page.locator("h1")).toContainText("登录");
  });

  test("includes hreflang alternates on homepage", async ({ page }) => {
    await page.goto("/en");
    const alternates = page.locator('link[rel="alternate"][hreflang]');
    await expect(alternates).toHaveCount(8);
    await expect(
      page.locator('link[rel="alternate"][hreflang="zh-Hans"]')
    ).toHaveAttribute("href", "https://spyps.com/zh");
  });

  test("health endpoint exposes i18n config", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.checks.i18n.locales).toEqual([
      "en",
      "de",
      "es",
      "fr",
      "zh",
      "ru",
      "pt",
    ]);
  });
});

test.describe("layout for long and CJK locales", () => {
  test("Russian header buttons do not overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/ru");
    const nav = page.locator(".site-header__nav");
    const box = await nav.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(390);
    await expect(page.locator(".btn--primary").first()).toBeVisible();
  });

  test("Chinese homepage uses locale class and renders CJK text", async ({
    page,
  }) => {
    await page.goto("/zh");
    await expect(page.locator("html")).toHaveClass(/locale-zh/);
    await expect(page.locator("h1")).toContainText("真人本地查验");
  });
});
