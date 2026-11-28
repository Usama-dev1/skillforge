"use client";

import { BookOpen, ChevronLeft, ChevronRight, PanelLeftClose, Search, X } from "lucide-react";
import { useState } from "react";
import { CONCEPT_CATEGORIES, PLAYGROUND_SNIPPETS } from "../data/playgroundSnippets";
import type { ConceptCategory } from "../types";

type Props = {
  activeId: string;
  onSelect: (id: string) => void;
  onCollapseDesktop?: () => void;
  onCloseMobile?: () => void;
};

const PAGE_SIZE = 8;

const categoryDot: Record<ConceptCategory, string> = {
  Basics: "bg-success",
  "Arrays & Objects": "bg-link",
  "Scopes & IIFE": "bg-warning",
  "Event Loop": "bg-danger",
  "Async & OOP": "bg-gold",
  "Modern ES": "bg-link",
  "DOM & APIs": "bg-warning",
  "Workers & Perf": "bg-success",
};

export function ConceptSidebar({ activeId, onSelect, onCollapseDesktop, onCloseMobile }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ConceptCategory | "All">("All");
  const [page, setPage] = useState(1);

  const normalized = query.trim().toLowerCase();
  const indexed = PLAYGROUND_SNIPPETS.map((item, idx) => ({ ...item, seq: idx + 1 }));
  const filtered = indexed.filter((item) => {
    if (category !== "All" && item.category !== category) return false;
    if (!normalized) return true;
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.summary.toLowerCase().includes(normalized)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="flex h-full flex-col bg-surface-secondary">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-xs font-black uppercase tracking-wider text-ink">JS Roadmap</span>
          <span className="rounded-full bg-surface-tertiary px-2 py-0.5 font-mono text-[10px] font-bold text-ink-muted">
            {filtered.length}/{PLAYGROUND_SNIPPETS.length}
          </span>
        </div>
        {onCollapseDesktop && (
          <button type="button" onClick={onCollapseDesktop} title="Collapse sidebar" aria-label="Collapse sidebar" className="hidden rounded-lg p-1 text-ink-muted hover:bg-surface-tertiary hover:text-ink lg:inline-flex">
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
        {onCloseMobile && (
          <button type="button" onClick={onCloseMobile} aria-label="Close concepts sidebar" className="rounded-lg p-1 text-ink-muted hover:bg-surface-tertiary hover:text-ink lg:hidden">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="space-y-2 border-b border-line p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder="Search loops, IIFE, event loop..."
            aria-label="Search JavaScript concepts"
            className="w-full rounded-lg border border-line bg-surface py-1.5 pl-8 pr-2.5 text-xs text-ink placeholder:text-ink-muted focus:border-link focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {(["All", ...CONCEPT_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => { setCategory(cat); setPage(1); }}
              className={`rounded-md px-2 py-0.5 text-[10px] font-bold transition ${
                category === cat ? "bg-gold text-white" : "border border-line bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <nav aria-label="JavaScript concepts" className="flex-1 space-y-1.5 overflow-y-auto overscroll-contain p-2.5">
        {pageItems.length === 0 && (
          <p className="rounded-lg border border-dashed border-line bg-surface p-4 text-center text-xs text-ink-muted">
            No JS concepts match &ldquo;{query}&rdquo;.
          </p>
        )}
        {pageItems.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { onSelect(item.id); onCloseMobile?.(); }}
              className={`w-full rounded-lg border px-2.5 py-2 text-left transition ${
                active
                  ? "border-gold bg-gold/10 text-ink shadow-sm"
                  : "border-transparent bg-surface/60 text-ink-muted hover:border-line hover:bg-surface hover:text-ink"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                <span className="font-mono text-ink-muted">#{String(item.seq).padStart(2, "0")}</span>
                <span className="inline-flex items-center gap-1 text-ink-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${categoryDot[item.category]}`} />
                  {item.category}
                </span>
              </div>
              <p className={`mt-0.5 text-xs font-bold leading-snug ${active ? "text-gold" : "text-ink"}`}>{item.title}</p>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-tight text-ink-muted">{item.summary}</p>
            </button>
          );
        })}
      </nav>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-line bg-surface px-3 py-2 text-[11px] font-bold">
          <button type="button" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="inline-flex items-center gap-1 rounded border border-line px-2 py-1 text-ink disabled:opacity-40">
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>
          <span className="font-mono text-ink-muted">Page {safePage} / {totalPages}</span>
          <button type="button" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="inline-flex items-center gap-1 rounded border border-line px-2 py-1 text-ink disabled:opacity-40">
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
