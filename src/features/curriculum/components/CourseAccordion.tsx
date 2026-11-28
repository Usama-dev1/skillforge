"use client";

import { BookOpen, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import type { BlockSummary, CourseSummary } from "../types";
import { BlockCard } from "./BlockCard";
import { LearningMarkdown } from "./LearningMarkdown";

type CourseAccordionProps = {
  course: CourseSummary;
  completedItemIds?: string[];
  onPreviewBlock?: (block: BlockSummary) => void;
};

export function CourseAccordion({ course, completedItemIds = [], onPreviewBlock }: CourseAccordionProps) {
  const [open, setOpen] = useState(course.order === 1);
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === `#${course.slug}`) {
      setOpen(true);
    }
  }, [course.slug]);

  const totalSteps = course.blocks.reduce((sum, block) => sum + block.items.length, 0);
  const completedCount = course.blocks.reduce(
    (sum, block) => sum + block.items.filter((item) => completedItemIds.includes(item.id)).length,
    0,
  );
  const pct = totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100);
  const hasGuide =
    Boolean(course.guideMarkdown?.trim()) ||
    course.diagrams.length > 0 ||
    course.charts.length > 0 ||
    course.examples.length > 0;

  return (
    <article id={course.slug} className="mb-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left rounded-lg border border-line bg-surface-secondary hover:bg-surface-tertiary transition"
      >
        <div className="flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-ink">{course.title}</h2>
            <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[11px] font-bold capitalize text-ink-muted">
              {course.difficulty} · {course.estimatedMinutes}m
            </span>
          </div>
          <p className="text-sm text-ink-muted">{course.summary}</p>
          <div className="h-1.5 max-w-xs overflow-hidden rounded-full bg-surface-tertiary">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-bold text-ink">{completedCount} / {totalSteps}</span>
          <ChevronDown className={`h-5 w-5 text-ink-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </div>
      </button>

      {open && (
        <div className="mt-3 space-y-3 border-l-2 border-line pl-4">
          {hasGuide && (
            <div className="rounded-lg border border-line bg-surface-secondary">
              <button
                type="button"
                onClick={() => setShowGuide((g) => !g)}
                aria-expanded={showGuide}
                className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-bold text-link"
              >
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Course Guide: Diagrams, Charts & Examples
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showGuide ? "rotate-180" : ""}`} />
              </button>
              {showGuide && (
                <div className="border-t border-line p-4">
                  <LearningMarkdown markdown={course.guideMarkdown} diagrams={course.diagrams} charts={course.charts} examples={course.examples} />
                </div>
              )}
            </div>
          )}

          {course.blocks.map((block) => (
            <BlockCard
              key={block.slug}
              courseSlug={course.slug}
              block={block}
              completedItemIds={completedItemIds}
              onPreview={onPreviewBlock ? () => onPreviewBlock(block) : undefined}
            />
          ))}
        </div>
      )}
    </article>
  );
}
