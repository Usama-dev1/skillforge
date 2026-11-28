import "server-only";

import path from "node:path";
import { blockFrontmatterSchema } from "../schemas/curriculumSchemas";
import type { BlockSummary, CurriculumItem } from "../types";
import { listMarkdownFiles, parseFrontmatter, readMarkdown } from "./curriculumPaths";
import {
  parseChallengeContent,
  parsePracticeContent,
  parseQuizContent,
} from "./parseItemMarkdown";

export type LoadedBlock = {
  summary: BlockSummary;
  items: CurriculumItem[];
};

export function loadBlock(blockDir: string): LoadedBlock {
  const indexPath = path.join(blockDir, "index.md");
  const { data } = readMarkdown(indexPath);
  const meta = parseFrontmatter(blockFrontmatterSchema, data, indexPath);
  const items: CurriculumItem[] = [];

  if (meta.type === "workshop") {
    for (const file of listMarkdownFiles(blockDir)) {
      const fp = path.join(blockDir, file);
      const parsed = readMarkdown(fp);
      items.push(parseChallengeContent(parsed.data, parsed.content, fp, "workshop"));
    }
  }

  if (meta.type === "lab") {
    const fp = path.join(blockDir, "lab.md");
    const parsed = readMarkdown(fp);
    items.push(parseChallengeContent(parsed.data, parsed.content, fp, "lab"));
  }

  if (meta.type === "quiz") {
    const fp = path.join(blockDir, "quiz.md");
    const parsed = readMarkdown(fp);
    items.push(parseQuizContent(parsed.data, parsed.content, fp));
  }

  if (meta.type === "practice") {
    const fp = path.join(blockDir, "practice.md");
    const parsed = readMarkdown(fp);
    items.push(parsePracticeContent(parsed.data, parsed.content, fp));
  }

  items.sort((a, b) => a.order - b.order);

  const summary: BlockSummary = {
    id: meta.id,
    title: meta.title,
    slug: meta.slug,
    type: meta.type,
    order: meta.order,
    summary: meta.summary,
    items: items.map((item) => ({
      id: item.id,
      title: item.title,
      slug: item.slug,
      type: item.type,
      order: item.order,
      difficulty: item.difficulty,
      estimatedMinutes: item.estimatedMinutes,
    })),
  };

  return { summary, items };
}
