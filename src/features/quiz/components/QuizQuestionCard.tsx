"use client";

import { Flag } from "lucide-react";
import { DiagramCard } from "@/features/curriculum/components/DiagramCard";
import type { SafeQuizQuestion } from "@/features/curriculum/types";
import type { QuizQuestionResult } from "../types";

type QuizQuestionCardProps = {
  index: number;
  question: SafeQuizQuestion;
  selectedIndex: number | undefined;
  flagged?: boolean;
  result?: QuizQuestionResult;
  onSelect: (optionIndex: number) => void;
  onToggleFlag?: () => void;
};

export function QuizQuestionCard({
  index,
  question,
  selectedIndex,
  flagged = false,
  result,
  onSelect,
  onToggleFlag,
}: QuizQuestionCardProps) {
  return (
    <div role="group" aria-labelledby={`q-${question.id}`} className="fcc-card p-5 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <h2 id={`q-${question.id}`} className="text-base font-bold text-ink">
          Question {index + 1}: {question.prompt}
        </h2>
        {!result && onToggleFlag && (
          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={flagged}
            className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-1 text-xs font-semibold ${
              flagged ? "border-warning bg-warning/10 text-warning" : "border-line text-ink-muted hover:text-ink"
            }`}
          >
            <Flag className="h-3 w-3" /> {flagged ? "Flagged" : "Flag"}
          </button>
        )}
      </div>

      {question.diagram && <DiagramCard diagram={question.diagram} />}

      {question.code && (
        <pre className="overflow-x-auto rounded border border-line bg-surface p-3 font-mono text-xs text-ink">
          <code>{question.code}</code>
        </pre>
      )}

      <div className="space-y-2">
        {question.options.map((option, optIdx) => {
          const isChosen = selectedIndex === optIdx;
          const isCorrectOption = result && result.correctIndex === optIdx;
          const isWrongChosen = result && isChosen && !result.isCorrect;

          return (
            <label
              key={optIdx}
              className={`flex cursor-pointer items-center gap-3 rounded border p-3 text-sm transition-colors ${
                isCorrectOption
                  ? "border-success bg-success-bg text-ink"
                  : isWrongChosen
                    ? "border-danger bg-danger-bg text-ink"
                    : isChosen
                      ? "border-link bg-surface-tertiary text-ink"
                      : "border-line bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                checked={isChosen}
                disabled={Boolean(result)}
                onChange={() => onSelect(optIdx)}
                className="accent-gold"
              />
              <span className="font-mono text-xs text-ink-muted">{optIdx + 1}.</span>
              <span>{option}</span>
            </label>
          );
        })}
      </div>

      {result && (
        <p className="rounded border border-line bg-surface-tertiary p-3 text-xs text-ink-muted">
          <strong className={result.isCorrect ? "text-success" : "text-danger"}>
            {result.isCorrect ? "Correct: " : "Incorrect: "}
          </strong>
          {result.explanation}
        </p>
      )}
    </div>
  );
}
