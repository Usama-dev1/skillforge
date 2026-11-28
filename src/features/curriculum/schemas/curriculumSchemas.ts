import { z } from "zod";

const sharedMeta = {
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  estimatedMinutes: z.number().int().positive().default(10),
  tags: z.array(z.string()).default([]),
};

// WHY: every `.md` frontmatter block is validated before it reaches the UI, so a
// typo in content fails with a clear error instead of a broken page.
export const courseFrontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  order: z.number().int().positive(),
  icon: z.string().min(1),
  summary: z.string().min(1),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  estimatedMinutes: z.number().int().positive().default(60),
});

export const blockFrontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  type: z.enum(["workshop", "lab", "quiz", "practice"]),
  order: z.number().int().positive(),
  summary: z.string().min(1),
});

export const challengeFrontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  type: z.enum(["workshop", "lab"]),
  order: z.number().int().positive(),
  language: z.enum(["html", "css", "javascript"]),
  files: z.array(z.string()).min(1),
  ...sharedMeta,
});

export const quizFrontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  type: z.literal("quiz"),
  order: z.number().int().positive(),
  passingScore: z.number().min(1).max(100).default(80),
  ...sharedMeta,
});

export const practiceFrontmatterSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  type: z.literal("practice"),
  order: z.number().int().positive(),
  ...sharedMeta,
});

export type CourseFrontmatter = z.infer<typeof courseFrontmatterSchema>;
export type BlockFrontmatter = z.infer<typeof blockFrontmatterSchema>;
export type ChallengeFrontmatter = z.infer<typeof challengeFrontmatterSchema>;
export type QuizFrontmatter = z.infer<typeof quizFrontmatterSchema>;
export type PracticeFrontmatter = z.infer<typeof practiceFrontmatterSchema>;
