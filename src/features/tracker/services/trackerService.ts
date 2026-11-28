import "server-only";

import {
  findPublishedItemById,
  getPublishedCurriculumTree,
} from "@/features/curriculum/services/curriculumRepo";
import { getPrisma } from "@/lib/db";
import {
  buildCourseBreakdown,
  calculateStreaks,
  type TrackerActivityItem,
} from "../utils/trackerStats";

export async function getTrackerSnapshot(userId: string, dailyGoal: number) {
  const [rows, tree] = await Promise.all([
    getPrisma().progress.findMany({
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
    }),
    getPublishedCurriculumTree(),
  ]);

  const items: TrackerActivityItem[] = await Promise.all(
    rows.map(async (row) => {
      const found = await findPublishedItemById(row.itemId);
      return {
        itemId: row.itemId,
        itemTitle: found?.title ?? row.blockSlug,
        courseSlug: row.courseSlug,
        blockSlug: row.blockSlug,
        itemSlug: row.itemSlug || found?.slug || row.blockSlug,
        itemType: row.itemType,
        score: row.score,
        completedAt: row.completedAt.toISOString(),
      };
    }),
  );

  const completedIds = items.map((i) => i.itemId);
  const scores = items.map((i) => i.score).filter((s): s is number => typeof s === "number");
  const avgQuizScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;

  return {
    dailyGoal,
    ...calculateStreaks(items),
    totalCompleted: items.length,
    avgQuizScore,
    courses: buildCourseBreakdown(tree, completedIds),
    items,
  };
}
