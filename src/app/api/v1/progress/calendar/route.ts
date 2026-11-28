import { getTrackerSnapshot } from "@/features/tracker/services/trackerService";
import { getSessionUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async () => {
  const user = await getSessionUser();
  const snapshot = await getTrackerSnapshot(user.id, user.dailyGoal ?? 3);
  return ok(snapshot);
});
