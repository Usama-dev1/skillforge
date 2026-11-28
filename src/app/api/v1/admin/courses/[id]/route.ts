import { coursePatchSchema } from "@/features/admin/schemas/adminSchemas";
import {
  deleteAdminCourse,
  getAdminCourse,
  updateAdminCourse,
} from "@/features/admin/services/adminCourseService";
import { requireAdminUser } from "@/lib/api/auth";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

export const GET = apiHandler(async (_req, ctx) => {
  await requireAdminUser();
  const { id } = await ctx.params;
  const course = await getAdminCourse(String(id));
  return ok(course);
});

export const PATCH = apiHandler(async (request: Request, ctx) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const { id } = await ctx.params;
  const input = await parseBody(coursePatchSchema, request);
  const updated = await updateAdminCourse(String(id), input);
  return ok(updated);
});

export const DELETE = apiHandler(async (_req, ctx) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const { id } = await ctx.params;
  const res = await deleteAdminCourse(String(id));
  return ok(res);
});
