import { itemPatchSchema } from "@/features/admin/schemas/adminSchemas";
import {
  deleteAdminItem,
  getAdminItem,
  updateAdminItem,
} from "@/features/admin/services/adminItemService";
import { requireAdminUser } from "@/lib/api/auth";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

export const GET = apiHandler(async (_req, ctx) => {
  await requireAdminUser();
  const { id } = await ctx.params;
  const item = await getAdminItem(String(id));
  return ok(item);
});

export const PATCH = apiHandler(async (request: Request, ctx) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const { id } = await ctx.params;
  const input = await parseBody(itemPatchSchema, request);
  const updated = await updateAdminItem(String(id), input);
  return ok(updated);
});

export const DELETE = apiHandler(async (_req, ctx) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const { id } = await ctx.params;
  const res = await deleteAdminItem(String(id));
  return ok(res);
});
