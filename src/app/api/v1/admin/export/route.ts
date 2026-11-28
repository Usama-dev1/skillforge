import { exportAllCurriculumMarkdown } from "@/features/admin/services/adminItemService";
import { requireAdminUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async () => {
  await requireAdminUser();
  const courses = await exportAllCurriculumMarkdown();
  return ok({ exportedAt: new Date().toISOString(), courses });
});
