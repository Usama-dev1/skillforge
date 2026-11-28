"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import type { SafeQuizItem } from "@/features/curriculum/types";
import { useSaveProgress } from "@/features/progress/hooks/useProgress";
import { saveGuestProgress } from "@/features/progress/utils/guestProgress";
import type { NextItemLink } from "@/features/workspace/types";
import { useSubmitQuiz } from "../hooks/useSubmitQuiz";
import { QuizQuestionCard } from "./QuizQuestionCard";
import { QuizResults } from "./QuizResults";

type QuizRunnerProps = {
  courseSlug: string;
  blockSlug: string;
  quiz: SafeQuizItem;
  nextItem?: NextItemLink;
};

export function QuizRunner({ courseSlug, blockSlug, quiz, nextItem }: QuizRunnerProps) {
  const userQuery = useCurrentUser();
  const { mutate: saveProgress } = useSaveProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"focus" | "all">("focus");
  const mutation = useSubmitQuiz();

  const totalCount = quiz.questions.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalCount && totalCount > 0;
  const pct = totalCount === 0 ? 0 : Math.round((answeredCount / totalCount) * 100);
  const currentQ = quiz.questions[activeIdx];

  useEffect(() => {
    if (mutation.data) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") setActiveIdx((i) => Math.min(totalCount - 1, i + 1));
      if (e.key === "ArrowLeft") setActiveIdx((i) => Math.max(0, i - 1));
      if (e.key.toLowerCase() === "f" && currentQ) setFlagged((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }));
      const num = Number(e.key);
      if (currentQ && num >= 1 && num <= currentQ.options.length) {
        setAnswers((p) => ({ ...p, [currentQ.id]: num - 1 }));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentQ, mutation.data, totalCount]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!allAnswered) return;
    mutation.mutate(
      { courseSlug, blockSlug, quizSlug: quiz.slug, answers },
      {
        onSuccess: (res) => {
          if (!res.passed) return;
          const payload = { itemId: quiz.id, courseSlug, blockSlug, itemSlug: quiz.slug, itemType: "quiz" as const, score: res.score };
          if (userQuery.data) saveProgress(payload);
          else saveGuestProgress(payload);
        },
      },
    );
  }

  function handleRetryMissed() {
    if (!mutation.data) return;
    const kept: Record<string, number> = {};
    for (const r of mutation.data.results) {
      if (r.isCorrect && answers[r.questionId] !== undefined) kept[r.questionId] = answers[r.questionId];
    }
    const firstMissed = quiz.questions.findIndex((q) => kept[q.id] === undefined);
    setAnswers(kept);
    setActiveIdx(firstMissed >= 0 ? firstMissed : 0);
    mutation.reset();
  }

  const visibleQuestions = useMemo(
    () => (viewMode === "all" || mutation.data ? quiz.questions.map((q, idx) => ({ q, idx })) : currentQ ? [{ q: currentQ, idx: activeIdx }] : []),
    [activeIdx, currentQ, mutation.data, quiz.questions, viewMode],
  );

  return (
    <div className="fcc-container-narrow py-8 space-y-5">
      <header className="space-y-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs font-bold uppercase text-link">Quiz · {quiz.passingScore}% to pass</span>
          <button type="button" onClick={() => setViewMode((m) => (m === "focus" ? "all" : "focus"))} className="rounded border border-line px-2.5 py-1 text-xs font-semibold text-ink hover:bg-surface-tertiary">
            {viewMode === "focus" ? "Show All Questions" : "Focus Mode"}
          </button>
        </div>
        <h1 className="text-2xl font-black text-ink">{quiz.title}</h1>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-tertiary">
          <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quiz.questions.map((q, idx) => {
            const res = mutation.data?.results.find((r) => r.questionId === q.id);
            const pillStyle = res
              ? res.isCorrect ? "border-success bg-success-bg text-success" : "border-danger bg-danger-bg text-danger"
              : idx === activeIdx ? "border-link bg-gold text-white" : flagged[q.id] ? "border-warning text-warning" : answers[q.id] !== undefined ? "border-link text-link" : "border-line text-ink-muted";
            return (
              <button key={q.id} type="button" onClick={() => setActiveIdx(idx)} className={`h-7 min-w-7 rounded-full border px-2 text-xs font-bold ${pillStyle}`}>
                {idx + 1}
              </button>
            );
          })}
        </div>
      </header>

      {mutation.data && <QuizResults result={mutation.data} nextItem={nextItem} onRetry={() => { setAnswers({}); setActiveIdx(0); mutation.reset(); }} onRetryMissed={handleRetryMissed} />}
      {mutation.error && <p className="rounded border border-danger bg-danger/10 p-3 text-sm text-danger">{mutation.error.message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {visibleQuestions.map(({ q, idx }) => (
          <QuizQuestionCard
            key={q.id}
            index={idx}
            question={q}
            selectedIndex={answers[q.id]}
            flagged={flagged[q.id]}
            result={mutation.data?.results.find((r) => r.questionId === q.id)}
            onSelect={(optIdx) => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
            onToggleFlag={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
          />
        ))}

        {!mutation.data && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {viewMode === "focus" && totalCount > 1 && (
              <div className="flex gap-2">
                <button type="button" disabled={activeIdx === 0} onClick={() => setActiveIdx((i) => i - 1)} className="inline-flex items-center gap-1 rounded border border-line px-3 py-2 text-xs font-bold text-ink disabled:opacity-40"><ChevronLeft className="h-3.5 w-3.5" /> Prev</button>
                <button type="button" disabled={activeIdx >= totalCount - 1} onClick={() => setActiveIdx((i) => i + 1)} className="inline-flex items-center gap-1 rounded border border-line px-3 py-2 text-xs font-bold text-ink disabled:opacity-40">Next <ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
            )}
            <button type="submit" disabled={!allAnswered || mutation.isPending} className="fcc-btn-primary ml-auto px-6 py-2.5 text-sm font-bold disabled:opacity-50">
              {mutation.isPending ? "Grading..." : `Submit Quiz (${answeredCount}/${totalCount})`}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
