import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const mcpStatusSchema = z.enum(["draft", "published"]);
export const mcpItemTypeSchema = z.enum(["workshop", "lab", "quiz", "practice"]);
export const mcpDifficultySchema = z.enum(["beginner", "intermediate", "advanced"]);

export const jsonRpcRequestSchema = z.object({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string(), z.number(), z.null()]).optional(),
  method: z.string().min(1),
  params: z.record(z.unknown()).optional(),
});

export const validateMarkdownInputSchema = z.object({
  markdown: z.string().min(10, "Markdown content is required"),
  expectedType: mcpItemTypeSchema.optional(),
});

export const mcpItemInputSchema = z.object({
  slug: z.string().regex(slugRegex, "Item slug must be lowercase kebab-case"),
  title: z.string().min(2).max(140),
  type: mcpItemTypeSchema,
  order: z.number().int().min(1).default(1),
  difficulty: mcpDifficultySchema.default("beginner"),
  estimatedMinutes: z.number().int().min(1).max(300).default(10),
  status: mcpStatusSchema.default("published"),
  markdown: z.string().min(10),
});

export const mcpBlockInputSchema = z.object({
  slug: z.string().regex(slugRegex, "Block slug must be lowercase kebab-case"),
  title: z.string().min(2).max(140),
  summary: z.string().min(2).max(500),
  type: mcpItemTypeSchema,
  order: z.number().int().min(1).default(1),
  status: mcpStatusSchema.default("published"),
  items: z.array(mcpItemInputSchema).min(1, "Each block needs at least one item"),
});

export const createFullCourseInputSchema = z.object({
  slug: z.string().regex(slugRegex, "Course slug must be lowercase kebab-case"),
  title: z.string().min(3).max(140),
  summary: z.string().min(10).max(500),
  icon: z.string().min(1).max(40).default("code"),
  difficulty: mcpDifficultySchema.default("beginner"),
  estimatedMinutes: z.number().int().min(10).max(10000).default(60),
  order: z.number().int().min(1).default(10),
  status: mcpStatusSchema.default("published"),
  markdown: z.string().default(""),
  blocks: z.array(mcpBlockInputSchema).min(1, "Course needs at least one block"),
});

export const upsertItemInputSchema = z.object({
  courseSlug: z.string().regex(slugRegex),
  blockSlug: z.string().regex(slugRegex),
  item: mcpItemInputSchema,
});

export const setCourseStatusInputSchema = z.object({
  courseSlug: z.string().regex(slugRegex),
  status: mcpStatusSchema,
});

export const deleteCourseInputSchema = z.object({
  courseSlug: z.string().regex(slugRegex),
});

export type CreateFullCourseInput = z.infer<typeof createFullCourseInputSchema>;
export type UpsertItemInput = z.infer<typeof upsertItemInputSchema>;
