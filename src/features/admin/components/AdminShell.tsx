"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Bot, ExternalLink, FileCode2, LayoutDashboard, LogOut, Menu, Settings, Shield, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useCurrentUser, useLogout } from "@/features/auth/hooks/useAuth";
import { useAdminCourses, useAdminStats } from "../hooks/useAdmin";

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useCurrentUser().data;
  const logout = useLogout();
  const stats = useAdminStats().data;
  const courses = useAdminCourses().data?.courses ?? [];
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/admin", label: "Overview", icon: LayoutDashboard, badge: stats?.courses },
    { href: "/admin/items", label: "All Content", icon: FileCode2, badge: stats?.totalItems },
    { href: "/admin/mcp", label: "MCP Agents", icon: Bot },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overscroll-contain p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/admin" onClick={() => setDrawerOpen(false)} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-white shadow-sm">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-black leading-tight text-ink">Admin Studio</p>
              <p className="text-[11px] font-semibold text-ink-muted">Curriculum CMS</p>
            </div>
          </Link>
          <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close sidebar" className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-tertiary lg:hidden">
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="space-y-1">
          <p className="px-2.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">Workspace</p>
          {navItems.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active ? "bg-gold text-white shadow-sm" : "text-ink-muted hover:bg-surface-tertiary hover:text-ink"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {item.label}
                </span>
                {typeof item.badge === "number" && (
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${active ? "bg-white/20 text-white" : "bg-surface text-ink-muted"}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">Courses ({courses.length})</p>
          <div className="max-h-56 space-y-1 overflow-y-auto overscroll-contain pr-1">
            {courses.map((c) => {
              const active = pathname === `/admin/courses/${c.id}`;
              return (
                <Link
                  key={c.id}
                  href={`/admin/courses/${c.id}`}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active ? "bg-surface-tertiary text-link" : "text-ink-muted hover:bg-surface-tertiary hover:text-ink"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{c.title}</span>
                  </span>
                  <span className={`h-2 w-2 shrink-0 rounded-full ${c.status === "published" ? "bg-success" : "bg-warning"}`} title={c.status} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-1 border-t border-line pt-4 text-xs">
        {user && (
          <div className="mb-2 rounded-lg border border-line bg-surface px-3 py-2">
            <p className="truncate font-bold text-ink">{user.name}</p>
            <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
          </div>
        )}
        <Link href="/learn" className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-ink-muted hover:bg-surface-tertiary hover:text-ink">
          <ExternalLink className="h-3.5 w-3.5" /> View Live Site
        </Link>
        <Link href="/settings" className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-ink-muted hover:bg-surface-tertiary hover:text-ink">
          <Settings className="h-3.5 w-3.5" /> Settings
        </Link>
        <button
          type="button"
          onClick={() => logout.mutate(undefined, { onSuccess: () => router.push("/admin/login") })}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 font-semibold text-danger hover:bg-danger/10"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="grid min-h-[calc(100vh-56px)] grid-cols-1 bg-surface lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden border-r border-line bg-surface-secondary lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-56px)]">
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 h-full w-72 border-r border-line bg-surface-secondary shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="min-w-0">
        <div className="flex items-center justify-between border-b border-line bg-surface-secondary px-4 py-2.5 lg:hidden">
          <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-bold text-ink">
            <Menu className="h-4 w-4" /> Admin Menu
          </button>
          <span className="text-xs font-bold text-ink-muted">Admin Studio</span>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </div>
    </div>
  );
}
