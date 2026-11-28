import "server-only";

import path from "node:path";
import { courseFrontmatterSchema } from "../schemas/curriculumSchemas";
import type {
  BlockSummary,
  CourseSummary,
  CurriculumItem,
  CurriculumTree,
  ItemType,
  PracticeItem,
  QuizItem,
  SafeCurriculumItem,
} from "../types";
import {
  CURRICULUM_ROOT,
  listDirectories,
  parseFrontmatter,
  readMarkdown,
} from "./curriculumPaths";
import { extractLearningVisuals, stripVisualFences } from "./parseLearningBlocks";
import { splitSections } from "./parseMarkdownItem";
import { sanitizeCurriculumItem } from "./parseItemMarkdown";
import { loadBlock } from "./loadBlock";

type CurriculumData = {
  tree: CurriculumTree;
  items: Map<string, CurriculumItem>;
};

let productionCache: CurriculumData | null = null;

function loadCourse(courseDirName: string, items: Map<string, CurriculumItem>): CourseSummary {
  const courseDir = path.join(CURRICULUM_ROOT, courseDirName);
  const indexPath = path.join(courseDir, "index.md");
  const { data, content } = readMarkdown(indexPath);
  const meta = parseFrontmatter(courseFrontmatterSchema, data, indexPath);
  const sections = splitSections(content);
  const visuals = extractLearningVisuals(content, sections.Examples ?? "");
  const guideMarkdown = stripVisualFences(sections.Overview ?? sections.Description ?? content);
  const blocks: BlockSummary[] = [];

  for (const blockDirName of listDirectories(courseDir)) {
    const loaded = loadBlock(path.join(courseDir, blockDirName));
    blocks.push(loaded.summary);

    for (const item of loaded.items) {
      items.set(`${meta.slug}/${loaded.summary.slug}/${item.slug}`, item);
    }
  }

  blocks.sort((a, b) => a.order - b.order);
  return { ...meta, ...visuals, guideMarkdown, blocks };
}

function loadCurriculumData(): CurriculumData {
  if (productionCache) return productionCache;

  const items = new Map<string, CurriculumItem>();
  const courses = listDirectories(CURRICULUM_ROOT).map((dir) => loadCourse(dir, items));
  courses.sort((a, b) => a.order - b.order);

  const data: CurriculumData = { tree: courses, items };

  // WHY: in production the files never change at runtime, so one parse per
  // process keeps every request fast; dev always re-reads to show edits.
  if (process.env.NODE_ENV === "production") productionCache = data;
  return data;
}

export function getCurriculumTree(): CurriculumTree {
  return loadCurriculumData().tree;
}

export function getCurriculumItem(
  courseSlug: string,
  blockSlug: string,
  itemSlug: string,
): SafeCurriculumItem | null {
  const item = loadCurriculumData().items.get(`${courseSlug}/${blockSlug}/${itemSlug}`);
  return item ? sanitizeCurriculumItem(item) : null;
}

// WHY: only server-side graders may see correctIndex, explanation, or expectedOutput.
export function getQuizForGrading(
  courseSlug: string,
  blockSlug: string,
  quizSlug: string,
): QuizItem | null {
  const item = loadCurriculumData().items.get(`${courseSlug}/${blockSlug}/${quizSlug}`);
  return item?.type === "quiz" ? item : null;
}

export function getPracticeForGrading(
  courseSlug: string,
  blockSlug: string,
  practiceSlug: string,
): PracticeItem | null {
  const item = loadCurriculumData().items.get(`${courseSlug}/${blockSlug}/${practiceSlug}`);
  return item?.type === "practice" ? item : null;
}

export function findCurriculumItemById(itemId: string): CurriculumItem | null {
  for (const item of loadCurriculumData().items.values()) {
    if (item.id === itemId) return item;
  }
  return null;
}

export function getItemType(item: CurriculumItem): ItemType {
  return item.type;
}
