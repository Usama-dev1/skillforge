import "server-only";

import { getPrisma } from "@/lib/db";
import type {
  CurriculumItem,
  CurriculumTree,
  PracticeItem,
  QuizItem,
  SafeCurriculumItem,
} from "../types";
import { mapDbCourseRow } from "./mapDbCourse";
import {
  findCurriculumItemById as findMdById,
  getCurriculumItem as getMdItem,
  getCurriculumTree as getMdTree,
  getPracticeForGrading as getMdPractice,
  getQuizForGrading as getMdQuiz,
} from "./markdownLoader";
import { parseItemFromRawMarkdown, sanitizeCurriculumItem } from "./parseItemMarkdown";

function canQueryDb(): boolean {
  return Boolean(process.env.DATABASE_URL) && process.env.NODE_ENV !== "test";
}

async function fetchTreeFromDb(): Promise<CurriculumTree | null> {
  if (!canQueryDb()) return null;
  try {
    const courses = await getPrisma().course.findMany({
      where: { status: "published" },
      orderBy: { order: "asc" },
      include: {
        blocks: {
          where: { status: "published" },
          orderBy: { order: "asc" },
          include: {
            items: {
              where: { status: "published" },
              orderBy: { order: "asc" },
              select: {
                id: true,
                slug: true,
                title: true,
                type: true,
                order: true,
                difficulty: true,
                estimatedMinutes: true,
              },
            },
          },
        },
      },
    });
    if (courses.length === 0) return null;
    return courses.map(mapDbCourseRow);
  } catch {
    return null;
  }
}

async function fetchRawItemFromDb(
  courseSlug: string,
  blockSlug: string,
  itemSlug: string,
): Promise<CurriculumItem | null> {
  if (!canQueryDb()) return null;
  try {
    const row = await getPrisma().curriculumItem.findFirst({
      where: {
        slug: itemSlug,
        status: "published",
        block: { slug: blockSlug, status: "published", course: { slug: courseSlug, status: "published" } },
      },
      select: { id: true, slug: true, markdown: true, type: true },
    });
    if (!row) return null;
    const parsed = parseItemFromRawMarkdown(row.markdown, row.slug || itemSlug, row.type);
    return { ...parsed, id: row.id };
  } catch {
    return null;
  }
}

// WHY: reads published curriculum from Neon PostgreSQL when seeded, falling
// back cleanly to filesystem `.md` files so local/offline/test runs always work.
export async function getPublishedCurriculumTree(): Promise<CurriculumTree> {
  return (await fetchTreeFromDb()) ?? getMdTree();
}

export async function getPublishedCurriculumItem(
  courseSlug: string,
  blockSlug: string,
  itemSlug: string,
): Promise<SafeCurriculumItem | null> {
  const dbItem = await fetchRawItemFromDb(courseSlug, blockSlug, itemSlug);
  if (dbItem) return sanitizeCurriculumItem(dbItem);
  return getMdItem(courseSlug, blockSlug, itemSlug);
}

export async function getQuizForServerGrading(
  courseSlug: string,
  blockSlug: string,
  quizSlug: string,
): Promise<QuizItem | null> {
  const dbItem = await fetchRawItemFromDb(courseSlug, blockSlug, quizSlug);
  if (dbItem?.type === "quiz") return dbItem;
  return getMdQuiz(courseSlug, blockSlug, quizSlug);
}

export async function getPracticeForServerGrading(
  courseSlug: string,
  blockSlug: string,
  practiceSlug: string,
): Promise<PracticeItem | null> {
  const dbItem = await fetchRawItemFromDb(courseSlug, blockSlug, practiceSlug);
  if (dbItem?.type === "practice") return dbItem;
  return getMdPractice(courseSlug, blockSlug, practiceSlug);
}

export async function findPublishedItemById(itemId: string) {
  if (canQueryDb()) {
    try {
      const row = await getPrisma().curriculumItem.findUnique({
        where: { id: itemId },
        select: { id: true, slug: true, title: true },
      });
      if (row) return row;
    } catch {
      // Fall back to filesystem lookup.
    }
  }
  return findMdById(itemId);
}
