export type TestResult = {
  text: string;
  passed: boolean;
  error?: string;
  durationMs?: number;
};

export type ConsoleEntry = {
  level: "log" | "warn" | "error";
  message: string;
};

export type SandboxMode = "preview" | "test";

export type SandboxMessage =
  | { type: "CONSOLE"; level: "log" | "warn" | "error"; message: string }
  | { type: "TEST_RESULTS"; results: TestResult[] };

export type StepNavItem = {
  slug: string;
  title: string;
  order: number;
  id: string;
};

export type NextItemLink = {
  href: string;
  title: string;
} | null;
