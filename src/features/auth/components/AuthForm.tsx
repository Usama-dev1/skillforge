"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginSchema, signupSchema } from "../schemas/authSchemas";
import { useLogin, useSignup } from "../hooks/useAuth";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const login = useLogin();
  const signup = useSignup();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);

  const isPending = login.isPending || signup.isPending;
  const serverError = login.error?.message ?? signup.error?.message;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFieldError(null);

    if (mode === "signup") {
      const parsed = signupSchema.safeParse({ name, email, password });
      if (!parsed.success) {
        setFieldError(parsed.error.issues[0]?.message ?? "Invalid input");
        return;
      }
      signup.mutate(parsed.data, { onSuccess: () => router.push("/learn") });
      return;
    }

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    login.mutate(parsed.data, { onSuccess: () => router.push("/learn") });
  }

  return (
    <div className="mx-auto max-w-md py-12 px-4">
      <div className="fcc-card p-6 space-y-5">
        <h1 className="text-2xl font-black text-ink text-center">
          {mode === "login" ? "Sign in to Learning Project" : "Create your free account"}
        </h1>

        {(fieldError || serverError) && (
          <p className="rounded border border-danger bg-danger/10 p-3 text-sm text-danger">
            {fieldError ?? serverError}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-ink">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="fcc-btn-primary w-full py-2.5 text-sm font-bold disabled:opacity-50"
          >
            {isPending ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
          </button>
        </form>

        <p className="text-center text-sm text-ink-muted">
          {mode === "login" ? (
            <>
              New here?{" "}
              <Link href="/signup" className="text-link hover:underline">
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link href="/login" className="text-link hover:underline">
                Sign in
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
