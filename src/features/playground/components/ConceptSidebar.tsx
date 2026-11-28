"use client";

import { BookOpen, ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { useState } from "react";
import { CONCEPT_CATEGORIES, PLAYGROUND_SNIPPETS } from "../data/playgroundSnippets";
import type { ConceptCategory } from "../types";

type Props = {
  activeId: string;
  onSelect: (id: string) => void;
  onCloseMobile?: () => void;
};

const categoryDot: Record<ConceptCategory, string> = {
  Basics: "bg-success",
  Intermediate: "bg-link",
  Advanced: "bg-gold",
  "DOM & APIs": "bg-warning",
  "Modern ES": "bg-link",
  Workers: "bg-danger",
  Optimization: "bg-success",
};

export function ConceptSidebar({ activeId, onSelect, onCloseMobile }: Props) {
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const normalized = query.trim().toLowerCase();
  const matches = PLAYGROUND_SNIPPETS.filter((item) => {
    if (!normalized) return true;
    return (
      item.title.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized) ||
      item.summary.toLowerCase().includes(normalized)
    );
  });

  function toggleCategory(cat: string) {
    setCollapsed((prev) => ({ ...prev, [cat]: !prev[cat] }));
  }

  return (
    <div className="flex h-full flex-col bg-surface-secondary">
      <div className="flex items-center justify-between border-b border-line px-3.5 py-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-xs font-black uppercase tracking-wider text-ink">JS Concepts</span>
          <span className="rounded-full bg-surface-tertiary px-2 py-0.5 font-mono text-[10px] font-bold text-ink-muted">
            {PLAYGROUND_SNIPPETS.length}
          </span>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close concepts sidebar"
            className="rounded-lg p-1 text-ink-muted hover:bg-surface-tertiary hover:text-ink lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="border-b border-line p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, DOM, workers..."
            aria-label="Search JavaScript concepts"
            className="w-full rounded-lg border border-line bg-surface py-1.5 pl-8 pr-2.5 text-xs text-ink placeholder:text-ink-muted focus:border-link focus:outline-none"
          />
        </div>
      </div>

      <nav aria-label="JavaScript concepts" className="flex-1 space-y-2 overflow-y-auto overscroll-contain p-2.5">
        {matches.length === 0 && (
          <p className="rounded-lg border border-dashed border-line bg-surface p-4 text-center text-xs text-ink-muted">
            No JS concepts match &ldquo;{query}&rdquo;.
          </p>
        )}

        {CONCEPT_CATEGORIES.map((category) => {
          const items = matches.filter((item) => item.category === category);
          if (items.length === 0) return null;
          const isOpen = normalized.length > 0 || !collapsed[category];

          return (
            <div key={category} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11px] font-black uppercase tracking-wider text-ink-muted hover:bg-surface-tertiary hover:text-ink"
              >
                <span className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${categoryDot[category]}`} />
                  {category}
                </span>
                <span className="flex items-center gap-1 font-mono text-[10px]">
                  {items.length}
                  {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
                </span>
              </button>

              {isOpen && (
                <div className="space-y-1 pl-1">
                  {items.map((item) => {
                    const active = item.id === activeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelect(item.id);
                          onCloseMobile?.();
                        }}
                        className={`w-full rounded-lg border px-2.5 py-2 text-left transition ${
                          active
                            ? "border-gold bg-gold/10 text-ink shadow-sm"
                            : "border-transparent text-ink-muted hover:border-line hover:bg-surface hover:text-ink"
                        }`}
                      >
                        <p className={`text-xs font-bold leading-snug ${active ? "text-gold" : "text-ink"}`}>
                          {item.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-tight text-ink-muted">
                          {item.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
