import { describe, expect, it, vi } from "vitest";
import { gradeQuiz } from "@/features/quiz/services/gradeQuizService";

vi.mock("@/features/curriculum/services/curriculumRepo", () => ({
  getQuizForServerGrading: vi.fn(async (_course: string, _block: string, slug: string) => {
    if (slug !== "quiz") return null;
    return {
      id: "test-quiz",
      title: "Test Quiz",
      slug: "quiz",
      type: "quiz",
      order: 1,
      difficulty: "beginner",
      estimatedMinutes: 10,
      tags: [],
      diagrams: [],
      charts: [],
      examples: [],
      passingScore: 50,
      questions: [
        { id: "q1", prompt: "Q1", options: ["A", "B"], correctIndex: 1, explanation: "B is right" },
        { id: "q2", prompt: "Q2", options: ["C", "D"], correctIndex: 0, explanation: "C is right" },
      ],
    };
  }),
}));

describe("gradeQuiz", () => {
  it("grades answers on the server and returns score and explanations", async () => {
    const res = await gradeQuiz({
      courseSlug: "responsive-web-design",
      blockSlug: "02-html-basics-quiz",
      quizSlug: "quiz",
      answers: { q1: 1, q2: 1 },
    });

    expect(res.score).toBe(50);
    expect(res.passed).toBe(true);
    expect(res.correctCount).toBe(1);
    expect(res.results[0].isCorrect).toBe(true);
    expect(res.results[1].explanation).toBe("C is right");
  });
});
