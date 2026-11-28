"use client";

import { Check, Copy, Play, RotateCcw, Sparkles, Wand2, WrapText, Zap } from "lucide-react";
import { useState } from "react";
import { PLAYGROUND_SNIPPETS } from "../data/playgroundSnippets";
import type { RunState } from "../types";

type Props = {
  snippetId: string;
  onSelectSnippet: (id: string) => void;
  runState: RunState;
  durationMs: number | null;
  autoRun: boolean;
  onToggleAutoRun: () => void;
  wordWrap: boolean;
  onToggleWrap: () => void;
  fontSize: number;
  onChangeFontSize: (delta: number) => void;
  onFormat: () => void;
  onReset: () => void;
  onRun: () => void;
  code: string;
};

const statusConfig: Record<RunState, { dot: string; label: string }> = {
  idle: { dot: "bg-ink-muted", label: "Ready" },
  running: { dot: "bg-warning animate-pulse", label: "Running..." },
  done: { dot: "bg-success", label: "Executed" },
  error: { dot: "bg-danger", label: "Error" },
};

export function PlaygroundToolbar({
  snippetId,
  onSelectSnippet,
  runState,
  durationMs,
  autoRun,
  onToggleAutoRun,
  wordWrap,
  onToggleWrap,
  fontSize,
  onChangeFontSize,
  onFormat,
  onReset,
  onRun,
  code,
}: Props) {
  const [copied, setCopied] = useState(false);
  const status = statusConfig[runState];

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="border-b border-line bg-surface-secondary">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/15 font-mono text-sm font-black text-warning ring-1 ring-warning/30">
            JS
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black tracking-tight text-ink">JavaScript Playground</h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-bold text-ink-muted">
                <span className={`h-2 w-2 rounded-full ${status.dot}`} />
                {status.label}
                {durationMs !== null ? ` · ${durationMs}ms` : ""}
              </span>
            </div>
            <p className="text-xs text-ink-muted">Sandboxed ES2023 runtime · Press Ctrl+Enter to run</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleAutoRun}
            aria-pressed={autoRun}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              autoRun ? "border-gold bg-gold/15 text-gold" : "border-line bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Auto-Run
          </button>

          <button type="button" onClick={onFormat} title="Format code" className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-bold text-ink-muted hover:border-link hover:text-ink">
            <Wand2 className="h-3.5 w-3.5" aria-hidden="true" /> Format
          </button>

          <button type="button" onClick={onToggleWrap} title="Toggle word wrap" aria-pressed={wordWrap} className={`rounded-lg border p-1.5 transition ${wordWrap ? "border-link bg-link/10 text-link" : "border-line bg-surface text-ink-muted hover:text-ink"}`}>
            <WrapText className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="inline-flex items-center overflow-hidden rounded-lg border border-line bg-surface text-xs font-bold">
            <button type="button" onClick={() => onChangeFontSize(-1)} aria-label="Decrease font size" className="px-2 py-1.5 text-ink-muted hover:bg-surface-tertiary hover:text-ink">A-</button>
            <span className="border-x border-line px-2 py-1.5 font-mono text-[11px] text-ink-muted">{fontSize}</span>
            <button type="button" onClick={() => onChangeFontSize(1)} aria-label="Increase font size" className="px-2 py-1.5 text-ink-muted hover:bg-surface-tertiary hover:text-ink">A+</button>
          </div>

          <button type="button" onClick={handleCopy} title="Copy code" className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-bold text-ink-muted hover:border-link hover:text-ink">
            {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>

          <button type="button" onClick={onReset} title="Reset snippet" className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-bold text-ink-muted hover:border-danger hover:text-danger">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </button>

          <button
            type="button"
            onClick={onRun}
            className="inline-flex items-center gap-2 rounded-lg bg-gold px-4 py-1.5 text-xs font-black text-white shadow-sm transition hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> Run Code
          </button>
        </div>
      </div>

      <div className="border-t border-line/70 bg-surface/60">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2">
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" /> Practice Snippets:
          </span>
          {PLAYGROUND_SNIPPETS.map((snippet) => {
            const active = snippet.id === snippetId;
            return (
              <button
                key={snippet.id}
                type="button"
                onClick={() => onSelectSnippet(snippet.id)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold transition ${
                  active
                    ? "border-gold bg-gold text-white shadow-sm"
                    : "border-line bg-surface text-ink-muted hover:border-link hover:text-ink"
                }`}
              >
                {snippet.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
