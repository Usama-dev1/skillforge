import { z } from "zod";

export const checkPracticeSchema = z.object({
  courseSlug: z.string().min(1),
  blockSlug: z.string().min(1),
  practiceSlug: z.string().min(1),
  drillId: z.string().min(1),
  answer: z.string().trim().min(1, "Enter your predicted output"),
});

export type CheckPracticeInput = z.infer<typeof checkPracticeSchema>;
