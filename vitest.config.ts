import path from "node:path";
import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => {
  // WHY: Vitest does not read Next.js env files on its own. loadEnv injects the
  // same DATABASE_URL_TEST/JWT_SECRET values the app uses into process.env.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    test: {
      environment: "node",
      setupFiles: ["./tests/setup.ts"],
      include: ["tests/**/*.test.{ts,tsx}"],
      env,
      clearMocks: true,
      restoreMocks: true,
    },
    resolve: {
      alias: {
        "@": path.resolve(process.cwd(), "src"),
        // WHY: `server-only` throws outside a React Server environment; tests
        // replace it with an empty module so services can be imported directly.
        "server-only": path.resolve(process.cwd(), "tests/mocks/serverOnly.ts"),
      },
    },
  };
});
