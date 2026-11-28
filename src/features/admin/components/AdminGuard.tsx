"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { Loader } from "@/components/feedback/Loader";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { AdminShell } from "./AdminShell";

// WHY: UI guard matches server RBAC (`requireAdminUser`) and wraps authorized
// admin views in the persistent AdminShell sidebar layout.
export function AdminGuard({ children }: { children: ReactNode }) {
  const userQuery = useCurrentUser();

  if (userQuery.isLoading) {
    return <Loader label="Checking admin session..." />;
  }

  const user = userQuery.data;
  if (!user || user.role !== "admin") {
    return (
      <div className="fcc-container-narrow py-14 text-center space-y-4">
        <ShieldAlert className="mx-auto h-10 w-10 text-warning" aria-hidden="true" />
        <h1 className="text-2xl font-black text-ink">Admin Access Required</h1>
        <p className="text-sm text-ink-muted">
          Sign in with an administrator account to manage courses, workshops, labs, and quizzes.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/admin/login" className="fcc-btn-primary px-5 py-2 text-sm font-bold">
            Admin Sign In
          </Link>
          <Link href="/learn" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-tertiary">
            Back to Curriculum
          </Link>
        </div>
      </div>
    );
  }

  return <AdminShell>{children}</AdminShell>;
}
