// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { POST as postQuizGrade } from "@/app/api/v1/quizzes/grade/route";

const ctx = { params: Promise.resolve({}) };

describe("POST /api/v1/quizzes/grade", () => {
  it("grades quiz answers server-side and returns per-question explanations", async () => {
    const req = new NextRequest("http://localhost/api/v1/quizzes/grade", {
      method: "POST",
      body: JSON.stringify({
        courseSlug: "responsive-web-design",
        blockSlug: "02-html-basics-quiz",
        quizSlug: "quiz",
        answers: { q1: 1, q2: 2, q3: 2, q4: 0, q5: 2 },
      }),
    });

    const res = await postQuizGrade(req, ctx);
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body.data.score).toBe(100);
    expect(body.data.passed).toBe(true);
    expect(body.data.results).toHaveLength(5);
  });

  it("returns 404 for unknown quiz", async () => {
    const req = new NextRequest("http://localhost/api/v1/quizzes/grade", {
      method: "POST",
      body: JSON.stringify({
        courseSlug: "missing",
        blockSlug: "missing",
        quizSlug: "quiz",
        answers: { q1: 0 },
      }),
    });
    const res = await postQuizGrade(req, ctx);
    expect(res.status).toBe(404);
  });
});
