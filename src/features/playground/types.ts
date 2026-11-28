export type PlaygroundLogLevel = "log" | "info" | "warn" | "error";

export type PlaygroundLogEntry = {
  id: number;
  level: PlaygroundLogLevel;
  message: string;
  timestamp: string;
};

export type ConceptCategory =
  | "Basics"
  | "Intermediate"
  | "Advanced"
  | "DOM & APIs"
  | "Modern ES"
  | "Workers"
  | "Optimization";

export type PlaygroundSnippet = {
  id: string;
  title: string;
  category: ConceptCategory;
  summary: string;
  code: string;
};

export type RunState = "idle" | "running" | "done" | "error";
