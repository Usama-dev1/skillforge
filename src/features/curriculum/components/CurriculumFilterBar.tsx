"use client";

import { LayoutGrid, List, Search } from "lucide-react";
import type { CourseSummary, ItemType } from "../types";

export type CurriculumFilters = {
  query: string;
  type: "all" | ItemType;
  difficulty: "all" | "beginner" | "intermediate" | "advanced";
  courseSlug: string;
  hideCompleted: boolean;
  viewMode: "courses" | "catalog";
};

type CurriculumFilterBarProps = {
  filters: CurriculumFilters;
  courses: CourseSummary[];
  onChange: (next: CurriculumFilters) => void;
};

const types: ("all" | ItemType)[] = ["all", "workshop", "lab", "quiz", "practice"];

export function CurriculumFilterBar({ filters, courses, onChange }: CurriculumFilterBarProps) {
  return (
    <div className="mb-6 space-y-3 rounded-xl border border-line bg-surface-secondary p-3.5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            aria-label="Filter curriculum"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search courses, workshops, labs, quizzes, practice..."
            className="w-full rounded-lg border border-line bg-surface py-1.5 pl-9 pr-3 text-xs text-ink placeholder:text-ink-muted"
          />
        </div>

        <div className="flex items-center rounded-lg border border-line bg-surface p-0.5 text-xs font-bold" role="group" aria-label="View mode">
          <button
            type="button"
            onClick={() => onChange({ ...filters, viewMode: "courses" })}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 transition ${filters.viewMode === "courses" ? "bg-gold text-white" : "text-ink-muted hover:text-ink"}`}
          >
            <List className="h-3.5 w-3.5" /> Courses
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...filters, viewMode: "catalog" })}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 transition ${filters.viewMode === "catalog" ? "bg-gold text-white" : "text-ink-muted hover:text-ink"}`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> All Blocks
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange({ ...filters, type: t })}
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize transition ${
                filters.type === t ? "bg-gold text-white" : "bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <select
            aria-label="Filter by course"
            value={filters.courseSlug}
            onChange={(e) => onChange({ ...filters, courseSlug: e.target.value })}
            className="max-w-[180px] rounded-lg border border-line bg-surface px-2.5 py-1 font-semibold text-ink"
          >
            <option value="all">All Courses ({courses.length})</option>
            {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
          </select>

          <select
            aria-label="Filter by difficulty"
            value={filters.difficulty}
            onChange={(e) => onChange({ ...filters, difficulty: e.target.value as CurriculumFilters["difficulty"] })}
            className="rounded-lg border border-line bg-surface px-2.5 py-1 font-semibold text-ink"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>

          <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-ink-muted">
            <input type="checkbox" checked={filters.hideCompleted} onChange={(e) => onChange({ ...filters, hideCompleted: e.target.checked })} className="accent-gold" />
            Hide completed
          </label>
        </div>
      </div>
    </div>
  );
}
