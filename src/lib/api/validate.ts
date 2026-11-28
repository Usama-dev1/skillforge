import type { z } from "zod";
import { AppError } from "./errors";

// WHY: every route gets the same JSON + Zod handling, so malformed bodies always
// become a 400 VALIDATION_ERROR instead of an unhandled exception.
export async function parseBody<S extends z.ZodTypeAny>(
  schema: S,
  request: Request,
): Promise<z.output<S>> {
  let raw: unknown;

  try {
    raw = await request.json();
  } catch {
    throw new AppError(400, "VALIDATION_ERROR", "Request body must be valid JSON");
  }

  const result = schema.safeParse(raw);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    throw new AppError(400, "VALIDATION_ERROR", firstIssue?.message ?? "Invalid request data");
  }

  return result.data;
}
