import { getSessionUser } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async () => {
  const user = await getSessionUser();
  return ok(user);
});
