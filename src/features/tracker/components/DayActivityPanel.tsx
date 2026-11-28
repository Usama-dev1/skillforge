import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { TrackerActivityItem } from "../utils/trackerStats";

type DayActivityPanelProps = {
  dateKey: string;
  items: TrackerActivityItem[];
};

export function DayActivityPanel({ dateKey, items }: DayActivityPanelProps) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
          <CalendarDays className="h-4 w-4 text-link" /> Activity on {dateKey}
        </h3>
        <span className="text-xs font-semibold text-ink-muted">{items.length} completed</span>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-ink-muted">
          No recorded completions on this day. Open <Link href="/learn" className="text-link hover:underline">Curriculum</Link> to log progress.
        </p>
      ) : (
        <ul className="space-y-2 text-xs">
          {items.map((item) => (
            <li key={`${item.itemId}-${item.completedAt}`} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-secondary px-3 py-2">
              <Link href={`/learn/${item.courseSlug}/${item.blockSlug}/${item.itemSlug}`} className="font-semibold text-link hover:underline">
                {item.itemTitle}
              </Link>
              <div className="flex items-center gap-2 shrink-0">
                {typeof item.score === "number" && <span className="font-bold text-success">{item.score}%</span>}
                <span className="rounded bg-surface-tertiary px-2 py-0.5 uppercase text-ink-muted">{item.itemType}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
