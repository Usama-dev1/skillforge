"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { StepNavItem } from "../types";

type WorkspaceHeaderProps = {
  courseSlug: string;
  blockSlug: string;
  currentSlug: string;
  title: string;
  files: string[];
  modifiedFiles: string[];
  activeFile: string;
  onSelectFile: (file: string) => void;
  rightPane: "preview" | "console";
  onSelectRightPane: (pane: "preview" | "console") => void;
  consoleErrorCount: number;
  blockSteps: StepNavItem[];
};

export function WorkspaceHeader({
  courseSlug,
  blockSlug,
  currentSlug,
  title,
  files,
  modifiedFiles,
  activeFile,
  onSelectFile,
  rightPane,
  onSelectRightPane,
  consoleErrorCount,
  blockSteps,
}: WorkspaceHeaderProps) {
  const router = useRouter();
  const currentIdx = blockSteps.findIndex((s) => s.slug === currentSlug);
  const prevStep = currentIdx > 0 ? blockSteps[currentIdx - 1] : null;
  const nextStep = currentIdx >= 0 && currentIdx < blockSteps.length - 1 ? blockSteps[currentIdx + 1] : null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-ink-muted">
          <Link href="/learn" className="hover:text-link">Learn</Link>
          <span>/</span>
          <Link href={`/learn#${courseSlug}`} className="hidden sm:inline hover:text-link">{courseSlug}</Link>
          <span className="hidden sm:inline">/</span>
          <span className="truncate font-bold text-ink">{title}</span>
        </nav>

        {blockSteps.length > 1 && (
          <div className="flex items-center gap-1">
            {prevStep && (
              <Link href={`/learn/${courseSlug}/${blockSlug}/${prevStep.slug}`} className="rounded border border-line p-1 text-ink-muted hover:text-ink" title="Previous step">
                <ChevronLeft className="h-3.5 w-3.5" />
              </Link>
            )}
            <select
              aria-label="Jump to step"
              value={currentSlug}
              onChange={(e) => router.push(`/learn/${courseSlug}/${blockSlug}/${e.target.value}`)}
              className="rounded border border-line bg-surface-secondary px-2 py-1 text-xs font-semibold text-ink"
            >
              {blockSteps.map((step) => (
                <option key={step.slug} value={step.slug}>Step {step.order}: {step.title}</option>
              ))}
            </select>
            {nextStep && (
              <Link href={`/learn/${courseSlug}/${blockSlug}/${nextStep.slug}`} className="rounded border border-line p-1 text-ink-muted hover:text-ink" title="Next step">
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex overflow-hidden rounded border border-line">
          {files.map((file) => (
            <button
              key={file}
              type="button"
              onClick={() => onSelectFile(file)}
              className={`px-2.5 py-1 font-mono ${activeFile === file ? "bg-surface-tertiary font-bold text-ink" : "bg-surface text-ink-muted hover:text-ink"}`}
            >
              {file}{modifiedFiles.includes(file) ? " *" : ""}
            </button>
          ))}
        </div>

        <div className="flex overflow-hidden rounded border border-line">
          <button type="button" onClick={() => onSelectRightPane("preview")} className={`px-2.5 py-1 ${rightPane === "preview" ? "bg-surface-tertiary font-bold text-ink" : "bg-surface text-ink-muted hover:text-ink"}`}>
            Preview
          </button>
          <button type="button" onClick={() => onSelectRightPane("console")} className={`px-2.5 py-1 ${rightPane === "console" ? "bg-surface-tertiary font-bold text-ink" : "bg-surface text-ink-muted hover:text-ink"}`}>
            Console{consoleErrorCount > 0 ? ` (${consoleErrorCount})` : ""}
          </button>
        </div>
      </div>
    </div>
  );
}
