import { getPublishedCurriculumTree } from "@/features/curriculum/services/curriculumRepo";
import { CurriculumMap } from "@/features/curriculum/components/CurriculumMap";

export const dynamic = "force-dynamic";

// WHY: /learn reads published courses on the server (DB or `.md` fallback) and
// overlays completion checkmarks on the client via useMergedProgress.
export default async function LearnPage() {
  const tree = await getPublishedCurriculumTree();

  return (
    <div className="min-h-screen bg-surface">
      <CurriculumMap tree={tree} />
    </div>
  );
}
