import { getSessionUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";
import { saveProgressSchema } from "@/features/progress/schemas/progressSchemas";
import {
  getUserProgress,
  saveUserProgress,
} from "@/features/progress/services/progressService";

export const GET = apiHandler(async () => {
  const user = await getSessionUser();
  const progress = await getUserProgress(user.id);
  return ok(progress);
});

export const POST = apiHandler(async (request: Request) => {
  const user = await getSessionUser();
  const input = await parseBody(saveProgressSchema, request);
  const saved = await saveUserProgress(user.id, input);
  return ok(saved);
});
