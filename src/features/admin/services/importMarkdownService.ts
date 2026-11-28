import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  blockFrontmatterSchema,
  courseFrontmatterSchema,
} from "@/features/curriculum/schemas/curriculumSchemas";
import {
  CURRICULUM_ROOT,
  listDirectories,
  listMarkdownFiles,
  parseFrontmatter,
} from "@/features/curriculum/services/curriculumPaths";
import { parseItemFromRawMarkdown } from "@/features/curriculum/services/parseItemMarkdown";
import { getPrisma } from "@/lib/db";

export type ImportSummary = {
  coursesImported: number;
  blocksImported: number;
  itemsImported: number;
};

async function importSingleBlock(courseId: string, blockDir: string) {
  const prisma = getPrisma();
  const blockIndexPath = path.join(blockDir, "index.md");
  const { data } = matter(fs.readFileSync(blockIndexPath, "utf8"));
  const blockMeta = parseFrontmatter(blockFrontmatterSchema, data, blockIndexPath);

  const block = await prisma.block.upsert({
    where: { courseId_slug: { courseId, slug: blockMeta.slug } },
    update: {
      title: blockMeta.title,
      summary: blockMeta.summary,
      type: blockMeta.type,
      order: blockMeta.order,
      status: "published",
    },
    create: {
      courseId,
      slug: blockMeta.slug,
      title: blockMeta.title,
      summary: blockMeta.summary,
      type: blockMeta.type,
      order: blockMeta.order,
      status: "published",
    },
  });

  let itemCount = 0;
  for (const fileName of listMarkdownFiles(blockDir)) {
    const filePath = path.join(blockDir, fileName);
    const raw = fs.readFileSync(filePath, "utf8");
    const item = parseItemFromRawMarkdown(raw, filePath, blockMeta.type);

    await prisma.curriculumItem.upsert({
      where: { blockId_slug: { blockId: block.id, slug: item.slug } },
      update: {
        title: item.title,
        type: item.type,
        order: item.order,
        difficulty: item.difficulty,
        estimatedMinutes: item.estimatedMinutes,
        status: "published",
        markdown: raw,
      },
      create: {
        blockId: block.id,
        slug: item.slug,
        title: item.title,
        type: item.type,
        order: item.order,
        difficulty: item.difficulty,
        estimatedMinutes: item.estimatedMinutes,
        status: "published",
        markdown: raw,
      },
    });
    itemCount += 1;
  }

  return itemCount;
}

// WHY: idempotently imports every course, block, workshop, lab, quiz, and
// practice Markdown file from content/curriculum/ into Neon PostgreSQL.
export async function importCurriculumFromMarkdownFiles(): Promise<ImportSummary> {
  const prisma = getPrisma();
  let coursesImported = 0;
  let blocksImported = 0;
  let itemsImported = 0;

  for (const courseDirName of listDirectories(CURRICULUM_ROOT)) {
    const courseDir = path.join(CURRICULUM_ROOT, courseDirName);
    const indexPath = path.join(courseDir, "index.md");
    const rawCourse = fs.readFileSync(indexPath, "utf8");
    const { data } = matter(rawCourse);
    const courseMeta = parseFrontmatter(courseFrontmatterSchema, data, indexPath);

    const course = await prisma.course.upsert({
      where: { slug: courseMeta.slug },
      update: {
        title: courseMeta.title,
        summary: courseMeta.summary,
        icon: courseMeta.icon,
        difficulty: courseMeta.difficulty,
        estimatedMinutes: courseMeta.estimatedMinutes,
        order: courseMeta.order,
        status: "published",
        markdown: rawCourse,
      },
      create: {
        slug: courseMeta.slug,
        title: courseMeta.title,
        summary: courseMeta.summary,
        icon: courseMeta.icon,
        difficulty: courseMeta.difficulty,
        estimatedMinutes: courseMeta.estimatedMinutes,
        order: courseMeta.order,
        status: "published",
        markdown: rawCourse,
      },
    });
    coursesImported += 1;

    for (const blockDirName of listDirectories(courseDir)) {
      blocksImported += 1;
      itemsImported += await importSingleBlock(course.id, path.join(courseDir, blockDirName));
    }
  }

  return { coursesImported, blocksImported, itemsImported };
}
