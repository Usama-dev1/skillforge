import type { CurriculumTree } from "@/features/curriculum/types";

export type TrackerActivityItem = {
  itemId: string;
  itemTitle: string;
  courseSlug: string;
  blockSlug: string;
  itemSlug: string;
  itemType: "workshop" | "lab" | "quiz" | "practice";
  score?: number | null;
  completedAt: string;
};

export function toDateKey(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function groupItemsByDate(items: TrackerActivityItem[]): Record<string, TrackerActivityItem[]> {
  const map: Record<string, TrackerActivityItem[]> = {};
  for (const item of items) {
    const key = toDateKey(item.completedAt);
    if (!map[key]) map[key] = [];
    map[key].push(item);
  }
  return map;
}

export function calculateStreaks(items: TrackerActivityItem[], today = new Date()) {
  const byDate = groupItemsByDate(items);
  const todayKey = toDateKey(today);
  const todayCount = byDate[todayKey]?.length ?? 0;

  let currentStreak = 0;
  const cursor = new Date(today);
  if (todayCount === 0) cursor.setDate(cursor.getDate() - 1);
  while ((byDate[toDateKey(cursor)]?.length ?? 0) > 0) {
    currentStreak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const uniqueKeys = Object.keys(byDate).sort();
  let longestStreak = 0;
  let run = 0;
  for (let i = 0; i < uniqueKeys.length; i += 1) {
    if (i === 0) {
      run = 1;
    } else {
      const prev = new Date(uniqueKeys[i - 1]);
      prev.setDate(prev.getDate() + 1);
      run = toDateKey(prev) === uniqueKeys[i] ? run + 1 : 1;
    }
    if (run > longestStreak) longestStreak = run;
  }

  return { currentStreak, longestStreak, todayCount };
}

export function buildHeatmapGrid(items: TrackerActivityItem[], weeks = 16, today = new Date()) {
  const byDate = groupItemsByDate(items);
  const totalDays = weeks * 7;
  const cells: { dateKey: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[] = [];

  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - offset);
    const dateKey = toDateKey(d);
    const count = byDate[dateKey]?.length ?? 0;
    const level: 0 | 1 | 2 | 3 | 4 = count >= 5 ? 4 : count >= 3 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0;
    cells.push({ dateKey, count, level });
  }
  return cells;
}

export function buildMonthCalendar(year: number, month: number, items: TrackerActivityItem[]) {
  const byDate = groupItemsByDate(items);
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leadingBlanks = firstDay.getDay();
  const cells: ({ day: number; dateKey: string; items: TrackerActivityItem[] } | null)[] = [];

  for (let i = 0; i < leadingBlanks; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateKey = toDateKey(new Date(year, month, day));
    cells.push({ day, dateKey, items: byDate[dateKey] ?? [] });
  }
  return cells;
}

export function buildWeeklySummary(items: TrackerActivityItem[], today = new Date()) {
  const byDate = groupItemsByDate(items);
  const days: { label: string; dateKey: string; count: number }[] = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - offset);
    const dateKey = toDateKey(d);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    days.push({ label, dateKey, count: byDate[dateKey]?.length ?? 0 });
  }
  return days;
}

export function buildCourseBreakdown(tree: CurriculumTree, completedIds: string[]) {
  return tree.map((course) => {
    const allItems = course.blocks.flatMap((b) =>
      b.items.map((item) => ({ ...item, href: `/learn/${course.slug}/${b.slug}/${item.slug}` })),
    );
    const completed = allItems.filter((i) => completedIds.includes(i.id)).length;
    const total = allItems.length;
    const nextItem = allItems.find((i) => !completedIds.includes(i.id));
    return {
      slug: course.slug,
      title: course.title,
      completed,
      total,
      pct: total === 0 ? 0 : Math.round((completed / total) * 100),
      nextHref: nextItem?.href ?? `/learn#${course.slug}`,
    };
  });
}
