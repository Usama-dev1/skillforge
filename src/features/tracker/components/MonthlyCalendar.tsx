"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { buildMonthCalendar, groupItemsByDate, type TrackerActivityItem } from "../utils/trackerStats";
import { DayActivityPanel } from "./DayActivityPanel";

type MonthlyCalendarProps = {
  items: TrackerActivityItem[];
  dailyGoal: number;
  selectedDate: string;
  onSelectDate: (dateKey: string) => void;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthlyCalendar({ items, dailyGoal, selectedDate, onSelectDate }: MonthlyCalendarProps) {
  const initial = new Date(selectedDate || Date.now());
  const [cursor, setCursor] = useState({ year: initial.getFullYear(), month: initial.getMonth() });
  const cells = buildMonthCalendar(cursor.year, cursor.month, items);
  const byDate = groupItemsByDate(items);
  const monthLabel = new Date(cursor.year, cursor.month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function shiftMonth(delta: number) {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
  }

  return (
    <section className="fcc-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-ink">{monthLabel}</h2>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month" className="rounded border border-line p-1.5 text-ink-muted hover:text-ink">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month" className="rounded border border-line p-1.5 text-ink-muted hover:text-ink">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-ink-muted">
        {WEEKDAYS.map((d) => <span key={d}>{d}</span>)}
      </div>

      <div className="grid grid-cols-7 gap-1.5">
        {cells.map((cell, idx) => {
          if (!cell) return <div key={`empty-${idx}`} />;
          const count = cell.items.length;
          const metGoal = count >= dailyGoal;
          const isSelected = selectedDate === cell.dateKey;
          return (
            <button
              key={cell.dateKey}
              type="button"
              onClick={() => onSelectDate(cell.dateKey)}
              className={`flex flex-col items-center justify-center rounded border py-2 text-xs transition ${
                isSelected
                  ? "border-link bg-gold text-white font-bold"
                  : metGoal
                    ? "border-success bg-success-bg text-ink font-bold"
                    : count > 0
                      ? "border-gold/50 bg-gold/15 text-ink font-semibold"
                      : "border-line bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              <span>{cell.day}</span>
              <span className="text-[10px] opacity-80">{count > 0 ? `${count}✓` : "·"}</span>
            </button>
          );
        })}
      </div>

      <DayActivityPanel dateKey={selectedDate} items={byDate[selectedDate] ?? []} />
    </section>
  );
}
