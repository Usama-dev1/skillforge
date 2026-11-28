import "server-only";

import { parseItemFromRawMarkdown } from "@/features/curriculum/services/parseItemMarkdown";
import { AppError } from "@/lib/api/errors";
import { getPrisma } from "@/lib/db";
import type { ItemCreateInput } from "../schemas/adminSchemas";

function validateItemMarkdown(markdown: string, expectedType?: "workshop" | "lab" | "quiz" | "practice") {
  try {
    parseItemFromRawMarkdown(markdown, "admin-editor", expectedType);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Invalid Markdown format";
    throw new AppError(400, "INVALID_MARKDOWN", msg);
  }
}

export async function listAdminItems(blockId?: string) {
  return getPrisma().curriculumItem.findMany({
    where: blockId ? { blockId } : undefined,
    orderBy: [{ blockId: "asc" }, { order: "asc" }],
    include: {
      block: {
        select: { id: true, slug: true, title: true, course: { select: { id: true, slug: true, title: true } } },
      },
    },
  });
}

export async function getAdminItem(id: string) {
  const item = await getPrisma().curriculumItem.findUnique({
    where: { id },
    include: {
      block: {
        select: { id: true, slug: true, title: true, course: { select: { id: true, slug: true, title: true } } },
      },
    },
  });
  if (!item) throw new AppError(404, "NOT_FOUND", "Curriculum item not found");
  return item;
}

export async function createAdminItem(input: ItemCreateInput) {
  const block = await getPrisma().block.findUnique({
    where: { id: input.blockId },
    select: { id: true },
  });
  if (!block) throw new AppError(404, "NOT_FOUND", "Block not found");

  validateItemMarkdown(input.markdown, input.type);
  return getPrisma().curriculumItem.create({ data: input });
}

export async function updateAdminItem(
  id: string,
  input: Partial<Omit<ItemCreateInput, "blockId">>,
) {
  const current = await getAdminItem(id);
  if (input.markdown) {
    validateItemMarkdown(input.markdown, input.type ?? current.type);
  }
  return getPrisma().curriculumItem.update({ where: { id }, data: input });
}

export async function deleteAdminItem(id: string) {
  await getAdminItem(id);
  await getPrisma().curriculumItem.delete({ where: { id } });
  return { deleted: true, id };
}

export async function exportAllCurriculumMarkdown() {
  return getPrisma().course.findMany({
    orderBy: { order: "asc" },
    include: {
      blocks: {
        orderBy: { order: "asc" },
        include: {
          items: { orderBy: { order: "asc" } },
        },
      },
    },
  });
}
