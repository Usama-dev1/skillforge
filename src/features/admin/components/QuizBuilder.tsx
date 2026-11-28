"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { serializeQuizMarkdown, type QuizQuestionDraft } from "../services/markdownSerializer";

type QuizBuilderProps = {
  onGenerated: (meta: { slug: string; title: string; order: number; difficulty: "beginner" | "intermediate" | "advanced"; estimatedMinutes: number; markdown: string }) => void;
};

export function QuizBuilder({ onGenerated }: QuizBuilderProps) {
  const [title, setTitle] = useState("HTML Fundamentals Quiz");
  const [slug, setSlug] = useState("quiz");
  const [passingScore, setPassingScore] = useState(80);
  const [questions, setQuestions] = useState<QuizQuestionDraft[]>([
    {
      prompt: "Which tag represents the main content?",
      code: "",
      options: ["<div>", "<main>", "<section>", "<span>"],
      correctIndex: 1,
      explanation: "<main> identifies the primary content of the document.",
    },
  ]);

  function updateQ(idx: number, patch: Partial<QuizQuestionDraft>) {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  }

  function handleBuild() {
    const markdown = serializeQuizMarkdown({
      id: `${slug}-${Date.now()}`,
      title,
      slug,
      order: 1,
      difficulty: "beginner",
      estimatedMinutes: 10,
      passingScore,
      questions,
    });
    onGenerated({ slug, title, order: 1, difficulty: "beginner", estimatedMinutes: 10, markdown });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quiz Title" className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" />
        <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="quiz" className="rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-sm text-ink" />
        <input type="number" min={50} max={100} value={passingScore} onChange={(e) => setPassingScore(Number(e.target.value))} className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" aria-label="Passing score" />
      </div>

      {questions.map((q, idx) => (
        <div key={idx} className="rounded border border-line bg-surface p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink">Question {idx + 1}</span>
            {questions.length > 1 && (
              <button type="button" onClick={() => setQuestions((p) => p.filter((_, i) => i !== idx))} className="text-danger">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <input value={q.prompt} onChange={(e) => updateQ(idx, { prompt: e.target.value })} placeholder="Question prompt" className="w-full rounded border border-line bg-surface-tertiary px-2.5 py-1.5 text-xs text-ink" />
          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, oIdx) => (
              <div key={oIdx} className="flex items-center gap-2">
                <input type="radio" name={`correct-${idx}`} checked={q.correctIndex === oIdx} onChange={() => updateQ(idx, { correctIndex: oIdx })} />
                <input value={opt} onChange={(e) => updateQ(idx, { options: q.options.map((o, k) => (k === oIdx ? e.target.value : o)) })} className="w-full rounded border border-line bg-surface-tertiary px-2 py-1 text-xs text-ink" />
              </div>
            ))}
          </div>
          <input value={q.explanation} onChange={(e) => updateQ(idx, { explanation: e.target.value })} placeholder="Explanation shown after submit" className="w-full rounded border border-line bg-surface-tertiary px-2.5 py-1.5 text-xs text-ink" />
        </div>
      ))}

      <div className="flex gap-2">
        <button type="button" onClick={() => setQuestions((p) => [...p, { prompt: "New question", options: ["A", "B", "C", "D"], correctIndex: 0, explanation: "Because A." }])} className="inline-flex items-center gap-1 rounded border border-line px-3 py-1.5 text-xs font-bold text-ink">
          <Plus className="h-3.5 w-3.5" /> Add Question
        </button>
        <button type="button" onClick={handleBuild} className="fcc-btn-primary px-4 py-1.5 text-xs font-bold">
          Generate Quiz Markdown & Apply
        </button>
      </div>
    </div>
  );
}
