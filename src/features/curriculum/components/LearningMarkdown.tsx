"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChartBlock, DiagramBlock, WorkedExample } from "../types";
import { DiagramCard } from "./DiagramCard";
import { ExampleCard } from "./ExampleCard";
import { TextualChart } from "./TextualChart";

type LearningMarkdownProps = {
  markdown?: string;
  diagrams?: DiagramBlock[];
  charts?: ChartBlock[];
  examples?: WorkedExample[];
};

// WHY: renders standard Markdown (tables, code, blockquotes) plus rich
// structured visual blocks (diagrams, textual charts, worked examples) loaded
// uniformly from `.md` curriculum files or DB Markdown rows.
export function LearningMarkdown({
  markdown,
  diagrams = [],
  charts = [],
  examples = [],
}: LearningMarkdownProps) {
  return (
    <div className="space-y-4">
      {markdown && markdown.trim().length > 0 && (
        <div className="prose prose-sm max-w-none text-ink-muted [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-line [&_th]:bg-surface-tertiary [&_th]:px-2.5 [&_th]:py-1.5 [&_th]:text-left [&_th]:text-ink [&_td]:border [&_td]:border-line [&_td]:px-2.5 [&_td]:py-1.5 [&_blockquote]:rounded [&_blockquote]:border-l-4 [&_blockquote]:border-link [&_blockquote]:bg-surface-tertiary [&_blockquote]:px-3 [&_blockquote]:py-2">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
        </div>
      )}

      {diagrams.length > 0 && (
        <div className="space-y-3">
          {diagrams.map((diagram, idx) => (
            <DiagramCard key={`${diagram.title}-${idx}`} diagram={diagram} />
          ))}
        </div>
      )}

      {charts.length > 0 && (
        <div className="space-y-3">
          {charts.map((chart, idx) => (
            <TextualChart key={`${chart.title}-${idx}`} chart={chart} />
          ))}
        </div>
      )}

      {examples.length > 0 && (
        <div className="space-y-3">
          {examples.map((example, idx) => (
            <ExampleCard key={`${example.title}-${idx}`} example={example} />
          ))}
        </div>
      )}
    </div>
  );
}
