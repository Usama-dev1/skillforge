import { importCurriculumFromMarkdownFiles } from "@/features/admin/services/importMarkdownService";
import { requireAdminUser } from "@/lib/api/auth";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";

export const POST = apiHandler(async () => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-import:${admin.id}`, 10, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const summary = await importCurriculumFromMarkdownFiles();
  return ok(summary);
});
