import { z } from "zod";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const courseCreateSchema = z.object({
  slug: z.string().trim().regex(slugPattern, "Slug must be lowercase kebab-case"),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(5).max(400),
  icon: z.string().trim().min(1).default("code"),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  estimatedMinutes: z.number().int().positive().max(2000).default(60),
  order: z.number().int().positive().default(1),
  status: z.enum(["draft", "published"]).default("published"),
  markdown: z.string().default(""),
});

export const coursePatchSchema = courseCreateSchema.partial();

export const blockCreateSchema = z.object({
  courseId: z.string().min(1),
  slug: z.string().trim().regex(slugPattern, "Slug must be lowercase kebab-case"),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(5).max(400),
  type: z.enum(["workshop", "lab", "quiz", "practice"]),
  order: z.number().int().positive().default(1),
  status: z.enum(["draft", "published"]).default("published"),
});

export const blockPatchSchema = blockCreateSchema.omit({ courseId: true }).partial();

export const itemCreateSchema = z.object({
  blockId: z.string().min(1),
  slug: z.string().trim().regex(slugPattern, "Slug must be lowercase kebab-case"),
  title: z.string().trim().min(2).max(120),
  type: z.enum(["workshop", "lab", "quiz", "practice"]),
  order: z.number().int().positive().default(1),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  estimatedMinutes: z.number().int().positive().max(600).default(10),
  status: z.enum(["draft", "published"]).default("published"),
  markdown: z.string().min(10, "Markdown content is required"),
});

export const itemPatchSchema = itemCreateSchema.omit({ blockId: true }).partial();

export type CourseCreateInput = z.infer<typeof courseCreateSchema>;
export type BlockCreateInput = z.infer<typeof blockCreateSchema>;
export type ItemCreateInput = z.infer<typeof itemCreateSchema>;
