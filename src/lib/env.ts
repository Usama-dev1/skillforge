import { z } from "zod";

const emptyToUndefined = (val: unknown) =>
  typeof val === "string" && val.trim() === "" ? undefined : val;

// WHY: schema lives in one place so a missing/typo'd required env var fails loudly,
// while optional/CLI-only vars (DIRECT_URL, MCP_API_KEY, etc.) tolerate empty strings.
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  DIRECT_URL: z.preprocess(emptyToUndefined, z.string().url().optional()),
  DATABASE_URL_TEST: z.preprocess(emptyToUndefined, z.string().url().optional()),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  NEXT_PUBLIC_APP_URL: z.preprocess(
    emptyToUndefined,
    z.string().url().default("http://localhost:3000"),
  ),
  MCP_API_KEY: z.preprocess(
    emptyToUndefined,
    z.string().min(16, "MCP_API_KEY must be at least 16 characters").optional(),
  ),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

export type Env = z.infer<typeof envSchema>;

let cachedEnv: Env | null = null;

// WHY: validation is lazy so `next build` works without secrets, but the first
// DB/auth call still fails fast if the environment is incomplete.
export function getEnv(): Env {
  if (cachedEnv) return cachedEnv;

  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid environment variables: ${details}`);
  }

  cachedEnv = result.data;
  return cachedEnv;
}
