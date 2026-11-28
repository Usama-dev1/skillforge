import { courseCreateSchema } from "@/features/admin/schemas/adminSchemas";
import { createAdminCourse, listAdminCourses } from "@/features/admin/services/adminCourseService";
import { requireAdminUser } from "@/lib/api/auth";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

export const GET = apiHandler(async () => {
  await requireAdminUser();
  const courses = await listAdminCourses();
  return ok({ courses });
});

export const POST = apiHandler(async (request: Request) => {
  const admin = await requireAdminUser();
  if (!checkRateLimit(`admin-write:${admin.id}`, 60, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const input = await parseBody(courseCreateSchema, request);
  const created = await createAdminCourse(input);
  return ok(created, 201);
});
