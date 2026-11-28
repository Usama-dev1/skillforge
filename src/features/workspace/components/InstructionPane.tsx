"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, Lightbulb, RotateCcw, Play, RefreshCw } from "lucide-react";
import type { ChallengeItem } from "@/features/curriculum/types";
import { LearningMarkdown } from "@/features/curriculum/components/LearningMarkdown";
import type { TestResult } from "../types";

type InstructionPaneProps = {
  challenge: ChallengeItem;
  testResults: TestResult[];
  isRunning: boolean;
  onRunPreview: () => void;
  onRunTests: () => void;
  onReset: () => void;
};

export function InstructionPane({
  challenge,
  testResults,
  isRunning,
  onRunPreview,
  onRunTests,
  onReset,
}: InstructionPaneProps) {
  const [tab, setTab] = useState<"instructions" | "guide">("instructions");
  const [revealedHints, setRevealedHints] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  const hasVisualGuide =
    challenge.diagrams.length > 0 || challenge.charts.length > 0 || challenge.examples.length > 0;
  const passedCount = testResults.filter((r) => r.passed).length;

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-surface p-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded bg-surface-tertiary px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-link">
              {challenge.type} · {challenge.difficulty}
            </span>
            <h1 className="mt-1.5 text-xl font-black text-ink">{challenge.title}</h1>
          </div>
          {testResults.length > 0 && (
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${passedCount === testResults.length ? "bg-success-bg text-success" : "bg-danger-bg text-danger"}`}>
              {passedCount} / {testResults.length} Passing
            </span>
          )}
        </div>

        {hasVisualGuide && (
          <div className="flex gap-2 border-b border-line pb-2 text-xs">
            <button type="button" onClick={() => setTab("instructions")} className={`rounded px-2.5 py-1 font-bold ${tab === "instructions" ? "bg-surface-tertiary text-ink" : "text-ink-muted"}`}>
              Instructions
            </button>
            <button type="button" onClick={() => setTab("guide")} className={`rounded px-2.5 py-1 font-bold ${tab === "guide" ? "bg-surface-tertiary text-ink" : "text-ink-muted"}`}>
              Diagrams & Examples
            </button>
          </div>
        )}

        {tab === "guide" ? (
          <LearningMarkdown diagrams={challenge.diagrams} charts={challenge.charts} examples={challenge.examples} />
        ) : (
          <div className="space-y-5">
            <LearningMarkdown markdown={challenge.description} />

            {challenge.userStories.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink">User Stories</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                  {challenge.userStories.map((story, idx) => <li key={idx}>{story}</li>)}
                </ul>
              </div>
            )}

            {challenge.hints.length > 0 && (
              <div className="rounded border border-line bg-surface-secondary p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
                    <Lightbulb className="h-3.5 w-3.5 text-warning" />
                    Hints ({revealedHints} / {challenge.hints.length})
                  </span>
                  {revealedHints < challenge.hints.length && (
                    <button type="button" onClick={() => setRevealedHints((h) => h + 1)} className="text-xs font-bold text-link hover:underline">
                      Reveal {revealedHints === 0 ? "First Hint" : "Next Hint"}
                    </button>
                  )}
                </div>
                {revealedHints > 0 && (
                  <ul className="space-y-1 border-t border-line pt-2 text-xs text-ink-muted">
                    {challenge.hints.slice(0, revealedHints).map((hint, idx) => <li key={idx}>• {hint}</li>)}
                  </ul>
                )}
              </div>
            )}

            {testResults.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink">Test Results</h2>
                <ul className="space-y-1.5">
                  {testResults.map((result, idx) => (
                    <li key={idx} className="flex items-start justify-between gap-2 rounded border border-line bg-surface-tertiary p-2.5 text-xs">
                      <div className="flex items-start gap-2">
                        {result.passed ? <CheckCircle2 className="h-4 w-4 shrink-0 text-success" /> : <XCircle className="h-4 w-4 shrink-0 text-danger" />}
                        <div>
                          <p className="text-ink">{result.text}</p>
                          {result.error && <p className="mt-0.5 text-danger">{result.error}</p>}
                        </div>
                      </div>
                      {typeof result.durationMs === "number" && <span className="font-mono text-[10px] text-ink-muted">{result.durationMs}ms</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <button type="button" onClick={onRunTests} disabled={isRunning} className="fcc-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold">
          <Play className="h-3.5 w-3.5" />
          {isRunning ? "Running..." : "Check Code (Ctrl+Enter)"}
        </button>
        <button type="button" onClick={onRunPreview} className="inline-flex items-center gap-1 rounded border border-line px-3 py-2 text-xs font-semibold text-ink hover:bg-surface-tertiary">
          <RefreshCw className="h-3.5 w-3.5" /> Run
        </button>
        {confirmReset ? (
          <button type="button" onClick={() => { setConfirmReset(false); setRevealedHints(0); onReset(); }} className="rounded border border-danger bg-danger/10 px-3 py-2 text-xs font-bold text-danger">
            Confirm Reset
          </button>
        ) : (
          <button type="button" onClick={() => setConfirmReset(true)} className="inline-flex items-center gap-1 rounded border border-line px-3 py-2 text-xs text-ink-muted hover:text-ink">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        )}
      </div>
    </div>
  );
}
