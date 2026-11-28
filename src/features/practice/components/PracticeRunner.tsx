"use client";

import Link from "next/link";
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { LearningMarkdown } from "@/features/curriculum/components/LearningMarkdown";
import type { SafePracticeItem } from "@/features/curriculum/types";
import { useSaveProgress } from "@/features/progress/hooks/useProgress";
import { saveGuestProgress } from "@/features/progress/utils/guestProgress";
import type { NextItemLink, SandboxMessage } from "@/features/workspace/types";
import { buildSandboxHtml } from "@/features/workspace/utils/sandboxHtml";
import { useCheckPractice } from "../hooks/useCheckPractice";
import { PracticeDrillCard } from "./PracticeDrillCard";

type PracticeRunnerProps = {
  courseSlug: string;
  blockSlug: string;
  practice: SafePracticeItem;
  nextItem?: NextItemLink;
};

export function PracticeRunner({ courseSlug, blockSlug, practice, nextItem }: PracticeRunnerProps) {
  const userQuery = useCurrentUser();
  const { mutate: saveProgress } = useSaveProgress();
  const checkMutation = useCheckPractice();
  const [index, setIndex] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [streak, setStreak] = useState(0);
  const [answer, setAnswer] = useState("");
  const [codeValue, setCodeValue] = useState("");
  const [sandboxSrc, setSandboxSrc] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  const drill = practice.drills[index];
  const fileName = drill.files?.[0] ?? (drill.language === "javascript" ? "script.js" : drill.language === "css" ? "styles.css" : "index.html");
  useEffect(() => {
    setCodeValue(drill.seed?.[fileName] ?? drill.code ?? "");
    setAnswer("");
    setFeedback(null);
    setShowHint(false);
    setSandboxSrc("");
  }, [drill, fileName]);
  useEffect(() => {
    function onMessage(e: MessageEvent<SandboxMessage>) {
      if (e.data?.type !== "TEST_RESULTS") return;
      const passed = e.data.results.length > 0 && e.data.results.every((r) => r.passed);
      setFeedback({ ok: passed, msg: passed ? "All assertions passed!" : e.data.results[0]?.error ?? "Check failed." });
      if (passed) markSolved(drill.id);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  });
  function markSolved(drillId: string) {
    setStreak((s) => s + 1);
    const nextSolved = { ...solved, [drillId]: true };
    setSolved(nextSolved);
    if (practice.drills.every((d) => nextSolved[d.id])) {
      const payload = { itemId: practice.id, courseSlug, blockSlug, itemSlug: practice.slug, itemType: "practice" as const };
      if (userQuery.data) saveProgress(payload);
      else saveGuestProgress(payload);
    }
  }

  function handleCheckPredict(e: React.FormEvent) {
    e.preventDefault();
    checkMutation.mutate(
      { courseSlug, blockSlug, practiceSlug: practice.slug, drillId: drill.id, answer },
      {
        onSuccess: (res) => {
          setFeedback({
            ok: res.isCorrect,
            msg: res.isCorrect ? res.explanation || "Correct!" : `Expected "${res.expectedOutput}". ${res.explanation}`,
          });
          if (res.isCorrect) markSolved(drill.id);
          else setStreak(0);
        },
      },
    );
  }

  const completedCount = Object.values(solved).filter(Boolean).length;
  const allDone = completedCount === practice.drills.length && practice.drills.length > 0;

  return (
    <div className="fcc-container-narrow py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs font-bold uppercase text-warning">Practice Drills</span>
          <h1 className="mt-1 text-2xl font-black text-ink">{practice.title}</h1>
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-secondary px-3 py-1 text-ink">
            <Flame className="h-3.5 w-3.5 text-warning" /> Streak: {streak}
          </span>
          <span className="text-ink-muted">{completedCount} / {practice.drills.length} solved</span>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {practice.drills.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setIndex(idx)}
            className={`rounded-full border px-3 py-1 text-xs font-bold ${
              idx === index ? "border-link bg-gold text-white" : solved[d.id] ? "border-success bg-success-bg text-success" : "border-line text-ink-muted"
            }`}
          >
            Drill {idx + 1}
          </button>
        ))}
      </div>

      <PracticeDrillCard
        drill={drill}
        fileName={fileName}
        codeValue={codeValue}
        answer={answer}
        showHint={showHint}
        isChecking={checkMutation.isPending}
        feedback={feedback}
        onCodeChange={setCodeValue}
        onAnswerChange={setAnswer}
        onToggleHint={() => setShowHint((h) => !h)}
        onCheckCode={() => { setFeedback(null); setSandboxSrc(buildSandboxHtml({ [fileName]: codeValue }, drill.tests ?? [], "test")); }}
        onCheckPredict={handleCheckPredict}
      />

      {allDone && (
        <div className="fcc-card flex flex-wrap items-center justify-between gap-3 border-2 border-success p-4">
          <span className="font-bold text-success">Practice Set Complete!</span>
          <Link href={nextItem?.href ?? "/learn"} className="fcc-btn-primary px-4 py-2 text-xs font-bold">
            {nextItem ? `Continue to ${nextItem.title}` : "Back to Curriculum"}
          </Link>
        </div>
      )}

      {(practice.diagrams.length > 0 || practice.charts.length > 0 || practice.examples.length > 0) && (
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase text-ink-muted">Reference Diagrams & Charts</h3>
          <LearningMarkdown diagrams={practice.diagrams} charts={practice.charts} examples={practice.examples} />
        </section>
      )}

      {sandboxSrc && <iframe title="Practice Drill Sandbox" sandbox="allow-scripts" srcDoc={sandboxSrc} className="hidden" />}
    </div>
  );
}
