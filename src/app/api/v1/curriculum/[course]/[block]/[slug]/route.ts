import { getPublishedCurriculumItem } from "@/features/curriculum/services/curriculumRepo";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

function readParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export const GET = apiHandler(async (_request, context) => {
  const params = await context.params;
  const item = await getPublishedCurriculumItem(
    readParam(params.course),
    readParam(params.block),
    readParam(params.slug),
  );

  if (!item) {
    throw new AppError(404, "NOT_FOUND", "Curriculum item not found");
  }

  return ok(item);
});
