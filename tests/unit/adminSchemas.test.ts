import { describe, expect, it } from "vitest";
import {
  serializeChallengeMarkdown,
  serializePracticeMarkdown,
  serializeQuizMarkdown,
} from "@/features/admin/services/markdownSerializer";
import { parseItemFromRawMarkdown } from "@/features/curriculum/services/parseItemMarkdown";

describe("Admin Markdown serializers round-trip", () => {
  it("serializes and parses a workshop with diagrams cleanly", () => {
    const md = serializeChallengeMarkdown({
      id: "w-1",
      title: "Step One",
      slug: "step-01",
      type: "workshop",
      order: 1,
      language: "html",
      difficulty: "beginner",
      estimatedMinutes: 5,
      description: "Add an h1.",
      userStories: ["Contains h1"],
      hints: ["Use <h1>"],
      files: ["index.html"],
      seed: { "index.html": "<div></div>" },
      tests: [{ text: "Has h1", code: "assert(true);" }],
      solution: { "index.html": "<h1>Hi</h1>" },
      diagramTitle: "DOM",
      diagramBody: "[body] -> [h1]",
    });

    const parsed = parseItemFromRawMarkdown(md, "admin.md", "workshop");
    expect(parsed.type).toBe("workshop");
    expect(parsed.diagrams[0].title).toBe("DOM");
  });

  it("serializes and parses quizzes and practice drills", () => {
    const quizMd = serializeQuizMarkdown({
      id: "qz-1",
      title: "Quiz One",
      slug: "quiz",
      order: 1,
      difficulty: "beginner",
      estimatedMinutes: 5,
      passingScore: 80,
      questions: [{ prompt: "Pick B", options: ["A", "B"], correctIndex: 1, explanation: "B wins" }],
    });
    const practiceMd = serializePracticeMarkdown({
      id: "pr-1",
      title: "Drill Set",
      slug: "practice",
      order: 1,
      difficulty: "beginner",
      estimatedMinutes: 5,
      drills: [{ title: "Log", kind: "predict", language: "javascript", prompt: "What prints?", code: "console.log(4)", fileName: "script.js", hints: [], expectedOutput: "4", explanation: "Logs 4" }],
    });

    expect(parseItemFromRawMarkdown(quizMd).type).toBe("quiz");
    expect(parseItemFromRawMarkdown(practiceMd).type).toBe("practice");
  });
});
