import { expect, test } from "@playwright/test";

test.describe("Quiz & Practice Flows", () => {
  test("completes focus-mode quiz and views explanations", async ({ page }) => {
    await page.goto("/learn/responsive-web-design/02-html-basics-quiz/quiz");
    await expect(page.getByRole("heading", { name: "HTML Basics Quiz" })).toBeVisible();

    const answers = ["`<h1>`", "`<p>`", "`alt`", '`<a href="https://example.com">Example</a>`', "`<main>`"];
    for (let i = 0; i < answers.length; i += 1) {
      await page.getByText(answers[i], { exact: true }).click();
      if (i < answers.length - 1) {
        await page.getByRole("button", { name: /Next/i }).click();
      }
    }

    await page.getByRole("button", { name: /Submit Quiz/i }).click();
    await expect(page.getByRole("heading", { name: "Quiz Passed!" })).toBeVisible();
    await expect(page.getByText(/100%/i)).toBeVisible();
  });

  test("checks predict drill on server in practice runner", async ({ page }) => {
    await page.goto("/learn/responsive-web-design/04-html-css-practice/practice");
    await page.getByRole("button", { name: "Drill 3" }).click();
    await page.getByPlaceholder(/Type exact console output/i).fill("green");
    await page.getByRole("button", { name: "Check Output" }).click();
    await expect(page.getByText(/specificity/i)).toBeVisible();
  });
});
