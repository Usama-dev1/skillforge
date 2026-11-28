import "server-only";

import bcrypt from "bcryptjs";
import {
  findPublishedItemById,
  getPublishedCurriculumTree,
} from "@/features/curriculum/services/curriculumRepo";
import { AppError } from "@/lib/api/errors";
import { getPrisma } from "@/lib/db";
import type { SaveProgressInput, UpdateProfileInput } from "../schemas/progressSchemas";

export async function getUserProgress(userId: string) {
  const rows = await getPrisma().progress.findMany({
    where: { userId },
    orderBy: { completedAt: "desc" },
    select: {
      itemId: true,
      courseSlug: true,
      blockSlug: true,
      itemSlug: true,
      itemType: true,
      score: true,
      completedAt: true,
    },
  });

  const items = await Promise.all(
    rows.map(async (row) => {
      const found = await findPublishedItemById(row.itemId);
      return {
        ...row,
        itemSlug: row.itemSlug || found?.slug || row.blockSlug,
        itemTitle: found?.title ?? row.blockSlug,
      };
    }),
  );

  return {
    completedIds: rows.map((r) => r.itemId),
    items,
  };
}

export async function saveUserProgress(userId: string, input: SaveProgressInput) {
  const tree = await getPublishedCurriculumTree();
  let matchedSlug = input.itemSlug ?? "";
  const exists = tree.some(
    (c) =>
      c.slug === input.courseSlug &&
      c.blocks.some((b) =>
        b.slug === input.blockSlug &&
        b.items.some((i) => {
          if (i.id !== input.itemId) return false;
          matchedSlug = matchedSlug || i.slug;
          return true;
        }),
      ),
  );

  if (!exists) {
    throw new AppError(404, "NOT_FOUND", "Curriculum item not found");
  }

  return getPrisma().progress.upsert({
    where: { userId_itemId: { userId, itemId: input.itemId } },
    update: {
      ...(typeof input.score === "number" ? { score: input.score } : {}),
      ...(matchedSlug ? { itemSlug: matchedSlug } : {}),
    },
    create: {
      userId,
      itemId: input.itemId,
      courseSlug: input.courseSlug,
      blockSlug: input.blockSlug,
      itemSlug: matchedSlug || input.blockSlug,
      itemType: input.itemType,
      score: input.score,
    },
    select: { itemId: true, completedAt: true, score: true },
  });
}

export async function updateUserProfile(userId: string, input: UpdateProfileInput) {
  const prisma = getPrisma();
  let nextPasswordHash: string | undefined;

  if (input.newPassword && input.currentPassword) {
    const existing = await prisma.user.findUnique({
      where: { id: userId },
      select: { passwordHash: true },
    });
    const valid = existing ? await bcrypt.compare(input.currentPassword, existing.passwordHash) : false;
    if (!valid) {
      throw new AppError(401, "UNAUTHORIZED", "Current password is incorrect");
    }
    nextPasswordHash = await bcrypt.hash(input.newPassword, 10);
  }

  return prisma.user.update({
    where: { id: userId },
    data: {
      ...(input.name ? { name: input.name } : {}),
      ...(input.theme ? { theme: input.theme } : {}),
      ...(typeof input.dailyGoal === "number" ? { dailyGoal: input.dailyGoal } : {}),
      ...(nextPasswordHash ? { passwordHash: nextPasswordHash } : {}),
    },
    select: { id: true, name: true, email: true, role: true, theme: true, dailyGoal: true },
  });
}
