"use client";

import Link from "next/link";
import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { Loader } from "@/components/feedback/Loader";
import { Badge } from "@/components/ui/Badge";
import { useAdminCourse, useAdminMutations } from "../hooks/useAdmin";
import { CourseFormModal } from "./CourseFormModal";

function slugify(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function CourseDetailManager({ courseId }: { courseId: string }) {
  const courseQuery = useAdminCourse(courseId);
  const mut = useAdminMutations();
  const [showEditCourse, setShowEditCourse] = useState(false);
  const [showAddBlock, setShowAddBlock] = useState(false);
  const [confirmBlockId, setConfirmBlockId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [summary, setSummary] = useState("");
  const [type, setType] = useState<"workshop" | "lab" | "quiz" | "practice">("workshop");

  if (courseQuery.isLoading) return <Loader label="Loading course..." />;
  if (courseQuery.error) return <ErrorMessage message={courseQuery.error.message} />;
  const course = courseQuery.data;
  if (!course) return null;

  async function handleAddBlock(e: React.FormEvent) {
    e.preventDefault();
    const order = course!.blocks.length + 1;
    await mut.createBlock.mutateAsync({
      courseId: course!.id,
      title,
      slug: slug || `${String(order).padStart(2, "0")}-${slugify(title)}`,
      summary,
      type,
      order,
      status: "published",
    });
    setTitle(""); setSlug(""); setSummary(""); setShowAddBlock(false);
  }

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-line bg-surface-secondary p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-black text-ink">{course.title}</h1>
              <button
                type="button"
                onClick={() => mut.updateCourse.mutate({ id: course.id, data: { status: course.status === "published" ? "draft" : "published" } })}
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${course.status === "published" ? "bg-success-bg text-success" : "bg-warning/15 text-warning"}`}
              >{course.status}</button>
            </div>
            <p className="text-sm text-ink-muted">{course.summary}</p>
            <p className="text-xs text-ink-muted font-mono">{course.slug} · {course.difficulty} · {course.estimatedMinutes}m</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setShowEditCourse(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
              <Pencil className="h-3.5 w-3.5" /> Edit Course & Guide
            </button>
            <Link href={`/learn#${course.slug}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
              <ExternalLink className="h-3.5 w-3.5" /> View Live
            </Link>
            <button type="button" onClick={() => setShowAddBlock((s) => !s)} className="fcc-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold">
              <Plus className="h-3.5 w-3.5" /> New Block
            </button>
          </div>
        </div>
      </header>

      {showAddBlock && (
        <form onSubmit={handleAddBlock} className="rounded-xl border border-link bg-surface-secondary p-4 space-y-3 shadow-sm">
          <h2 className="text-sm font-bold text-ink">Create Curriculum Block</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <input placeholder="Block Title" value={title} onChange={(e) => { setTitle(e.target.value); setSlug(`${String(course.blocks.length + 1).padStart(2, "0")}-${slugify(e.target.value)}`); }} required className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink" />
            <input placeholder="05-new-block" value={slug} onChange={(e) => setSlug(e.target.value)} required className="rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm text-ink" />
            <select value={type} onChange={(e) => setType(e.target.value as "workshop" | "lab" | "quiz" | "practice")} className="rounded-lg border border-line bg-surface px-2 py-2 text-sm text-ink">
              <option value="workshop">Workshop</option>
              <option value="lab">Lab</option>
              <option value="quiz">Quiz</option>
              <option value="practice">Practice</option>
            </select>
          </div>
          <input placeholder="Short description of what learners build or practice" value={summary} onChange={(e) => setSummary(e.target.value)} required className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink" />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddBlock(false)} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink">Cancel</button>
            <button type="submit" disabled={mut.createBlock.isPending} className="fcc-btn-primary rounded-lg px-4 py-1.5 text-xs font-bold">Create Block</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {course.blocks.map((block) => (
          <section key={block.id} className="rounded-xl border border-line bg-surface-secondary p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-surface-tertiary px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">#{block.order}</span>
                <Badge kind={block.type}>{block.type}</Badge>
                <h3 className="font-bold text-ink">{block.title}</h3>
                <button type="button" onClick={() => mut.updateBlock.mutate({ id: block.id, data: { status: block.status === "published" ? "draft" : "published" } })} className={`rounded-full px-2 py-0.5 text-[11px] font-bold capitalize ${block.status === "published" ? "bg-success-bg text-success" : "bg-warning/15 text-warning"}`}>
                  {block.status}
                </button>
              </div>
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => mut.updateBlock.mutate({ id: block.id, data: { order: Math.max(1, block.order - 1) } })} className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-ink" title="Move up"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => mut.updateBlock.mutate({ id: block.id, data: { order: block.order + 1 } })} className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-ink" title="Move down"><ArrowDown className="h-3.5 w-3.5" /></button>
                <Link href={`/admin/items/new?blockId=${block.id}&type=${block.type}`} className="rounded-lg bg-gold px-3 py-1.5 text-xs font-bold text-white">+ Add Item</Link>
                {confirmBlockId === block.id ? (
                  <button type="button" onClick={() => { setConfirmBlockId(null); mut.deleteBlock.mutate(block.id); }} className="rounded-lg bg-danger px-2.5 py-1.5 text-xs font-bold text-white">Confirm</button>
                ) : (
                  <button type="button" onClick={() => setConfirmBlockId(block.id)} className="rounded-lg border border-line bg-surface p-1.5 text-danger hover:bg-danger/10" title="Delete block"><Trash2 className="h-3.5 w-3.5" /></button>
                )}
              </div>
            </div>

            <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
              {block.items.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
                  <div className="min-w-0">
                    <span className="font-bold text-ink">{item.order}. {item.title}</span>
                    <span className="ml-2 font-mono text-[11px] text-ink-muted">{item.slug}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/learn/${course.slug}/${block.slug}/${item.slug}`} className="text-ink-muted hover:text-link" title="View live"><ExternalLink className="h-3.5 w-3.5" /></Link>
                    <Link href={`/admin/items/${item.id}`} className="rounded border border-line px-2 py-0.5 font-bold text-link hover:border-link">Edit</Link>
                    <button type="button" onClick={() => mut.deleteItem.mutate(item.id)} className="text-danger hover:underline">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {showEditCourse && (
        <CourseFormModal initial={course} onClose={() => setShowEditCourse(false)} onSave={(data) => mut.updateCourse.mutateAsync({ id: course.id, data })} isPending={mut.updateCourse.isPending} errorMessage={mut.updateCourse.error?.message} />
      )}
    </div>
  );
}
