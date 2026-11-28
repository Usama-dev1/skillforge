// @vitest-environment node
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as listCurriculum } from "@/app/api/v1/curriculum/route";
import { GET as getItem } from "@/app/api/v1/curriculum/[course]/[block]/[slug]/route";

const ctx = { params: Promise.resolve({}) };

describe("Curriculum API routes", () => {
  it("returns all 4 courses including practice blocks", async () => {
    const response = await listCurriculum(new NextRequest("http://localhost/api/v1/curriculum"), ctx);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.data.courses.length).toBeGreaterThanOrEqual(4);
    expect(body.data.courses[0].diagrams.length).toBeGreaterThan(0);
  });

  it("returns search results when query param is provided", async () => {
    const response = await listCurriculum(new NextRequest("http://localhost/api/v1/curriculum?q=cat"), ctx);
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(Array.isArray(body.data.results)).toBe(true);
  });

  it("never leaks correctIndex, explanation, or expectedOutput in item responses", async () => {
    const quizRes = await getItem(new NextRequest("http://localhost/api/v1/curriculum/x"), {
      params: Promise.resolve({ course: "responsive-web-design", block: "02-html-basics-quiz", slug: "quiz" }),
    });
    const quizBody = await quizRes.json();
    expect(quizRes.status).toBe(200);
    expect("correctIndex" in quizBody.data.questions[0]).toBe(false);
    expect("explanation" in quizBody.data.questions[0]).toBe(false);

    const practiceRes = await getItem(new NextRequest("http://localhost/api/v1/curriculum/x"), {
      params: Promise.resolve({ course: "responsive-web-design", block: "04-html-css-practice", slug: "practice" }),
    });
    const practiceBody = await practiceRes.json();
    expect(practiceRes.status).toBe(200);
    expect(JSON.stringify(practiceBody.data)).not.toContain("expectedOutput");
  });
});
