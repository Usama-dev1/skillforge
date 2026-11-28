import { expect, test } from "@playwright/test";

test.describe("Tracker Calendar & Admin Guard", () => {
  test("renders heatmap and interactive monthly calendar on /tracker", async ({ page }) => {
    await page.goto("/tracker");
    await expect(page.getByRole("heading", { name: /Learning Tracker & Calendar/i })).toBeVisible();
    await expect(page.getByText(/16-Week Study Heatmap/i)).toBeVisible();
    await expect(page.getByText(/Last 7 Days/i)).toBeVisible();
    await page.getByRole("button", { name: "Previous month" }).click();
    await page.getByRole("button", { name: "Next month" }).click();
  });

  test("blocks unauthenticated users on /admin and shows admin login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page.getByRole("heading", { name: "Admin Access Required" })).toBeVisible();
    await page.getByRole("link", { name: "Admin Sign In" }).click();
    await expect(page.getByRole("heading", { name: "Admin Studio Sign In" })).toBeVisible();
  });
});
