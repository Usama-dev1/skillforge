"use client";

import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { buildSandboxHtml } from "@/features/workspace/utils/sandboxHtml";
import type { SandboxMessage, TestResult } from "@/features/workspace/types";
import { serializeChallengeMarkdown } from "../services/markdownSerializer";

type ChallengeBuilderProps = {
  initialType: "workshop" | "lab";
  onGenerated: (meta: { slug: string; title: string; order: number; difficulty: "beginner" | "intermediate" | "advanced"; estimatedMinutes: number; markdown: string }) => void;
};

export function ChallengeBuilder({ initialType, onGenerated }: ChallengeBuilderProps) {
  const [title, setTitle] = useState("Build a Centered Card");
  const [slug, setSlug] = useState("step-01");
  const [language, setLanguage] = useState<"html" | "css" | "javascript">("html");
  const [description, setDescription] = useState("Add a heading inside `.card`.");
  const [seedHtml, setSeedHtml] = useState("<div class=\"card\">\n  <!-- code here -->\n</div>");
  const [solHtml, setSolHtml] = useState("<div class=\"card\">\n  <h1>Hello</h1>\n</div>");
  const [testText, setTestText] = useState("Contains an h1 inside .card");
  const [testCode, setTestCode] = useState("assert(document.querySelector('.card h1') !== null, 'Add h1 inside .card');");
  const [diagramTitle, setDiagramTitle] = useState("Card Box Diagram");
  const [diagramBody, setDiagramBody] = useState("[ .card ] --> [ <h1> ]");
  const [sandboxSrc, setSandboxSrc] = useState("");
  const [results, setResults] = useState<TestResult[]>([]);

  useEffect(() => {
    function onMsg(e: MessageEvent<SandboxMessage>) {
      if (e.data?.type === "TEST_RESULTS") setResults(e.data.results);
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, []);

  function runSandboxTest() {
    setResults([]);
    setSandboxSrc(buildSandboxHtml({ "index.html": solHtml }, [{ text: testText, code: testCode }]));
  }

  function handleBuild() {
    const markdown = serializeChallengeMarkdown({
      id: `${slug}-${Date.now()}`,
      title,
      slug,
      type: initialType,
      order: 1,
      language,
      difficulty: "beginner",
      estimatedMinutes: 10,
      description,
      userStories: [testText],
      hints: ["Check your element selector."],
      files: ["index.html"],
      seed: { "index.html": seedHtml },
      tests: [{ text: testText, code: testCode }],
      solution: { "index.html": solHtml },
      diagramTitle,
      diagramBody,
    });
    onGenerated({ slug, title, order: 1, difficulty: "beginner", estimatedMinutes: 10, markdown });
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="rounded border border-line bg-surface-tertiary px-3 py-2 text-sm text-ink" />
        <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="step-01" className="rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-sm text-ink" />
        <select value={language} onChange={(e) => setLanguage(e.target.value as "html" | "css" | "javascript")} className="rounded border border-line bg-surface-tertiary px-2 py-2 text-sm text-ink">
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="javascript">JavaScript</option>
        </select>
      </div>

      <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="w-full rounded border border-line bg-surface-tertiary p-2 text-sm text-ink" />

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="text-xs font-bold text-ink-muted">Seed HTML/Code</label>
          <textarea rows={4} value={seedHtml} onChange={(e) => setSeedHtml(e.target.value)} className="mt-1 w-full rounded border border-line bg-surface-tertiary p-2 font-mono text-xs text-ink" />
        </div>
        <div>
          <label className="text-xs font-bold text-ink-muted">Solution HTML/Code (Tested in Sandbox)</label>
          <textarea rows={4} value={solHtml} onChange={(e) => setSolHtml(e.target.value)} className="mt-1 w-full rounded border border-line bg-surface-tertiary p-2 font-mono text-xs text-ink" />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input value={testText} onChange={(e) => setTestText(e.target.value)} placeholder="Assertion description" className="rounded border border-line bg-surface-tertiary px-3 py-2 text-xs text-ink" />
        <input value={testCode} onChange={(e) => setTestCode(e.target.value)} placeholder="assert(...)" className="rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-xs text-ink" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input value={diagramTitle} onChange={(e) => setDiagramTitle(e.target.value)} placeholder="Diagram title" className="rounded border border-line bg-surface-tertiary px-3 py-2 text-xs text-ink" />
        <input value={diagramBody} onChange={(e) => setDiagramBody(e.target.value)} placeholder="ASCII diagram" className="rounded border border-line bg-surface-tertiary px-3 py-2 font-mono text-xs text-ink" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={runSandboxTest} className="inline-flex items-center gap-1.5 rounded border border-line bg-surface-secondary px-3 py-1.5 text-xs font-bold text-ink hover:bg-surface-tertiary">
          <Play className="h-3.5 w-3.5" /> Test Solution in Sandbox
        </button>
        <button type="button" onClick={handleBuild} className="fcc-btn-primary px-4 py-1.5 text-xs font-bold">
          Generate Markdown & Apply
        </button>
        {results.length > 0 && (
          <span className={`text-xs font-bold ${results.every((r) => r.passed) ? "text-success" : "text-danger"}`}>
            {results.every((r) => r.passed) ? "Sandbox Check Passed!" : results[0]?.error || "Test failed"}
          </span>
        )}
      </div>

      {sandboxSrc && (
        <iframe title="Admin sandbox verification" sandbox="allow-scripts" srcDoc={sandboxSrc} className="hidden" />
      )}
    </div>
  );
}
