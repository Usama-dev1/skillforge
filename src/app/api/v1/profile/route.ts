import { getSessionUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";
import { updateProfileSchema } from "@/features/progress/schemas/progressSchemas";
import { updateUserProfile } from "@/features/progress/services/progressService";

export const PATCH = apiHandler(async (request: Request) => {
  const user = await getSessionUser();
  const input = await parseBody(updateProfileSchema, request);
  const updated = await updateUserProfile(user.id, input);
  return ok(updated);
});
