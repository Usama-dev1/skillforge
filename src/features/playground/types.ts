export type PlaygroundLogLevel = "log" | "info" | "warn" | "error";

export type PlaygroundLogEntry = {
  id: number;
  level: PlaygroundLogLevel;
  message: string;
  timestamp: string;
};

export type PlaygroundSnippet = {
  id: string;
  title: string;
  category: string;
  code: string;
};

export type RunState = "idle" | "running" | "done" | "error";
