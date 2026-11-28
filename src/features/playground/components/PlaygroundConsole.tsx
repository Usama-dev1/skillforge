"use client";

import { Check, Copy, Terminal, Trash2 } from "lucide-react";
import { useState } from "react";
import type { PlaygroundLogEntry, PlaygroundLogLevel, RunState } from "../types";

type Props = {
  logs: PlaygroundLogEntry[];
  runState: RunState;
  durationMs: number | null;
  onClear: () => void;
};

type LogFilter = "all" | "error" | "log";

const levelStyles: Record<PlaygroundLogLevel, { badge: string; row: string }> = {
  log: { badge: "bg-surface-tertiary text-ink-muted", row: "border-line/60 bg-surface text-ink" },
  info: { badge: "bg-link/15 text-link", row: "border-link/25 bg-link/5 text-ink" },
  warn: { badge: "bg-warning/15 text-warning", row: "border-warning/30 bg-warning/5 text-ink" },
  error: { badge: "bg-danger/15 text-danger", row: "border-danger/35 bg-danger/10 text-danger" },
};

export function PlaygroundConsole({ logs, runState, durationMs, onClear }: Props) {
  const [filter, setFilter] = useState<LogFilter>("all");
  const [copied, setCopied] = useState(false);

  const errorCount = logs.filter((l) => l.level === "error").length;
  const visibleLogs = logs.filter((entry) => {
    if (filter === "error") return entry.level === "error";
    if (filter === "log") return entry.level !== "error";
    return true;
  });

  async function copyOutput() {
    const text = visibleLogs.map((l) => `[${l.level.toUpperCase()}] ${l.message}`).join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section aria-label="Console output" className="flex h-full min-h-[360px] flex-col overflow-hidden rounded-xl border border-line bg-surface-secondary shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="text-xs font-black uppercase tracking-wider text-ink">Console</span>
          <span className="rounded-full bg-surface-tertiary px-2 py-0.5 font-mono text-[11px] font-bold text-ink-muted">
            {logs.length}
          </span>
          {durationMs !== null && (
            <span className="rounded-full bg-success/10 px-2 py-0.5 font-mono text-[11px] font-bold text-success">
              {durationMs} ms
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {(["all", "log", "error"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-md px-2 py-1 text-[11px] font-bold capitalize transition ${
                filter === key ? "bg-gold text-white" : "text-ink-muted hover:bg-surface-tertiary hover:text-ink"
              }`}
            >
              {key === "error" && errorCount > 0 ? `Errors (${errorCount})` : key}
            </button>
          ))}

          {logs.length > 0 && (
            <button type="button" onClick={copyOutput} title="Copy console output" className="rounded-md p-1 text-ink-muted hover:bg-surface-tertiary hover:text-ink">
              {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          )}
          <button type="button" onClick={onClear} title="Clear console" className="rounded-md p-1 text-ink-muted hover:bg-surface-tertiary hover:text-danger">
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-3 font-mono text-xs">
        {runState === "running" && logs.length === 0 && (
          <div className="flex items-center gap-2 rounded-lg border border-warning/30 bg-warning/10 px-3 py-2.5 text-warning">
            <span className="h-2 w-2 animate-ping rounded-full bg-warning" />
            Executing JavaScript in isolated sandbox...
          </div>
        )}

        {runState !== "running" && visibleLogs.length === 0 && (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center rounded-lg border border-dashed border-line bg-surface/50 p-6 text-center">
            <Terminal className="h-7 w-7 text-ink-muted/60" aria-hidden="true" />
            <p className="mt-2 font-sans text-sm font-bold text-ink">
              {logs.length === 0 ? "Console output appears here" : "No logs match this filter"}
            </p>
            <p className="mt-1 font-sans text-xs text-ink-muted">
              Click <span className="font-bold text-ink">Run Code</span> or press{" "}
              <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px]">Ctrl</kbd> +{" "}
              <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd> to run your script.
            </p>
          </div>
        )}

        {visibleLogs.map((entry, idx) => {
          const style = levelStyles[entry.level];
          return (
            <div key={entry.id} className={`rounded-lg border px-3 py-2 ${style.row}`}>
              <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
                <span className={`rounded px-1.5 py-0.5 font-bold uppercase ${style.badge}`}>{entry.level}</span>
                <span className="text-ink-muted">#{idx + 1} · {entry.timestamp}</span>
              </div>
              <pre className="whitespace-pre-wrap break-words leading-relaxed">{entry.message}</pre>
            </div>
          );
        })}
      </div>
    </section>
  );
}
