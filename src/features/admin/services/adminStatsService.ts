import "server-only";

import { getPrisma } from "@/lib/db";

export async function getAdminOverviewStats() {
  const prisma = getPrisma();
  const [courses, blocks, items, users, completions] = await Promise.all([
    prisma.course.count(),
    prisma.block.count(),
    prisma.curriculumItem.groupBy({ by: ["type"], _count: { _all: true } }),
    prisma.user.count(),
    prisma.progress.count(),
  ]);

  const byType: Record<string, number> = { workshop: 0, lab: 0, quiz: 0, practice: 0 };
  for (const row of items) {
    byType[row.type] = row._count._all;
  }

  return {
    courses,
    blocks,
    totalItems: Object.values(byType).reduce((sum, n) => sum + n, 0),
    byType,
    users,
    completions,
  };
}
