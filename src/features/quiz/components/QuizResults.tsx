"use client";

import Link from "next/link";
import type { NextItemLink } from "@/features/workspace/types";
import type { QuizGradeResult } from "../types";

type QuizResultsProps = {
  result: QuizGradeResult;
  nextItem?: NextItemLink;
  onRetry: () => void;
  onRetryMissed?: () => void;
};

export function QuizResults({ result, nextItem, onRetry, onRetryMissed }: QuizResultsProps) {
  const hasMissed = result.correctCount < result.totalCount;

  return (
    <div className={`fcc-card p-6 text-center border-2 ${result.passed ? "border-success" : "border-danger"}`}>
      <h2 className="text-2xl font-black text-ink">
        {result.passed ? "Quiz Passed!" : "Keep Practicing"}
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        You scored <strong className="text-ink">{result.score}%</strong> ({result.correctCount} /{" "}
        {result.totalCount} correct). Passing score: {result.passingScore}%.
      </p>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {hasMissed && onRetryMissed && (
          <button type="button" onClick={onRetryMissed} className="rounded border border-warning px-4 py-2 text-sm font-semibold text-warning hover:bg-warning/10">
            Retry Missed Only
          </button>
        )}
        <button type="button" onClick={onRetry} className="rounded border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-tertiary">
          Retake Full Quiz
        </button>
        <Link href={result.passed && nextItem ? nextItem.href : "/learn"} className="fcc-btn-primary px-5 py-2 text-sm font-bold">
          {result.passed && nextItem ? `Continue: ${nextItem.title}` : "Back to Curriculum"}
        </Link>
      </div>
    </div>
  );
}
