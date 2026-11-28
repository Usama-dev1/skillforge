import { getAdminOverviewStats } from "@/features/admin/services/adminStatsService";
import { requireAdminUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async () => {
  await requireAdminUser();
  const stats = await getAdminOverviewStats();
  return ok(stats);
});
