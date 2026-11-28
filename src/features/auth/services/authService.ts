import "server-only";

import bcrypt from "bcryptjs";
import { AppError } from "@/lib/api/errors";
import { setSessionCookie } from "@/lib/api/auth";
import { getPrisma } from "@/lib/db";
import type { LoginInput, SignupInput } from "../schemas/authSchemas";

export type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  theme: string;
  dailyGoal: number;
};

export async function signupUser(input: SignupInput): Promise<PublicUser> {
  const prisma = getPrisma();
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
    select: { id: true },
  });

  if (existing) {
    throw new AppError(409, "CONFLICT", "Unable to create account");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      passwordHash,
    },
    select: { id: true, name: true, email: true, role: true, theme: true, dailyGoal: true },
  });

  await setSessionCookie(user.id);
  return user;
}

export async function loginUser(input: LoginInput): Promise<PublicUser> {
  const prisma = getPrisma();
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      theme: true,
      dailyGoal: true,
      passwordHash: true,
    },
  });

  // WHY: identical error messages for unknown email and wrong password prevent
  // attackers from enumerating which emails are registered.
  const valid = user ? await bcrypt.compare(input.password, user.passwordHash) : false;
  if (!user || !valid) {
    throw new AppError(401, "UNAUTHORIZED", "Invalid email or password");
  }

  await setSessionCookie(user.id);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    theme: user.theme,
    dailyGoal: user.dailyGoal,
  };
}
