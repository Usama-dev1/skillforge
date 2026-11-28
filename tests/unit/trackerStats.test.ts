import { describe, expect, it } from "vitest";
import {
  buildCourseBreakdown,
  buildHeatmapGrid,
  buildMonthCalendar,
  buildWeeklySummary,
  calculateStreaks,
  type TrackerActivityItem,
} from "@/features/tracker/utils/trackerStats";

const baseItems: TrackerActivityItem[] = [
  { itemId: "a", itemTitle: "A", courseSlug: "c1", blockSlug: "b1", itemSlug: "s1", itemType: "workshop", completedAt: "2026-11-28T10:00:00" },
  { itemId: "b", itemTitle: "B", courseSlug: "c1", blockSlug: "b1", itemSlug: "s2", itemType: "workshop", completedAt: "2026-11-28T11:00:00" },
  { itemId: "c", itemTitle: "C", courseSlug: "c1", blockSlug: "b2", itemSlug: "quiz", itemType: "quiz", score: 100, completedAt: "2026-11-27T09:00:00" },
];

describe("trackerStats helpers", () => {
  it("calculates currentStreak, longestStreak, and todayCount", () => {
    const today = new Date("2026-11-28T18:00:00");
    const stats = calculateStreaks(baseItems, today);

    expect(stats.todayCount).toBe(2);
    expect(stats.currentStreak).toBe(2);
    expect(stats.longestStreak).toBe(2);
  });

  it("builds 16-week heatmap grid and monthly calendar cells", () => {
    const today = new Date("2026-11-28T18:00:00");
    const grid = buildHeatmapGrid(baseItems, 4, today);
    expect(grid).toHaveLength(28);
    expect(grid[grid.length - 1]).toEqual({ dateKey: "2026-11-28", count: 2, level: 2 });

    const cal = buildMonthCalendar(2026, 10, baseItems);
    const day28 = cal.find((c) => c?.day === 28);
    expect(day28?.items).toHaveLength(2);

    const weekly = buildWeeklySummary(baseItems, today);
    expect(weekly).toHaveLength(7);
  });

  it("computes per-course completion percentages and nextHref", () => {
    const res = buildCourseBreakdown(
      [{
        id: "c1", title: "Course 1", slug: "c1", order: 1, icon: "code", summary: "S",
        difficulty: "beginner", estimatedMinutes: 30, diagrams: [], charts: [], examples: [],
        blocks: [{ id: "b1", title: "B1", slug: "b1", type: "workshop", order: 1, summary: "B", items: [
          { id: "a", title: "Step 1", slug: "s1", type: "workshop", order: 1, difficulty: "beginner", estimatedMinutes: 5 },
          { id: "x", title: "Step 2", slug: "s2", type: "workshop", order: 2, difficulty: "beginner", estimatedMinutes: 5 },
        ] }],
      }],
      ["a"],
    );
    expect(res[0].pct).toBe(50);
    expect(res[0].nextHref).toBe("/learn/c1/b1/s2");
  });
});
