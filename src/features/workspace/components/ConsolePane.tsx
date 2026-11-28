"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import type { ConsoleEntry } from "../types";

type ConsolePaneProps = {
  logs: ConsoleEntry[];
  onClear?: () => void;
};

export function ConsolePane({ logs, onClear }: ConsolePaneProps) {
  const [filter, setFilter] = useState<"all" | "log" | "warn" | "error">("all");
  const visible = filter === "all" ? logs : logs.filter((l) => l.level === filter);

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-secondary px-3 py-1 text-xs">
        <div className="flex items-center gap-1">
          {(["all", "log", "warn", "error"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`rounded px-2 py-0.5 capitalize ${filter === lvl ? "bg-surface-tertiary font-bold text-ink" : "text-ink-muted"}`}
            >
              {lvl}
            </button>
          ))}
        </div>
        {onClear && (
          <button type="button" onClick={onClear} className="inline-flex items-center gap-1 text-ink-muted hover:text-ink">
            <Trash2 className="h-3 w-3" /> Clear
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-1 items-center justify-center p-6 font-mono text-xs text-ink-muted">
          Console output will appear here when your code runs.
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5">
          {visible.map((entry, idx) => (
            <div key={idx} className={entry.level === "error" ? "text-danger" : entry.level === "warn" ? "text-warning" : "text-ink"}>
              <span className="mr-2 uppercase opacity-60">[{entry.level}]</span>
              <span>{entry.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
