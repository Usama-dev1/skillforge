import { z } from "zod";

export const saveProgressSchema = z.object({
  itemId: z.string().min(1),
  courseSlug: z.string().min(1),
  blockSlug: z.string().min(1),
  itemSlug: z.string().min(1).optional(),
  itemType: z.enum(["workshop", "lab", "quiz", "practice"]),
  score: z.number().int().min(0).max(100).optional(),
});

export const updateProfileSchema = z
  .object({
    name: z.string().trim().min(2).max(50).optional(),
    theme: z.enum(["dark", "light"]).optional(),
    dailyGoal: z.number().int().min(1).max(20).optional(),
    currentPassword: z.string().min(1).optional(),
    newPassword: z.string().min(8).max(72).optional(),
  })
  .refine(
    (data) => !data.newPassword || Boolean(data.currentPassword),
    { message: "Current password is required to set a new password", path: ["currentPassword"] },
  );

export type SaveProgressInput = z.infer<typeof saveProgressSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
