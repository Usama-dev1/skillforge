"use client";

import Link from "next/link";
import { ExternalLink, Pencil, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { Loader } from "@/components/feedback/Loader";
import { Badge } from "@/components/ui/Badge";
import { useAdminItems, useAdminMutations } from "../hooks/useAdmin";

export function AdminItemsView() {
  const itemsQuery = useAdminItems();
  const mut = useAdminMutations();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "workshop" | "lab" | "quiz" | "practice">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const items = useMemo(() => itemsQuery.data?.items ?? [], [itemsQuery.data?.items]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return items.filter((item) => {
      if (typeFilter !== "all" && item.type !== typeFilter) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!term) return true;
      return (
        item.title.toLowerCase().includes(term) ||
        item.slug.toLowerCase().includes(term) ||
        item.block.course.title.toLowerCase().includes(term)
      );
    });
  }, [items, query, statusFilter, typeFilter]);

  if (itemsQuery.isLoading) return <Loader label="Loading curriculum content..." />;
  if (itemsQuery.error) return <ErrorMessage message={itemsQuery.error.message} />;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black tracking-tight text-ink">All Content Items</h1>
        <p className="mt-0.5 text-sm text-ink-muted">Search, publish/unpublish, and edit every workshop step, lab, quiz, and practice drill.</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface-secondary p-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter by title, slug, or course..." className="w-full rounded-lg border border-line bg-surface py-1.5 pl-9 pr-3 text-xs text-ink" />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(["all", "workshop", "lab", "quiz", "practice"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTypeFilter(t)} className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize ${typeFilter === t ? "bg-gold text-white" : "bg-surface text-ink-muted hover:text-ink"}`}>
              {t}
            </button>
          ))}
          <select aria-label="Filter status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as "all" | "published" | "draft")} className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink">
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No items found" description="Try clearing your search or filters." />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface-secondary shadow-sm">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-surface-tertiary text-ink-muted">
                <th className="px-4 py-3 font-bold">Item</th>
                <th className="px-4 py-3 font-bold">Type</th>
                <th className="px-4 py-3 font-bold">Course / Block</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-surface/60">
                  <td className="px-4 py-3">
                    <p className="font-bold text-ink">{item.title}</p>
                    <p className="font-mono text-[11px] text-ink-muted">{item.slug} · {item.difficulty} · {item.estimatedMinutes}m</p>
                  </td>
                  <td className="px-4 py-3"><Badge kind={item.type}>{item.type}</Badge></td>
                  <td className="px-4 py-3 text-ink-muted">
                    <p className="font-semibold text-ink">{item.block.course.title}</p>
                    <p className="text-[11px]">{item.block.title}</p>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => mut.updateItem.mutate({ id: item.id, data: { status: item.status === "published" ? "draft" : "published" } })}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${item.status === "published" ? "bg-success-bg text-success" : "bg-warning/15 text-warning"}`}
                    >
                      {item.status}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link href={`/admin/items/${item.id}`} className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 font-bold text-ink hover:border-link">
                        <Pencil className="h-3 w-3" /> Edit
                      </Link>
                      <Link href={`/learn/${item.block.course.slug}/${item.block.slug}/${item.slug}`} title="View live" className="rounded-lg border border-line bg-surface p-1.5 text-ink-muted hover:text-link">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      {confirmId === item.id ? (
                        <button type="button" onClick={() => { setConfirmId(null); mut.deleteItem.mutate(item.id); }} className="rounded-lg bg-danger px-2 py-1 font-bold text-white">
                          Confirm
                        </button>
                      ) : (
                        <button type="button" onClick={() => setConfirmId(item.id)} aria-label={`Delete ${item.title}`} className="rounded-lg border border-line bg-surface p-1.5 text-danger hover:bg-danger/10">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
