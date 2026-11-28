import { checkPracticeSchema } from "@/features/practice/schemas/practiceSchemas";
import { checkPracticeDrill } from "@/features/practice/services/checkPracticeService";
import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

export const POST = apiHandler(async (request: Request) => {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`practice-check:${ip}`, 30, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const input = await parseBody(checkPracticeSchema, request);
  const result = await checkPracticeDrill(input);
  return ok(result);
});
