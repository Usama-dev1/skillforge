"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Badge } from "@/components/ui/Badge";
import { useCurriculumSearch } from "@/features/curriculum/hooks/useCurriculumSearch";

const DEBOUNCE_MS = 200;

// WHY: 200ms delay is small enough that typing feels instant,
// large enough to avoid firing a search per keystroke.
export function NavSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const trimmedQuery = debouncedQuery;
  const { data: results = [], isPending } = useCurriculumSearch(trimmedQuery);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setHighlightedIndex(-1);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length === 0) return;
      setHighlightedIndex((index) => (index + 1) % results.length);
      setOpen(true);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length === 0) return;
      setHighlightedIndex((index) => (index - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const result = results[highlightedIndex];
      if (result) {
        setOpen(false);
        setHighlightedIndex(-1);
        router.push(`/learn/${result.courseSlug}/${result.blockSlug}/${result.itemSlug}`);
      }
    } else if (event.key === "Escape") {
      setOpen(false);
      setHighlightedIndex(-1);
    }
  }

  function handleSelect(result: (typeof results)[number]) {
    setOpen(false);
    setHighlightedIndex(-1);
    setQuery("");
    setDebouncedQuery("");
    router.push(`/learn/${result.courseSlug}/${result.blockSlug}/${result.itemSlug}`);
  }

  const showDropdown = open && trimmedQuery.length > 0;

  return (
    <div ref={containerRef} className="relative hidden md:flex">
      <form
        role="search"
        className="relative w-52"
        onSubmit={(event) => event.preventDefault()}
      >
        <Search className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
        <input
          id="nav-search"
          name="q"
          ref={inputRef}
          type="search"
          aria-label="Search curriculum"
          placeholder="Search curriculum..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setOpen(true)}
          className="w-full rounded bg-surface-tertiary py-1.5 pl-8 pr-3 text-sm text-ink placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-link"
        />
      </form>

      {showDropdown ? (
        <ul
          className="absolute top-full z-50 mt-1 w-full rounded border border-line bg-surface-secondary p-1 shadow-md"
          role="listbox"
        >
          {isPending ? (
            <li className="px-3 py-2 text-sm text-ink-muted">Searching...</li>
          ) : results.length === 0 ? (
            <li className="px-3 py-2 text-sm text-ink-muted">No curriculum items found.</li>
          ) : (
            results.map((result, index) => (
              <li
                key={`${result.courseSlug}-${result.blockSlug}-${result.itemSlug}`}
                role="option"
                aria-selected={index === highlightedIndex}
              >
                <Link
                  href={`/learn/${result.courseSlug}/${result.blockSlug}/${result.itemSlug}`}
                  onClick={() => handleSelect(result)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`flex items-center justify-between gap-2 rounded px-3 py-2 text-sm ${
                    index === highlightedIndex ? "bg-surface-tertiary" : ""
                  }`}
                >
                  <span className="font-medium text-ink">{result.itemTitle}</span>
                  <Badge kind={result.type}>{result.type}</Badge>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
