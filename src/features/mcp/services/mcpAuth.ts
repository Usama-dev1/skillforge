import "server-only";

import { createHash, timingSafeEqual } from "crypto";
import { AppError } from "@/lib/api/errors";

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

// WHY: hashing both tokens to fixed 32-byte digests before timingSafeEqual
// prevents attackers from guessing key length or characters via response timing.
export function verifyMcpBearerToken(request: Request): void {
  const configuredKey = process.env.MCP_API_KEY?.trim();
  if (!configuredKey || configuredKey.length < 16) {
    throw new AppError(
      503,
      "MCP_NOT_CONFIGURED",
      "MCP_API_KEY (16+ chars) must be set in .env before agents can connect",
    );
  }

  const authHeader = request.headers.get("authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) {
    throw new AppError(401, "UNAUTHORIZED", "Missing Authorization: Bearer <MCP_API_KEY> header");
  }

  const providedKey = authHeader.slice("Bearer ".length).trim();
  if (!providedKey) {
    throw new AppError(401, "UNAUTHORIZED", "Empty MCP Bearer token");
  }

  const isMatch = timingSafeEqual(sha256(providedKey), sha256(configuredKey));
  if (!isMatch) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid MCP API key");
  }
}
