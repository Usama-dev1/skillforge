import { z } from "zod";

export const quizSubmissionSchema = z.object({
  courseSlug: z.string().min(1),
  blockSlug: z.string().min(1),
  quizSlug: z.string().min(1),
  answers: z.record(z.string(), z.number().int().min(0)),
});

export type QuizSubmissionInput = z.infer<typeof quizSubmissionSchema>;
