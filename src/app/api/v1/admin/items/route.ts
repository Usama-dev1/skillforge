import { itemCreateSchema } from "@/features/admin/schemas/adminSchemas";
import { createAdminItem, listAdminItems } from "@/features/admin/services/adminItemService";
import { requireAdminUser } from "@/lib/api/auth";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

export const GET = apiHandler(async (request: Request) => {
  await requireAdminUser();
  const blockId = new URL(request.url).searchParams.get("blockId") ?? undefined;
  const items = await listAdminItems(blockId);
  return ok({ items });
});

export const POST = apiHandler(async (request: Request) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const input = await parseBody(itemCreateSchema, request);
  const created = await createAdminItem(input);
  return ok(created, 201);
});
