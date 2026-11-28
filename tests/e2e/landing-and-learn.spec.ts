import { expect, test } from "@playwright/test";

test.describe("Landing & Curriculum Map", () => {
  test("homepage renders single navbar, tracks, and opens /learn with diagrams & filters", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Learn to code/i })).toBeVisible();
    await expect(page.getByRole("link", { name: "Learning Project" })).toHaveCount(1);

    await page.getByRole("link", { name: /Get started/i }).click();
    await expect(page).toHaveURL(/\/learn/);
    await expect(page.getByRole("link", { name: "Learning Project" })).toHaveCount(1);
    await expect(page.getByRole("heading", { name: "Curriculum Map" })).toBeVisible();

    await page.getByRole("button", { name: /Course Guide: Diagrams, Charts & Examples/i }).first().click();
    await expect(page.getByText(/HTML Document DOM Tree/i)).toBeVisible();

    await page.getByRole("button", { name: "practice", exact: true }).click();
    await expect(page.getByRole("link", { name: "Start Practice" }).first()).toBeVisible();
  });
});
