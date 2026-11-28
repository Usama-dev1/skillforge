import "server-only";

import { AppError } from "@/lib/api/errors";
import { getPrisma } from "@/lib/db";
import type { BlockCreateInput, CourseCreateInput } from "../schemas/adminSchemas";

export async function listAdminCourses() {
  return getPrisma().course.findMany({
    orderBy: { order: "asc" },
    include: {
      blocks: {
        orderBy: { order: "asc" },
        include: {
          items: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
              type: true,
              order: true,
              difficulty: true,
              estimatedMinutes: true,
              status: true,
            },
          },
        },
      },
    },
  });
}

export async function getAdminCourse(id: string) {
  const course = await getPrisma().course.findUnique({
    where: { id },
    include: {
      blocks: {
        orderBy: { order: "asc" },
        include: {
          items: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
              type: true,
              order: true,
              difficulty: true,
              estimatedMinutes: true,
              status: true,
            },
          },
        },
      },
    },
  });
  if (!course) throw new AppError(404, "NOT_FOUND", "Course not found");
  return course;
}

export async function createAdminCourse(input: CourseCreateInput) {
  const existing = await getPrisma().course.findUnique({
    where: { slug: input.slug },
    select: { id: true },
  });
  if (existing) throw new AppError(409, "CONFLICT", "Course slug already exists");

  return getPrisma().course.create({ data: input });
}

export async function updateAdminCourse(id: string, input: Partial<CourseCreateInput>) {
  await getAdminCourse(id);
  return getPrisma().course.update({ where: { id }, data: input });
}

export async function deleteAdminCourse(id: string) {
  await getAdminCourse(id);
  await getPrisma().course.delete({ where: { id } });
  return { deleted: true, id };
}

export async function createAdminBlock(input: BlockCreateInput) {
  await getAdminCourse(input.courseId);
  return getPrisma().block.create({ data: input });
}

export async function updateAdminBlock(
  id: string,
  input: Partial<Omit<BlockCreateInput, "courseId">>,
) {
  const existing = await getPrisma().block.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw new AppError(404, "NOT_FOUND", "Block not found");
  return getPrisma().block.update({ where: { id }, data: input });
}

export async function deleteAdminBlock(id: string) {
  const existing = await getPrisma().block.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw new AppError(404, "NOT_FOUND", "Block not found");
  await getPrisma().block.delete({ where: { id } });
  return { deleted: true, id };
}
