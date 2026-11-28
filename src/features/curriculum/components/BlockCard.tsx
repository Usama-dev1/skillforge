import Link from "next/link";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { BlockSummary } from "../types";
import { StepGrid } from "./StepGrid";

type BlockCardProps = {
  courseSlug: string;
  block: BlockSummary;
  completedItemIds?: string[];
  onPreview?: () => void;
};

const ctaLabels: Record<string, string> = {
  quiz: "Take Quiz",
  lab: "Start Lab",
  practice: "Start Practice",
};

// WHY: labs, quizzes, and practice blocks show direct action buttons while
// workshops display numbered step squares matching the curriculum map pattern.
export function BlockCard({ courseSlug, block, completedItemIds = [], onPreview }: BlockCardProps) {
  const completedCount = block.items.filter((item) => completedItemIds.includes(item.id)).length;
  const pct = block.items.length === 0 ? 0 : Math.round((completedCount / block.items.length) * 100);
  const firstItem = block.items[0];
  if (!firstItem) return null;

  return (
    <article className="fcc-card p-4 space-y-2.5">
      <header className="flex items-center justify-between gap-2">
        <Badge kind={block.type}>{block.type}</Badge>
        <div className="flex items-center gap-2">
          {onPreview && (
            <button
              type="button"
              onClick={onPreview}
              className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-bold text-ink-muted hover:border-link hover:text-ink"
            >
              <Eye className="h-3 w-3" /> Preview
            </button>
          )}
          <span className="text-xs font-semibold tabular-nums text-ink-muted">
            {completedCount} / {block.items.length} ({pct}%)
          </span>
        </div>
      </header>

      <div>
        <h3 className="font-bold text-ink">{block.title}</h3>
        <p className="mt-0.5 text-sm text-ink-muted">{block.summary}</p>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
        <div className="h-full rounded-full bg-success transition-all" style={{ width: `${pct}%` }} />
      </div>

      {block.type === "workshop" ? (
        <StepGrid steps={block.items} completedItemIds={completedItemIds} courseSlug={courseSlug} blockSlug={block.slug} />
      ) : (
        <div className="flex items-center gap-3 pt-1">
          <Link
            href={`/learn/${courseSlug}/${block.slug}/${firstItem.slug}`}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              block.type === "quiz"
                ? "border border-gold-border bg-gold text-white hover:brightness-95"
                : "border border-line bg-surface-tertiary text-ink hover:border-link"
            }`}
          >
            {ctaLabels[block.type] ?? "Open"}
          </Link>
          {completedCount > 0 && <span className="text-xs font-bold text-success">Completed ✓</span>}
        </div>
      )}
    </article>
  );
}
