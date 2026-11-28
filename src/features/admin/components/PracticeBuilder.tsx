"use client";

import { useState } from "react";
import { serializePracticeMarkdown } from "../services/markdownSerializer";

type PracticeBuilderProps = {
  onGenerated: (meta: { slug: string; title: string; order: number; difficulty: "beginner" | "intermediate" | "advanced"; estimatedMinutes: number; markdown: string }) => void;
};

export function PracticeBuilder({ onGenerated }: PracticeBuilderProps) {
  const [title, setTitle] = useState("Quick Logic Drills");
  const [slug, setSlug] = useState("practice");
  const [kind, setKind] = useState<"code" | "predict">("predict");
  const [drillTitle, setDrillTitle] = useState("Array Map Output");
  const [prompt, setPrompt] = useState("What does this expression evaluate to?");
  const [code, setCode] = useState("console.log([1, 2, 3].map(n => n * 2).join(','));");
  const [expectedOutput, setExpectedOutput] = useState("2,4,6");
  const [explanation, setExplanation] = useState("map multiplies each element by 2 and join combines with commas.");

  function handleBuild() {
    const markdown = serializePracticeMarkdown({
      id: `${slug}-${Date.now()}`,
      title,
      slug,
      order: 1,
      difficulty: "beginner",
      estimatedMinutes: 10,
      drills: [
        {
          title: drillTitle,
          kind,
          language: "javascript",
          prompt,
          code,
          fileName: "script.js",
          hints: ["Trace each element one by one."],
          testText: "Passes practice check",
          testCode: "assert(true);",
          expectedOutput,
          explanation,
        },
      ],
    });
    onGenerated({ slug, title, order: 1, difficulty: "beginner", estimatedMinutes: 10, markdown });
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Practice Title" className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" />
        <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="practice" className="rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-sm text-ink" />
        <select value={kind} onChange={(e) => setKind(e.target.value as "code" | "predict")} className="rounded border border-line bg-surface-tertiary px-2 py-2 text-sm text-ink">
          <option value="predict">Predict Output</option>
          <option value="code">Code Drill</option>
        </select>
      </div>
      <input value={drillTitle} onChange={(e) => setDrillTitle(e.target.value)} placeholder="Drill Title" className="w-full rounded border border-line bg-surface-tertiary px-3 py-1.5 text-sm text-ink" />
      <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Prompt" className="w-full rounded border border-line bg-surface-tertiary px-3 py-1.5 text-sm text-ink" />
      <textarea rows={3} value={code} onChange={(e) => setCode(e.target.value)} className="w-full rounded border border-line bg-surface-tertiary p-2 font-mono text-xs text-ink" />
      {kind === "predict" && (
        <div className="grid gap-2 sm:grid-cols-2">
          <input value={expectedOutput} onChange={(e) => setExpectedOutput(e.target.value)} placeholder="Expected Output" className="rounded border border-line bg-surface-tertiary px-3 py-1.5 font-mono text-xs text-ink" />
          <input value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder="Explanation" className="rounded border border-line bg-surface-tertiary px-3 py-1.5 text-xs text-ink" />
        </div>
      )}
      <button type="button" onClick={handleBuild} className="fcc-btn-primary px-4 py-1.5 text-xs font-bold">
        Generate Practice Markdown & Apply
      </button>
    </div>
  );
}
