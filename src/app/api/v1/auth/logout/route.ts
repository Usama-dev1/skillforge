import { clearSessionCookie } from "@/lib/api/auth";
import { apiHandler } from "@/lib/api/handler";
import { ok } from "@/lib/api/response";

export const POST = apiHandler(async () => {
  await clearSessionCookie();
  return ok({ loggedOut: true });
});
