"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";
import { useLogin, useLogout } from "@/features/auth/hooks/useAuth";
import { loginSchema } from "@/features/auth/schemas/authSchemas";

export function AdminLoginView() {
  const router = useRouter();
  const login = useLogin();
  const logout = useLogout();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter valid credentials");
      return;
    }

    login.mutate(parsed.data, {
      onSuccess: (user) => {
        if (user.role !== "admin") {
          logout.mutate();
          setError("This account does not have admin permissions.");
          return;
        }
        router.push("/admin");
      },
      onError: (err) => setError(err.message),
    });
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="fcc-card p-6 space-y-5">
        <div className="text-center space-y-1">
          <Shield className="mx-auto h-9 w-9 text-link" aria-hidden="true" />
          <h1 className="text-2xl font-black text-ink">Admin Studio Sign In</h1>
          <p className="text-xs text-ink-muted">
            Manage courses, workshops, labs, quizzes, and practice drills.
          </p>
        </div>

        {error && (
          <p className="rounded border border-danger bg-danger/10 p-3 text-sm text-danger">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-semibold text-ink">
              Admin Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-semibold text-ink">
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink"
            />
          </div>

          <button
            type="submit"
            disabled={login.isPending}
            className="fcc-btn-primary w-full py-2.5 text-sm font-bold disabled:opacity-50"
          >
            {login.isPending ? "Signing in..." : "Sign in to Admin Studio"}
          </button>
        </form>
      </div>
    </div>
  );
}
