"use client";

import { CheckCircle2, Lightbulb, Play, XCircle } from "lucide-react";
import type { SafePracticeDrill } from "@/features/curriculum/types";
import { CodeEditorPane } from "@/features/workspace/components/CodeEditorPane";

type PracticeDrillCardProps = {
  drill: SafePracticeDrill;
  fileName: string;
  codeValue: string;
  answer: string;
  showHint: boolean;
  isChecking: boolean;
  feedback: { ok: boolean; msg: string } | null;
  onCodeChange: (val: string) => void;
  onAnswerChange: (val: string) => void;
  onToggleHint: () => void;
  onCheckCode: () => void;
  onCheckPredict: (e: React.FormEvent) => void;
};

export function PracticeDrillCard({
  drill,
  fileName,
  codeValue,
  answer,
  showHint,
  isChecking,
  feedback,
  onCodeChange,
  onAnswerChange,
  onToggleHint,
  onCheckCode,
  onCheckPredict,
}: PracticeDrillCardProps) {
  return (
    <article className="fcc-card p-5 space-y-4">
      <h2 className="text-lg font-bold text-ink">{drill.title}</h2>
      <p className="text-sm text-ink-muted">{drill.prompt}</p>

      {drill.kind === "code" ? (
        <div className="space-y-3">
          <div className="h-56 overflow-hidden rounded border border-line">
            <CodeEditorPane
              fileName={fileName}
              value={codeValue}
              starterValue={drill.seed?.[fileName] ?? ""}
              onChange={onCodeChange}
              onRunTests={onCheckCode}
            />
          </div>
          <button type="button" onClick={onCheckCode} className="fcc-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold">
            <Play className="h-3.5 w-3.5" /> Check Drill
          </button>
        </div>
      ) : (
        <form onSubmit={onCheckPredict} className="space-y-3">
          {drill.code && (
            <pre className="overflow-x-auto rounded border border-line bg-surface p-3 font-mono text-xs text-ink">
              <code>{drill.code}</code>
            </pre>
          )}
          <div className="flex gap-2">
            <input
              value={answer}
              onChange={(e) => onAnswerChange(e.target.value)}
              placeholder="Type exact console output..."
              required
              className="flex-1 rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-sm text-ink"
            />
            <button type="submit" disabled={isChecking} className="fcc-btn-primary px-4 py-2 text-xs font-bold">
              Check Output
            </button>
          </div>
        </form>
      )}

      {drill.hints.length > 0 && (
        <div>
          <button type="button" onClick={onToggleHint} className="inline-flex items-center gap-1 text-xs font-bold text-link hover:underline">
            <Lightbulb className="h-3.5 w-3.5" /> {showHint ? "Hide Hint" : "Show Hint"}
          </button>
          {showHint && <p className="mt-1 text-xs text-ink-muted">• {drill.hints[0]}</p>}
        </div>
      )}

      {feedback && (
        <div className={`flex items-start gap-2 rounded border p-3 text-xs ${feedback.ok ? "border-success bg-success-bg text-success" : "border-danger bg-danger-bg text-danger"}`}>
          {feedback.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
          <span>{feedback.msg}</span>
        </div>
      )}
    </article>
  );
}
