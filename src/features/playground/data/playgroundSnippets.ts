import type { ConceptCategory, PlaygroundSnippet } from "../types";
import { ADVANCED_AND_ES_SNIPPETS } from "./snippetsAdvanced";
import { BASICS_AND_INTERMEDIATE_SNIPPETS } from "./snippetsBasics";
import { BROWSER_WORKERS_PERF_SNIPPETS } from "./snippetsBrowserPerf";

export const CONCEPT_CATEGORIES: ConceptCategory[] = [
  "Basics",
  "Intermediate",
  "Advanced",
  "DOM & APIs",
  "Modern ES",
  "Workers",
  "Optimization",
];

export const PLAYGROUND_SNIPPETS: PlaygroundSnippet[] = [
  ...BASICS_AND_INTERMEDIATE_SNIPPETS,
  ...ADVANCED_AND_ES_SNIPPETS,
  ...BROWSER_WORKERS_PERF_SNIPPETS,
];
