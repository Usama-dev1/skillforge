import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";
import { quizSubmissionSchema } from "@/features/quiz/schemas/quizSchemas";
import { gradeQuiz } from "@/features/quiz/services/gradeQuizService";

export const POST = apiHandler(async (request: Request) => {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`quiz-grade:${ip}`, 20, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const input = await parseBody(quizSubmissionSchema, request);
  const result = await gradeQuiz(input);
  return ok(result);
});
