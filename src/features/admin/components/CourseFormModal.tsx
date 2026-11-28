"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { LearningMarkdown } from "@/features/curriculum/components/LearningMarkdown";
import {
  extractCharts,
  extractDiagrams,
  extractWorkedExamples,
  stripVisualFences,
} from "@/features/curriculum/services/parseLearningBlocks";
import type { AdminCourse } from "../hooks/useAdmin";

type CourseFormModalProps = {
  initial?: AdminCourse | null;
  onClose: () => void;
  onSave: (data: {
    slug: string;
    title: string;
    summary: string;
    icon: string;
    difficulty: "beginner" | "intermediate" | "advanced";
    estimatedMinutes: number;
    order: number;
    status: "draft" | "published";
    markdown: string;
  }) => Promise<unknown>;
  isPending: boolean;
  errorMessage?: string;
};

export function CourseFormModal({
  initial,
  onClose,
  onSave,
  isPending,
  errorMessage,
}: CourseFormModalProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">(
    (initial?.difficulty as "beginner" | "intermediate" | "advanced") ?? "beginner",
  );
  const [estimatedMinutes, setEstimatedMinutes] = useState(initial?.estimatedMinutes ?? 60);
  const [order, setOrder] = useState(initial?.order ?? 1);
  const [status, setStatus] = useState<"draft" | "published">(initial?.status ?? "published");
  const [markdown, setMarkdown] = useState(
    initial?.markdown ?? "## Overview\nDescribe what learners will build.\n",
  );
  const [preview, setPreview] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave({
      slug,
      title,
      summary,
      icon: initial?.icon ?? "code",
      difficulty,
      estimatedMinutes,
      order,
      status,
      markdown,
    });
    onClose();
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <form onSubmit={handleSubmit} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface-secondary p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-ink">{initial ? "Edit Course" : "Create Course"}</h2>
          <button type="button" onClick={onClose} className="rounded p-1 text-ink-muted hover:text-ink">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input placeholder="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} required className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" />
          <input placeholder="course-slug" value={slug} onChange={(e) => setSlug(e.target.value)} required className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm font-mono text-ink" />
        </div>

        <input placeholder="Short course summary" value={summary} onChange={(e) => setSummary(e.target.value)} required className="w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" />

        <div className="grid gap-3 sm:grid-cols-4">
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as "beginner" | "intermediate" | "advanced")} className="rounded border border-line bg-surface-tertiary px-2 py-2 text-sm text-ink">
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
          <input type="number" min={5} value={estimatedMinutes} onChange={(e) => setEstimatedMinutes(Number(e.target.value))} className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" aria-label="Estimated minutes" />
          <input type="number" min={1} value={order} onChange={(e) => setOrder(Number(e.target.value))} className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" aria-label="Order" />
          <select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className="rounded border border-line bg-surface-tertiary px-2 py-2 text-sm text-ink">
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-ink-muted">Course Guide Markdown (Diagrams, Charts, Examples)</span>
            <button type="button" onClick={() => setPreview((p) => !p)} className="text-xs font-bold text-link hover:underline">
              {preview ? "Edit Markdown" : "Preview Visuals"}
            </button>
          </div>
          {preview ? (
            <div className="rounded border border-line bg-surface p-4">
              <LearningMarkdown markdown={stripVisualFences(markdown)} diagrams={extractDiagrams(markdown)} charts={extractCharts(markdown)} examples={extractWorkedExamples(markdown)} />
            </div>
          ) : (
            <textarea rows={7} value={markdown} onChange={(e) => setMarkdown(e.target.value)} className="w-full rounded border border-line bg-surface-tertiary p-3 font-mono text-xs text-ink" />
          )}
        </div>

        {errorMessage && <p className="text-sm text-danger">{errorMessage}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded border border-line px-4 py-2 text-sm font-semibold text-ink">Cancel</button>
          <button type="submit" disabled={isPending} className="fcc-btn-primary px-5 py-2 text-sm font-bold">
            {isPending ? "Saving..." : "Save Course"}
          </button>
        </div>
      </form>
    </div>
  );
}
