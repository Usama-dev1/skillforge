import type { ConceptCategory, PlaygroundSnippet } from "../types";
import { ASYNC_AND_ES_SNIPPETS } from "./snippetsAsyncEs";
import { BROWSER_WORKERS_PERF_SNIPPETS } from "./snippetsBrowserPerf";
import { FUNDAMENTALS_SNIPPETS } from "./snippetsFundamentals";
import { SCOPE_AND_ENGINE_SNIPPETS } from "./snippetsScopeEngine";

export const CONCEPT_CATEGORIES: ConceptCategory[] = [
  "Basics",
  "Arrays & Objects",
  "Scopes & IIFE",
  "Event Loop",
  "Async & OOP",
  "Modern ES",
  "DOM & APIs",
  "Workers & Perf",
];

// Ordered from absolute basics -> arrays/objects -> scopes/IIFE -> call stack/event loop -> async/ES -> DOM/workers/perf.
export const PLAYGROUND_SNIPPETS: PlaygroundSnippet[] = [
  ...FUNDAMENTALS_SNIPPETS,
  ...SCOPE_AND_ENGINE_SNIPPETS,
  ...ASYNC_AND_ES_SNIPPETS,
  ...BROWSER_WORKERS_PERF_SNIPPETS,
];
