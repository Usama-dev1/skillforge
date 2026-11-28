import "server-only";

import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";
import { getEnv } from "@/lib/env";

// WHY: Next.js hot reload re-imports modules; caching on globalThis prevents a
// new connection pool from being created on every edit.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getPrisma(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  // WHY: the Neon adapter uses Neon's serverless driver instead of a raw TCP pool,
  // which works in serverless deployments and keeps DATABASE_URL pooled.
  const adapter = new PrismaNeon({ connectionString: getEnv().DATABASE_URL });
  const client = new PrismaClient({ adapter });

  globalForPrisma.prisma = client;
  return client;
}
