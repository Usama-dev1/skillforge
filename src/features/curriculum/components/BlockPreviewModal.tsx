"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, X } from "lucide-react";
import { useEffect } from "react";
import { Badge } from "@/components/ui/Badge";
import type { BlockSummary, CourseSummary } from "../types";
import { LearningMarkdown } from "./LearningMarkdown";

export type PreviewTarget = {
  course: CourseSummary;
  block: BlockSummary;
};

type BlockPreviewModalProps = {
  target: PreviewTarget | null;
  completedIds: string[];
  onClose: () => void;
};

export function BlockPreviewModal({ target, completedIds, onClose }: BlockPreviewModalProps) {
  useEffect(() => {
    if (!target) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, target]);

  if (!target) return null;
  const { course, block } = target;
  const firstItem = block.items[0];
  const completedCount = block.items.filter((i) => completedIds.includes(i.id)).length;
  const totalMinutes = block.items.reduce((sum, i) => sum + i.estimatedMinutes, 0);

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="preview-title" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-xl border border-line bg-surface-secondary p-6 shadow-xl space-y-5">
        <header className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge kind={block.type}>{block.type}</Badge>
              <span className="text-xs font-semibold text-ink-muted">{course.title}</span>
              <span className="inline-flex items-center gap-1 text-xs text-ink-muted tabular-nums">
                <Clock className="h-3 w-3" /> {totalMinutes}m
              </span>
            </div>
            <h2 id="preview-title" className="text-xl font-black text-ink">{block.title}</h2>
            <p className="text-sm text-ink-muted">{block.summary}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close preview" className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-ink">
            <X className="h-4 w-4" />
          </button>
        </header>

        <section className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
            <span>Included Items ({block.items.length})</span>
            <span className="tabular-nums">{completedCount} / {block.items.length} completed</span>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
            {block.items.map((item) => {
              const done = completedIds.includes(item.id);
              return (
                <li key={item.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${done ? "text-success" : "text-line-strong"}`} />
                    <span className="truncate font-semibold text-ink">{item.order}. {item.title}</span>
                  </div>
                  <Link href={`/learn/${course.slug}/${block.slug}/${item.slug}`} onClick={onClose} className="shrink-0 font-bold text-link hover:underline">
                    Open
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {(course.diagrams.length > 0 || course.charts.length > 0) && (
          <section className="space-y-2 border-t border-line pt-4">
            <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">Course Reference Visuals</p>
            <LearningMarkdown diagrams={course.diagrams.slice(0, 1)} charts={course.charts.slice(0, 1)} />
          </section>
        )}

        <footer className="flex items-center justify-end gap-2 border-t border-line pt-4">
          <button type="button" onClick={onClose} className="rounded-lg border border-line bg-surface px-4 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
            Close
          </button>
          {firstItem && (
            <Link href={`/learn/${course.slug}/${block.slug}/${firstItem.slug}`} onClick={onClose} className="fcc-btn-primary inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-xs font-bold">
              Start {block.type} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
}
