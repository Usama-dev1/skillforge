"use client";

import Link from "next/link";
import { Download, ExternalLink, FolderKanban, Pencil, Plus, Search, Trash2, Upload } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { Loader } from "@/components/feedback/Loader";
import { apiFetch } from "@/lib/api/client";
import { useAdminCourses, useAdminMutations, useAdminStats, type AdminCourse } from "../hooks/useAdmin";
import { AdminStatsGrid } from "./AdminStatsGrid";
import { CourseFormModal } from "./CourseFormModal";

export function AdminDashboardView() {
  const stats = useAdminStats();
  const coursesQuery = useAdminCourses();
  const mut = useAdminMutations();
  const [editingCourse, setEditingCourse] = useState<AdminCourse | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [notice, setNotice] = useState<string | null>(null);

  const courses = useMemo(() => coursesQuery.data?.courses ?? [], [coursesQuery.data?.courses]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!term) return true;
      return c.title.toLowerCase().includes(term) || c.slug.toLowerCase().includes(term);
    });
  }, [courses, query, statusFilter]);

  if (stats.isLoading || coursesQuery.isLoading) return <Loader label="Loading Admin Studio..." />;
  if (stats.error) return <ErrorMessage message={stats.error.message} />;
  if (coursesQuery.error) return <ErrorMessage message={coursesQuery.error.message} />;

  async function handleImport() {
    setNotice(null);
    const res = await mut.importMarkdown.mutateAsync();
    setNotice(`Synced ${res.coursesImported} courses, ${res.blocksImported} blocks, ${res.itemsImported} items.`);
  }

  async function handleExport() {
    const data = await apiFetch<{ exportedAt: string; courses: unknown[] }>("/api/v1/admin/export");
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "learning-project-curriculum.json" });
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-ink">Curriculum Overview</h1>
          <p className="mt-0.5 text-sm text-ink-muted">Manage courses, workshops, labs, quizzes, and practice drills.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={handleImport} disabled={mut.importMarkdown.isPending} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-secondary px-3 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
            <Upload className="h-3.5 w-3.5" /> {mut.importMarkdown.isPending ? "Syncing..." : "Import .md"}
          </button>
          <button type="button" onClick={handleExport} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-secondary px-3 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
            <Download className="h-3.5 w-3.5" /> Export JSON
          </button>
          <button type="button" onClick={() => setShowCreate(true)} className="fcc-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold">
            <Plus className="h-3.5 w-3.5" /> New Course
          </button>
        </div>
      </header>

      {notice && <p className="rounded-lg border border-success bg-success-bg px-4 py-2.5 text-xs font-semibold text-success">{notice}</p>}
      {stats.data && <AdminStatsGrid stats={stats.data} />}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-secondary p-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses by title or slug..." className="w-full rounded-lg border border-line bg-surface py-1.5 pl-9 pr-3 text-xs text-ink" />
          </div>
          <div className="flex items-center gap-1.5">
            {(["all", "published", "draft"] as const).map((st) => (
              <button key={st} type="button" onClick={() => setStatusFilter(st)} className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize ${statusFilter === st ? "bg-gold text-white" : "bg-surface text-ink-muted hover:text-ink"}`}>
                {st}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title="No matching courses" description="Create a course or click 'Import .md' above." />
        ) : (
          <div className="grid gap-3">
            {filtered.map((course) => {
              const itemTotal = course.blocks.reduce((sum, b) => sum + b.items.length, 0);
              return (
                <article key={course.id} className="rounded-xl border border-line bg-surface-secondary p-4 shadow-sm transition hover:border-line-strong">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-surface-tertiary px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">#{course.order}</span>
                        <h2 className="text-base font-bold text-ink">{course.title}</h2>
                        <button
                          type="button"
                          onClick={() => mut.updateCourse.mutate({ id: course.id, data: { status: course.status === "published" ? "draft" : "published" } })}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${course.status === "published" ? "bg-success-bg text-success" : "bg-warning/15 text-warning"}`}
                        >
                          {course.status}
                        </button>
                      </div>
                      <p className="text-xs text-ink-muted">{course.summary}</p>
                      <p className="text-[11px] font-semibold text-ink-muted tabular-nums">
                        <span className="font-mono">{course.slug}</span> · {course.difficulty} · {course.estimatedMinutes}m · {course.blocks.length} blocks · {itemTotal} items
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button type="button" onClick={() => setEditingCourse(course)} className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-surface-tertiary">
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </button>
                      <Link href={`/admin/courses/${course.id}`} className="inline-flex items-center gap-1 rounded-lg bg-gold px-3 py-1.5 text-xs font-bold text-white hover:brightness-95">
                        <FolderKanban className="h-3.5 w-3.5" /> Blocks
                      </Link>
                      <Link href={`/learn#${course.slug}`} title="View live" className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-link">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      {confirmDeleteId === course.id ? (
                        <button type="button" onClick={() => { setConfirmDeleteId(null); mut.deleteCourse.mutate(course.id); }} className="rounded-lg border border-danger bg-danger px-2.5 py-1.5 text-xs font-bold text-white">Confirm Delete</button>
                      ) : (
                        <button type="button" onClick={() => setConfirmDeleteId(course.id)} aria-label={`Delete ${course.title}`} className="rounded-lg border border-line bg-surface p-1.5 text-danger hover:bg-danger/10"><Trash2 className="h-3.5 w-3.5" /></button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {(showCreate || editingCourse) && (
        <CourseFormModal
          initial={editingCourse}
          onClose={() => { setShowCreate(false); setEditingCourse(null); }}
          onSave={(data) => editingCourse ? mut.updateCourse.mutateAsync({ id: editingCourse.id, data }) : mut.createCourse.mutateAsync(data)}
          isPending={mut.createCourse.isPending || mut.updateCourse.isPending}
          errorMessage={(mut.createCourse.error ?? mut.updateCourse.error)?.message}
        />
      )}
    </div>
  );
}
