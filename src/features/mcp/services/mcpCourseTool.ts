import "server-only";

import { parseItemFromRawMarkdown } from "@/features/curriculum/services/parseItemMarkdown";
import { AppError } from "@/lib/api/errors";
import { getPrisma } from "@/lib/db";
import type { CreateFullCourseInput, UpsertItemInput } from "../schemas/mcpSchemas";

export function validateMarkdownTool(markdown: string, expectedType?: "workshop" | "lab" | "quiz" | "practice") {
  try {
    const parsed = parseItemFromRawMarkdown(markdown, "mcp-validate", expectedType);
    return { valid: true, id: parsed.id, title: parsed.title, type: parsed.type };
  } catch (err) {
    return { valid: false, error: err instanceof Error ? err.message : "Invalid Markdown" };
  }
}

// WHY: validate every item before touching PostgreSQL so a syntax mistake in item #10
// never leaves a half-written course in the database.
function validateAllBlocks(blocks: CreateFullCourseInput["blocks"]): void {
  const flatItems = blocks.flatMap((b) => b.items.map((item) => ({ label: `${b.slug}/${item.slug}`, item })));
  const errors = flatItems
    .map(({ label, item }) => {
      const check = validateMarkdownTool(item.markdown, item.type);
      return check.valid ? null : `${label}: ${check.error}`;
    })
    .filter((entry): entry is string => entry !== null);

  if (errors.length > 0) throw new AppError(400, "INVALID_MARKDOWN", errors.join(" | "));
}

async function upsertBlockItems(
  blockId: string,
  items: CreateFullCourseInput["blocks"][number]["items"],
): Promise<number> {
  const prisma = getPrisma();
  await Promise.all(
    items.map((item) =>
      prisma.curriculumItem.upsert({
        where: { blockId_slug: { blockId, slug: item.slug } },
        update: { ...item },
        create: { ...item, blockId },
      }),
    ),
  );
  return items.length;
}

export async function createFullCourseTool(input: CreateFullCourseInput) {
  validateAllBlocks(input.blocks);
  const prisma = getPrisma();
  const { blocks, ...courseData } = input;

  const course = await prisma.course.upsert({
    where: { slug: courseData.slug },
    update: courseData,
    create: courseData,
  });

  let itemCount = 0;
  for (const block of blocks) {
    const { items, ...blockData } = block;
    const savedBlock = await prisma.block.upsert({
      where: { courseId_slug: { courseId: course.id, slug: blockData.slug } },
      update: blockData,
      create: { ...blockData, courseId: course.id },
    });
    itemCount += await upsertBlockItems(savedBlock.id, items);
  }

  return {
    courseId: course.id,
    slug: course.slug,
    title: course.title,
    status: course.status,
    blockCount: blocks.length,
    itemCount,
    learnUrl: `/learn#${course.slug}`,
    adminUrl: `/admin/courses/${course.id}`,
  };
}

export async function upsertItemTool(input: UpsertItemInput) {
  const check = validateMarkdownTool(input.item.markdown, input.item.type);
  if (!check.valid) throw new AppError(400, "INVALID_MARKDOWN", check.error ?? "Invalid Markdown");

  const prisma = getPrisma();
  const course = await prisma.course.findUnique({ where: { slug: input.courseSlug }, select: { id: true } });
  if (!course) throw new AppError(404, "NOT_FOUND", `Course "${input.courseSlug}" not found`);

  const block = await prisma.block.findUnique({
    where: { courseId_slug: { courseId: course.id, slug: input.blockSlug } },
    select: { id: true },
  });
  if (!block) throw new AppError(404, "NOT_FOUND", `Block "${input.blockSlug}" not found`);

  const saved = await prisma.curriculumItem.upsert({
    where: { blockId_slug: { blockId: block.id, slug: input.item.slug } },
    update: { ...input.item },
    create: { ...input.item, blockId: block.id },
  });

  return {
    itemId: saved.id,
    slug: saved.slug,
    status: saved.status,
    learnUrl: `/learn/${input.courseSlug}/${input.blockSlug}/${saved.slug}`,
  };
}

export async function setCourseStatusTool(courseSlug: string, status: "draft" | "published") {
  const prisma = getPrisma();
  const existing = await prisma.course.findUnique({ where: { slug: courseSlug }, select: { id: true } });
  if (!existing) throw new AppError(404, "NOT_FOUND", `Course "${courseSlug}" not found`);
  const updated = await prisma.course.update({ where: { id: existing.id }, data: { status } });
  return { courseId: updated.id, slug: updated.slug, status: updated.status };
}

export async function deleteCourseTool(courseSlug: string) {
  const prisma = getPrisma();
  const existing = await prisma.course.findUnique({ where: { slug: courseSlug }, select: { id: true } });
  if (!existing) throw new AppError(404, "NOT_FOUND", `Course "${courseSlug}" not found`);
  await prisma.course.delete({ where: { id: existing.id } });
  return { deleted: true, courseSlug };
}
