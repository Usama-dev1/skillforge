import { expect, test } from "@playwright/test";

test.describe("Workshop & Lab Split-Pane IDE", () => {
  test("runs sandboxed preview, viewport switcher, progressive hints, and passes step tests", async ({ page }) => {
    await page.goto("/learn/css-layout-styling/01-flexbox-dashboard/step-01");
    await expect(page.getByRole("heading", { name: /Step 1 - Enable Flex Container/i })).toBeVisible();

    const iframe = page.locator('iframe[title="Challenge Preview"]');
    await expect(iframe).toHaveAttribute("sandbox", "allow-scripts");

    await page.getByRole("button", { name: "Mobile preview" }).click();
    await page.getByRole("button", { name: /Reveal First Hint/i }).click();
    await expect(page.getByText(/display: flex/i).first()).toBeVisible();

    await page.getByRole("button", { name: "styles.css" }).click();
    const editor = page.locator(".cm-content");
    await editor.click();
    await page.keyboard.press("Control+A");
    await page.keyboard.type(".nav-bar { display: flex; padding: 12px; }");

    await page.getByRole("button", { name: /Check Code/i }).click();
    await expect(page.getByRole("heading", { name: /All Tests Passed!/i })).toBeVisible();
  });

  test("renders 3-tab mobile IDE at 375px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/learn/responsive-web-design/01-cat-photo-app/step-01");
    await expect(page.getByRole("button", { name: "code", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "code", exact: true }).click();
    await expect(page.locator(".cm-editor")).toBeVisible();
  });
});
