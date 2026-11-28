// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST as postPracticeCheck } from "@/app/api/v1/practice/check/route";

const ctx = { params: Promise.resolve({}) };

describe("POST /api/v1/practice/check", () => {
  it("grades predict drills server-side and returns explanation", async () => {
    const req = new NextRequest("http://localhost/api/v1/practice/check", {
      method: "POST",
      body: JSON.stringify({
        courseSlug: "responsive-web-design",
        blockSlug: "04-html-css-practice",
        practiceSlug: "practice",
        drillId: "d3",
        answer: "green",
      }),
    });

    const res = await postPracticeCheck(req, ctx);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.data.isCorrect).toBe(true);
    expect(body.data.explanation).toContain("specificity");
  });

  it("marks wrong prediction false without crashing", async () => {
    const req = new NextRequest("http://localhost/api/v1/practice/check", {
      method: "POST",
      body: JSON.stringify({
        courseSlug: "responsive-web-design",
        blockSlug: "04-html-css-practice",
        practiceSlug: "practice",
        drillId: "d3",
        answer: "blue",
      }),
    });

    const res = await postPracticeCheck(req, ctx);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.data.isCorrect).toBe(false);
    expect(body.data.expectedOutput).toBe("green");
  });
});
