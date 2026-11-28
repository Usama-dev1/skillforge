import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const GET = apiHandler(async () => {
  return ok({ status: "ok", timestamp: new Date().toISOString() });
});
