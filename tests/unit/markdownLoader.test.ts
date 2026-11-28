// @vitest-environment node
import { describe, it, expect } from "vitest";
import {
  getCurriculumTree,
  getCurriculumItem,
  getQuizForGrading,
  findCurriculumItemById,
} from "@/features/curriculum/services/markdownLoader";
import type { ChallengeItem } from "@/features/curriculum/types";

describe("Curriculum markdown loader", () => {
  it("returns a curriculum tree with ordered courses", () => {
    const tree = getCurriculumTree();
    expect(tree.length).toBeGreaterThanOrEqual(4);
    expect(tree[0].title).toBe("Responsive Web Design");
    expect(tree[1].title).toBe("JavaScript Algorithms and Data Structures");
    expect(tree[2].title).toBe("CSS Layout & Modern Styling");
    expect(tree[3].title).toBe("Interactive DOM & Web APIs");
  });

  it("blocks within the first course are ordered and contain correct types", () => {
    const tree = getCurriculumTree();
    const course = tree[0];
    expect(course.blocks).toHaveLength(4);
    expect(course.blocks[0].type).toBe("workshop");
    expect(course.blocks[1].type).toBe("quiz");
    expect(course.blocks[2].type).toBe("lab");
    expect(course.blocks[3].type).toBe("practice");
  });

  it("a workshop step item exposes description, hints, seed, and tests", () => {
    const item = getCurriculumItem("responsive-web-design", "01-cat-photo-app", "step-01");
    expect(item).not.toBeNull();
    if (!item || item.type === "quiz") throw new Error("expected a challenge item");

    // WHY: getCurriculumItem returns ChallengeItem | SafeQuizItem, so narrowing
    // on type lets us assert the challenge-only fields in a type-safe way.
    const challenge = item as ChallengeItem;
    expect(challenge.description.length).toBeGreaterThan(0);
    expect(challenge.hints.length).toBeGreaterThan(0);
    expect(Object.keys(challenge.seed).length).toBeGreaterThan(0);
    expect(challenge.tests.length).toBeGreaterThan(0);
  });

  it("a quiz item via getCurriculumItem omits correctIndex and explanation", () => {
    const item = getCurriculumItem("responsive-web-design", "02-html-basics-quiz", "quiz");
    expect(item).not.toBeNull();
    if (!item || item.type !== "quiz") throw new Error("expected a quiz item");

    expect(item.questions.length).toBeGreaterThan(0);
    const firstQuestion = item.questions[0] as unknown as Record<string, unknown>;
    expect(firstQuestion).not.toHaveProperty("correctIndex");
    expect(firstQuestion).not.toHaveProperty("explanation");
    expect(firstQuestion).toHaveProperty("prompt");
    expect(firstQuestion).toHaveProperty("options");
  });

  it("findCurriculumItemById locates items by full id", () => {
    const item = findCurriculumItemById("rwd-cat-step-01");
    expect(item).not.toBeNull();
    expect(item!.title).toBe("Step 1 - Add a Main Heading");
    expect(item!.type).toBe("workshop");
  });

  it("getQuizForGrading returns the full quiz item with correctIndex and explanation", () => {
    const grading = getQuizForGrading("responsive-web-design", "02-html-basics-quiz", "quiz");
    expect(grading).not.toBeNull();
    expect(grading!.questions.length).toBe(5);
    expect(grading!.questions[0].correctIndex).toBe(1); // "- [x] <h1>" is option index 1
    expect(grading!.questions[0].explanation.length).toBeGreaterThan(0);
  });
});