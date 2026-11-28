import Link from "next/link";
import { buildWeeklySummary, type TrackerActivityItem } from "../utils/trackerStats";

export function WeeklyActivityChart({ items }: { items: TrackerActivityItem[] }) {
  const days = buildWeeklySummary(items);
  const maxVal = Math.max(1, ...days.map((d) => d.count));

  return (
    <section className="fcc-card p-5 space-y-4">
      <h2 className="text-base font-bold text-ink">Last 7 Days</h2>
      <div className="grid grid-cols-7 items-end gap-2 h-32 pt-4">
        {days.map((d) => {
          const h = d.count === 0 ? 8 : Math.round((d.count / maxVal) * 100);
          return (
            <div key={d.dateKey} className="flex h-full flex-col items-center justify-end gap-1 text-xs">
              <span className="font-mono text-[10px] font-bold text-ink-muted">{d.count}</span>
              <div className="w-full max-w-[32px] rounded-t bg-gold transition-all" style={{ height: `${h}%` }} />
              <span className="text-[11px] font-semibold text-ink-muted">{d.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function CourseProgressList({
  courses,
}: {
  courses: { slug: string; title: string; completed: number; total: number; pct: number; nextHref: string }[];
}) {
  return (
    <section className="fcc-card p-5 space-y-4">
      <h2 className="text-base font-bold text-ink">Course Progress</h2>
      <div className="space-y-3">
        {courses.map((c) => (
          <div key={c.slug} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="min-w-0 truncate font-bold text-ink" title={c.title}>{c.title}</span>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-ink-muted">{c.completed} / {c.total} ({c.pct}%)</span>
                <Link href={c.nextHref} className="font-bold text-link hover:underline">Continue</Link>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-tertiary">
              <div className="h-full rounded-full bg-success transition-all" style={{ width: `${c.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
