"use client";

import { buildHeatmapGrid, type TrackerActivityItem } from "../utils/trackerStats";

type ActivityHeatmapProps = {
  items: TrackerActivityItem[];
  selectedDate: string;
  onSelectDate: (dateKey: string) => void;
};

const levelClasses: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-surface-tertiary border-line",
  1: "bg-gold/30 border-gold/40",
  2: "bg-gold/55 border-gold/60",
  3: "bg-gold/80 border-gold",
  4: "bg-gold border-gold-border",
};

export function ActivityHeatmap({ items, selectedDate, onSelectDate }: ActivityHeatmapProps) {
  const cells = buildHeatmapGrid(items, 16);

  return (
    <section className="fcc-card p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-ink">16-Week Study Heatmap</h2>
          <p className="text-xs text-ink-muted">Click any square to inspect items completed on that day.</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-ink-muted">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span key={lvl} className={`h-3 w-3 rounded-sm border ${levelClasses[lvl]}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1">
        {cells.map((cell) => (
          <button
            key={cell.dateKey}
            type="button"
            onClick={() => onSelectDate(cell.dateKey)}
            title={`${cell.dateKey}: ${cell.count} completed`}
            aria-label={`${cell.dateKey}: ${cell.count} items completed`}
            className={`h-3.5 w-3.5 rounded-sm border transition ${levelClasses[cell.level]} ${
              selectedDate === cell.dateKey ? "ring-2 ring-ink" : ""
            }`}
          />
        ))}
      </div>
    </section>
  );
}
