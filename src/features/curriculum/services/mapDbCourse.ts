import type { CourseSummary, DifficultyLevel, ItemType } from "../types";
import { parseCourseVisuals } from "./parseItemMarkdown";

type DbCourseRow = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  icon: string;
  order: number;
  difficulty: string;
  estimatedMinutes: number;
  markdown: string;
  blocks: {
    id: string;
    slug: string;
    title: string;
    summary: string;
    type: ItemType;
    order: number;
    items: {
      id: string;
      slug: string;
      title: string;
      type: ItemType;
      order: number;
      difficulty: string;
      estimatedMinutes: number;
    }[];
  }[];
};

function asDifficulty(value: string): DifficultyLevel {
  if (value === "intermediate" || value === "advanced") return value;
  return "beginner";
}

export function mapDbCourseRow(course: DbCourseRow): CourseSummary {
  const parsed = course.markdown.trim() ? parseCourseVisuals(course.markdown) : null;
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    summary: course.summary,
    icon: course.icon,
    order: course.order,
    difficulty: asDifficulty(course.difficulty),
    estimatedMinutes: course.estimatedMinutes,
    diagrams: parsed?.visuals.diagrams ?? [],
    charts: parsed?.visuals.charts ?? [],
    examples: parsed?.visuals.examples ?? [],
    guideMarkdown: parsed?.guideMarkdown ?? "",
    blocks: course.blocks.map((block) => ({
      id: block.id,
      slug: block.slug,
      title: block.title,
      summary: block.summary,
      type: block.type,
      order: block.order,
      items: block.items.map((item) => ({
        id: item.id,
        slug: item.slug,
        title: item.title,
        type: item.type,
        order: item.order,
        difficulty: asDifficulty(item.difficulty),
        estimatedMinutes: item.estimatedMinutes,
      })),
    })),
  };
}
