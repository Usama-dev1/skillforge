"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Shield, User } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useCurrentUser, useLogout } from "@/features/auth/hooks/useAuth";

// WHY: navbar shows either "Sign in" or the authenticated user's menu with
// quick links to tracker, profile, settings, and admin (when authorized).
export function NavUserMenu() {
  const router = useRouter();
  const userQuery = useCurrentUser();
  const logout = useLogout();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const user = userQuery.data as ({ name: string; role?: string } | null | undefined);

  if (!user) {
    return (
      <Link
        href="/login"
        className="hidden rounded-full border-2 border-gold-border bg-gold px-4 py-1.5 text-sm font-bold text-white hover:brightness-95 sm:inline-block"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-secondary px-3 py-1.5 text-sm font-bold text-ink hover:bg-surface-tertiary"
      >
        <User className="h-4 w-4 text-link" aria-hidden="true" />
        <span className="max-w-[110px] truncate">{user.name}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-48 rounded-lg border border-line bg-surface-secondary p-1 shadow-lg"
        >
          <Link
            role="menuitem"
            href="/tracker"
            onClick={() => setOpen(false)}
            className="block rounded px-3 py-2 text-sm text-ink hover:bg-surface-tertiary"
          >
            Learning Tracker
          </Link>
          <Link
            role="menuitem"
            href="/profile"
            onClick={() => setOpen(false)}
            className="block rounded px-3 py-2 text-sm text-ink hover:bg-surface-tertiary"
          >
            Profile
          </Link>
          <Link
            role="menuitem"
            href="/settings"
            onClick={() => setOpen(false)}
            className="block rounded px-3 py-2 text-sm text-ink hover:bg-surface-tertiary"
          >
            Settings
          </Link>
          {user.role === "admin" && (
            <Link
              role="menuitem"
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-bold text-link hover:bg-surface-tertiary"
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              Admin Studio
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              logout.mutate(undefined, { onSuccess: () => router.push("/") });
            }}
            className="flex w-full items-center gap-1.5 rounded px-3 py-2 text-left text-sm text-danger hover:bg-surface-tertiary"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
