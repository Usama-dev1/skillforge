import type { CurriculumSearchResult, CurriculumTree } from "../types";

function flattenTree(tree: CurriculumTree): CurriculumSearchResult[] {
  return tree.flatMap((course) =>
    course.blocks.flatMap((block) =>
      block.items.map((item) => ({
        courseSlug: course.slug,
        courseTitle: course.title,
        blockSlug: block.slug,
        blockTitle: block.title,
        itemSlug: item.slug,
        itemTitle: item.title,
        type: item.type,
      })),
    ),
  );
}

// WHY: search is a pure function over the already-parsed tree, so it is cheap to
// unit test and never touches the filesystem or database.
export function searchCurriculum(
  tree: CurriculumTree,
  query: string,
  limit = 12,
): CurriculumSearchResult[] {
  const term = query.trim().toLowerCase();
  if (!term) return [];

  return flattenTree(tree)
    .filter(
      (entry) =>
        entry.courseTitle.toLowerCase().includes(term) ||
        entry.blockTitle.toLowerCase().includes(term) ||
        entry.itemTitle.toLowerCase().includes(term),
    )
    .slice(0, limit);
}
