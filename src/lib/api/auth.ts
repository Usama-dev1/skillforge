import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { AppError } from "@/lib/api/errors";
import { getPrisma } from "@/lib/db";
import { getEnv } from "@/lib/env";

export const SESSION_COOKIE_NAME = "lp_session";

function getSecretKey(): Uint8Array {
  return new TextEncoder().encode(getEnv().JWT_SECRET);
}

export async function signSessionToken(userId: string): Promise<string> {
  return new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string): Promise<void> {
  const token = await signSessionToken(userId);
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE_NAME);
}

// WHY: every protected route reads the user ID strictly from the verified
// HTTP-only cookie, never from client-supplied request bodies or query params.
export async function getSessionUser() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    throw new AppError(401, "UNAUTHORIZED", "Authentication required");
  }

  const userId = await verifySessionToken(token);
  if (!userId) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid or expired session");
  }

  const user = await getPrisma().user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, theme: true, dailyGoal: true, createdAt: true },
  });

  if (!user) {
    throw new AppError(401, "UNAUTHORIZED", "Session user not found");
  }

  return user;
}

// WHY: admin mutations check the database role from the verified session cookie,
// never trusting client headers or payloads.
export async function requireAdminUser() {
  const user = await getSessionUser();
  if (user.role !== "admin") {
    throw new AppError(403, "FORBIDDEN", "Admin access required");
  }
  return user;
}
