"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Eye } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { BlockSummary, CourseSummary } from "../types";
import type { PreviewTarget } from "./BlockPreviewModal";

export type CatalogEntry = {
  course: CourseSummary;
  block: BlockSummary;
};

type CurriculumCatalogGridProps = {
  entries: CatalogEntry[];
  completedIds: string[];
  onPreview: (target: PreviewTarget) => void;
};

const actionText: Record<string, string> = {
  workshop: "Start Workshop",
  lab: "Start Lab",
  quiz: "Take Quiz",
  practice: "Start Practice",
};

export function CurriculumCatalogGrid({
  entries,
  completedIds,
  onPreview,
}: CurriculumCatalogGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map(({ course, block }) => {
        const first = block.items[0];
        if (!first) return null;
        const done = block.items.filter((i) => completedIds.includes(i.id)).length;
        const pct = Math.round((done / Math.max(1, block.items.length)) * 100);
        const mins = block.items.reduce((sum, i) => sum + i.estimatedMinutes, 0);

        return (
          <article key={`${course.slug}-${block.slug}`} className="flex flex-col justify-between rounded-xl border border-line bg-surface-secondary p-4 shadow-sm transition hover:border-line-strong">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Badge kind={block.type}>{block.type}</Badge>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-muted tabular-nums">
                  <Clock className="h-3 w-3" /> {mins}m
                </span>
              </div>

              <div>
                <p className="truncate text-[11px] font-bold uppercase tracking-wide text-link">{course.title}</p>
                <h3 className="mt-0.5 text-base font-bold text-ink">{block.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-ink-muted">{block.summary}</p>
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-line pt-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-semibold text-ink-muted tabular-nums">
                  <span>{block.items.length} {block.items.length === 1 ? "item" : "steps"}</span>
                  <span className={pct === 100 ? "inline-flex items-center gap-1 font-bold text-success" : ""}>
                    {pct === 100 && <CheckCircle2 className="h-3 w-3" />}
                    {done} / {block.items.length} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
                  <div className="h-full rounded-full bg-success transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onPreview({ course, block })}
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink hover:bg-surface-tertiary"
                >
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
                <Link
                  href={`/learn/${course.slug}/${block.slug}/${first.slug}`}
                  className="fcc-btn-primary flex-1 inline-flex items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold"
                >
                  {actionText[block.type] ?? "Open"} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
