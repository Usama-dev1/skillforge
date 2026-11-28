import { AppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { checkRateLimit } from "@/lib/api/rateLimit";
import { ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";
import { loginSchema } from "@/features/auth/schemas/authSchemas";
import { loginUser } from "@/features/auth/services/authService";

export const POST = apiHandler(async (request: Request) => {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!checkRateLimit(`auth-login:${ip}`, 10, 60_000).allowed) {
    throw new AppError(429, "RATE_LIMITED", "Too many requests");
  }
  const input = await parseBody(loginSchema, request);
  const user = await loginUser(input);
  return ok(user);
});
