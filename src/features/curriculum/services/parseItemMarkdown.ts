import matter from "gray-matter";
import {
  challengeFrontmatterSchema,
  courseFrontmatterSchema,
  practiceFrontmatterSchema,
  quizFrontmatterSchema,
} from "../schemas/curriculumSchemas";
import type {
  ChallengeItem,
  CurriculumItem,
  ItemType,
  LearningVisuals,
  PracticeItem,
  QuizItem,
  SafeCurriculumItem,
} from "../types";
import { parseFrontmatter } from "./curriculumPaths";
import { extractLearningVisuals, stripVisualFences } from "./parseLearningBlocks";
import {
  extractCodeBlocks,
  filesFromCodeBlocks,
  parseBulletList,
  parseQuizQuestions,
  parseTests,
  splitSections,
} from "./parseMarkdownItem";
import { parsePracticeDrills } from "./parsePracticeDrills";

export function parseChallengeContent(
  data: unknown,
  content: string,
  sourceLabel: string,
  expectedType?: "workshop" | "lab",
): ChallengeItem {
  const meta = parseFrontmatter(challengeFrontmatterSchema, data, sourceLabel);
  if (expectedType && meta.type !== expectedType) {
    throw new Error(`${sourceLabel} must declare type: ${expectedType}`);
  }
  const sections = splitSections(content);
  const seed = filesFromCodeBlocks(extractCodeBlocks(sections.Seed ?? ""));
  const tests = parseTests(sections.Tests ?? "");
  if (Object.keys(seed).length === 0) throw new Error(`${sourceLabel} needs a Seed code block with a title`);
  if (tests.length === 0) throw new Error(`${sourceLabel} needs at least one test`);

  const visuals = extractLearningVisuals(content, sections.Examples ?? "");
  return {
    ...meta,
    ...visuals,
    description: stripVisualFences(sections.Description ?? ""),
    userStories: parseBulletList(sections["User Stories"] ?? ""),
    hints: parseBulletList(sections.Hints ?? ""),
    seed,
    tests,
  };
}

export function parseQuizContent(data: unknown, content: string, sourceLabel: string): QuizItem {
  const meta = parseFrontmatter(quizFrontmatterSchema, data, sourceLabel);
  const sections = splitSections(content);
  const questions = parseQuizQuestions(content);
  if (questions.length === 0) throw new Error(`${sourceLabel} needs at least one question`);
  const visuals = extractLearningVisuals(content, sections.Examples ?? "");
  return { ...meta, ...visuals, questions };
}

export function parsePracticeContent(data: unknown, content: string, sourceLabel: string): PracticeItem {
  const meta = parseFrontmatter(practiceFrontmatterSchema, data, sourceLabel);
  const sections = splitSections(content);
  const drills = parsePracticeDrills(content);
  if (drills.length === 0) throw new Error(`${sourceLabel} needs at least one drill`);
  const visuals = extractLearningVisuals(content, sections.Examples ?? "");
  return { ...meta, ...visuals, drills };
}

export function parseItemFromRawMarkdown(
  rawMarkdown: string,
  sourceLabel = "markdown",
  expectedType?: ItemType,
): CurriculumItem {
  const { data, content } = matter(rawMarkdown);
  const rawType = (data as { type?: string }).type ?? expectedType;
  if (rawType === "quiz") return parseQuizContent(data, content, sourceLabel);
  if (rawType === "practice") return parsePracticeContent(data, content, sourceLabel);
  return parseChallengeContent(data, content, sourceLabel, rawType === "lab" ? "lab" : "workshop");
}

export function parseCourseVisuals(rawMarkdown: string): {
  meta: ReturnType<typeof parseFrontmatter<typeof courseFrontmatterSchema>>;
  visuals: LearningVisuals;
  guideMarkdown: string;
} {
  const { data, content } = matter(rawMarkdown);
  const meta = parseFrontmatter(courseFrontmatterSchema, data, "course.md");
  const sections = splitSections(content);
  return {
    meta,
    visuals: extractLearningVisuals(content, sections.Examples ?? ""),
    guideMarkdown: stripVisualFences(sections.Overview ?? sections.Description ?? content),
  };
}

// WHY: solutions, correctIndex, explanations, and expected outputs must NEVER
// be sent to the browser before the user solves or submits an item.
export function sanitizeCurriculumItem(item: CurriculumItem): SafeCurriculumItem {
  if (item.type === "quiz") {
    return {
      ...item,
      questions: item.questions.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        code: q.code,
        diagram: q.diagram,
        options: q.options,
      })),
    };
  }
  if (item.type === "practice") {
    return {
      ...item,
      drills: item.drills.map((d) => ({
        id: d.id,
        title: d.title,
        kind: d.kind,
        prompt: d.prompt,
        code: d.code,
        language: d.language,
        files: d.files,
        seed: d.seed,
        hints: d.hints,
        tests: d.tests,
      })),
    };
  }
  return item;
}
