import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { CurriculumTree } from "../types";

type ContinueBannerProps = {
  tree: CurriculumTree;
  completedItemIds: string[];
};

function findNextIncomplete(tree: CurriculumTree, completedIds: string[]) {
  for (const course of tree) {
    for (const block of course.blocks) {
      const next = block.items.find((item) => !completedIds.includes(item.id));
      if (next) {
        return {
          courseTitle: course.title,
          blockTitle: block.title,
          itemTitle: next.title,
          href: `/learn/${course.slug}/${block.slug}/${next.slug}`,
        };
      }
    }
  }
  return null;
}

export function ContinueBanner({ tree, completedItemIds }: ContinueBannerProps) {
  const next = findNextIncomplete(tree, completedItemIds);
  if (!next) {
    return (
      <div className="fcc-card mb-6 flex items-center justify-between gap-4 border-success p-4">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-success" aria-hidden="true" />
          <p className="text-sm font-bold text-ink">All published items completed! Explore Practice drills to stay sharp.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fcc-card mb-6 flex flex-wrap items-center justify-between gap-4 p-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-link">
          {completedItemIds.length === 0 ? "Start Here" : "Continue Learning"} · {next.courseTitle}
        </p>
        <p className="mt-0.5 text-base font-bold text-ink">{next.itemTitle}</p>
        <p className="text-xs text-ink-muted">{next.blockTitle}</p>
      </div>
      <Link href={next.href} className="fcc-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold">
        {completedItemIds.length === 0 ? "Start First Lesson" : "Resume"}
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
