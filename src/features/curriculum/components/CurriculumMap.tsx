"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Button } from "@/components/ui/Button";
import { useMergedProgress } from "@/features/progress/hooks/useMergedProgress";
import type { CurriculumTree } from "../types";
import { BlockPreviewModal, type PreviewTarget } from "./BlockPreviewModal";
import { ContinueBanner } from "./ContinueBanner";
import { CourseAccordion } from "./CourseAccordion";
import { CurriculumCatalogGrid, type CatalogEntry } from "./CurriculumCatalogGrid";
import { CurriculumFilterBar, type CurriculumFilters } from "./CurriculumFilterBar";
import { PaginationBar } from "./PaginationBar";

type CurriculumMapProps = {
  tree: CurriculumTree;
  completedItemIds?: string[];
};

export function CurriculumMap({ tree, completedItemIds }: CurriculumMapProps) {
  const { completedIds } = useMergedProgress();
  const activeIds = completedItemIds ?? completedIds;
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget | null>(null);
  const [filters, setFilters] = useState<CurriculumFilters>({
    query: "",
    type: "all",
    difficulty: "all",
    courseSlug: "all",
    hideCompleted: false,
    viewMode: "courses",
  });

  function updateFilters(next: CurriculumFilters) {
    setFilters(next);
    setPage(1);
  }

  const stats = useMemo(() => {
    const blocks = tree.flatMap((c) => c.blocks);
    const totalItems = blocks.reduce((s, b) => s + b.items.length, 0);
    return {
      courses: tree.length,
      workshops: blocks.filter((b) => b.type === "workshop").length,
      labs: blocks.filter((b) => b.type === "lab").length,
      quizzes: blocks.filter((b) => b.type === "quiz").length,
      practice: blocks.filter((b) => b.type === "practice").length,
      pct: totalItems === 0 ? 0 : Math.round((activeIds.length / totalItems) * 100),
    };
  }, [activeIds.length, tree]);

  const filteredTree = useMemo(() => {
    const term = filters.query.trim().toLowerCase();
    return tree
      .filter((c) => filters.courseSlug === "all" || c.slug === filters.courseSlug)
      .filter((c) => filters.difficulty === "all" || c.difficulty === filters.difficulty)
      .map((course) => ({
        ...course,
        blocks: course.blocks
          .filter((b) => filters.type === "all" || b.type === filters.type)
          .filter((b) => !filters.hideCompleted || b.items.some((i) => !activeIds.includes(i.id)))
          .filter((b) => !term || course.title.toLowerCase().includes(term) || b.title.toLowerCase().includes(term) || b.summary.toLowerCase().includes(term)),
      }))
      .filter((course) => course.blocks.length > 0);
  }, [activeIds, filters, tree]);

  const catalogEntries: CatalogEntry[] = useMemo(
    () => filteredTree.flatMap((course) => course.blocks.map((block) => ({ course, block }))),
    [filteredTree],
  );

  if (tree.length === 0) {
    return (
      <EmptyState
        title="No curriculum found"
        description="Add courses to content/curriculum/ or import them in Admin Studio."
        action={<Button variant="primary">Browse the curriculum</Button>}
      />
    );
  }

  const totalCount = filters.viewMode === "courses" ? filteredTree.length : catalogEntries.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;

  return (
    <div className="fcc-section">
      <div className="fcc-container">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-ink">Curriculum Map</h1>
            <p className="mt-1 text-sm text-ink-muted">Explore, preview, and practice across courses, workshops, labs, quizzes, and drills.</p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-bold tabular-nums">
            <span className="rounded-full border border-line bg-surface-secondary px-3 py-1 text-ink">{stats.courses} Courses</span>
            <span className="rounded-full border border-link/40 bg-surface-secondary px-3 py-1 text-link">{stats.workshops} Workshops</span>
            <span className="rounded-full border border-success/40 bg-surface-secondary px-3 py-1 text-success">{stats.labs} Labs</span>
            <span className="rounded-full border border-gold/40 bg-surface-secondary px-3 py-1 text-gold">{stats.quizzes} Quizzes</span>
            <span className="rounded-full border border-warning/40 bg-surface-secondary px-3 py-1 text-warning">{stats.practice} Practice</span>
          </div>
        </header>

        <ContinueBanner tree={tree} completedItemIds={activeIds} />
        <CurriculumFilterBar filters={filters} courses={tree} onChange={updateFilters} />

        {totalCount === 0 ? (
          <EmptyState title="No matching content" description="Adjust your search or filters above to see more courses and blocks." />
        ) : filters.viewMode === "courses" ? (
          <div className="space-y-4">
            {filteredTree.slice(startIdx, startIdx + pageSize).map((course) => (
              <CourseAccordion
                key={course.slug}
                course={course}
                completedItemIds={activeIds}
                onPreviewBlock={(block) => setPreviewTarget({ course, block })}
              />
            ))}
          </div>
        ) : (
          <CurriculumCatalogGrid
            entries={catalogEntries.slice(startIdx, startIdx + pageSize)}
            completedIds={activeIds}
            onPreview={setPreviewTarget}
          />
        )}

        <PaginationBar
          page={safePage}
          totalPages={totalPages}
          totalItems={totalCount}
          pageSize={pageSize}
          pageSizeOptions={[4, 6, 9, 12]}
          onPageChange={setPage}
          onPageSizeChange={(size) => { setPageSize(size); setPage(1); }}
        />

        <BlockPreviewModal target={previewTarget} completedIds={activeIds} onClose={() => setPreviewTarget(null)} />
      </div>
    </div>
  );
}
