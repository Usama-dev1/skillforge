import { getPublishedCurriculumTree } from "@/features/curriculum/services/curriculumRepo";
import { searchCurriculum } from "@/features/curriculum/services/searchCurriculum";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async (request) => {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  const tree = await getPublishedCurriculumTree();

  if (!query.trim()) {
    return ok({ courses: tree });
  }

  return ok({ query, results: searchCurriculum(tree, query) });
});
