import Link from "next/link";
import type { ItemSummary } from "../types";

type StepGridProps = {
  steps: ItemSummary[];
  completedItemIds: string[];
  courseSlug: string;
  blockSlug: string;
};

// WHY: workshops are step-by-step, so each step is a numbered square that links
// directly to its page. Completed steps turn green with a checkmark.
export function StepGrid({ steps, completedItemIds, courseSlug, blockSlug }: StepGridProps) {
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {steps.map((step) => {
        const completed = completedItemIds.includes(step.id);
        return (
          <Link
            key={step.slug}
            href={`/learn/${courseSlug}/${blockSlug}/${step.slug}`}
            className={`w-8 h-8 rounded border flex items-center justify-center text-xs font-bold transition ${
              completed
                ? "border-success bg-success text-slate-950"
                : "border-line text-ink-muted hover:border-link"
            }`}
            title={step.title}
            aria-label={`Step ${step.order}: ${step.title}${completed ? ", completed" : ""}`}
          >
            {completed ? "✓" : step.order}
          </Link>
        );
      })}
    </div>
  );
}