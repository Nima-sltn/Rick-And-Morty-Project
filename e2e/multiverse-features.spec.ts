import { test, expect } from "@playwright/test";

test.describe("Multiverse & Innovation Features", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  test("should open and close command palette with shortcut", async ({ page }) => {
    // Press Control+K or Meta+K
    await page.keyboard.press("Control+k");
    const commandPalette = page.locator('[role="dialog"][aria-label="Command palette"]');
    await expect(commandPalette).toBeVisible();

    // Press Escape to dismiss
    await page.keyboard.press("Escape");
    await expect(commandPalette).not.toBeVisible();
  });

  test("should toggle sound effects in navbar", async ({ page }) => {
    const soundButton = page.locator('button[aria-label*="Sound FX"]');
    await expect(soundButton).toBeVisible();

    // Toggle mute
    await soundButton.click();
    await expect(page.locator('button[aria-label="Sound FX Muted"]')).toBeVisible();

    // Toggle unmute
    await soundButton.click();
    await expect(page.locator('button[aria-label="Sound FX Enabled"]')).toBeVisible();
  });

  test("should filter characters using the filter bar", async ({ page }) => {
    const aliveButton = page.locator('button[role="button"][aria-label*="Alive"], button:has-text("Alive")').first();
    await aliveButton.click();

    // Check that status filter is active
    await expect(aliveButton).toHaveAttribute("aria-pressed", "true");
  });

  test("should open multiverse comparison modal", async ({ page }) => {
    const compareButton = page.locator('button[aria-label="Compare Characters"]').first();
    await compareButton.click();

    const compareModal = page.locator('text=Multiverse Character Comparison');
    await expect(compareModal).toBeVisible();
  });
});
