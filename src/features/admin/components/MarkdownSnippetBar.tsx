"use client";

import { BarChart3, Code2, GitCommitHorizontal, MessageSquareQuote, Table, Workflow } from "lucide-react";

const SNIPPETS = [
  {
    label: "Diagram",
    icon: Workflow,
    text: '\n```diagram title="Concept Flow" caption="Step-by-step architecture."\n[ Input ] -> [ Process ] -> [ Output ]\n```\n',
  },
  {
    label: "Bar Chart",
    icon: BarChart3,
    text: '\n```chart title="Priority Scale" type="bar" unit="pts"\nHigh | 100 | Top weight\nMedium | 50 | Standard\n```\n',
  },
  {
    label: "Steps",
    icon: GitCommitHorizontal,
    text: '\n```chart title="Workflow Steps" type="steps"\nStep 1 | Describe first action.\nStep 2 | Describe second action.\n```\n',
  },
  {
    label: "Matrix",
    icon: Table,
    text: '\n```chart title="Comparison" type="matrix"\nFeature | Option A | Option B\nSpeed | Fast | Moderate\n```\n',
  },
  {
    label: "Example",
    icon: Code2,
    text: '\n## Examples\n\n### Worked Example\n```html\n<section><h2>Title</h2></section>\n```\n> **Output:** Renders a semantic section.\n> **Why it works:** Clear structure.\n',
  },
  {
    label: "Callout",
    icon: MessageSquareQuote,
    text: "\n> **Tip:** Add a helpful learner note here.\n",
  },
];

export function MarkdownSnippetBar({ onInsert }: { onInsert: (snippet: string) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line bg-surface-tertiary p-2">
      <span className="px-1.5 text-[11px] font-bold uppercase tracking-wide text-ink-muted">Insert:</span>
      {SNIPPETS.map((s) => {
        const Icon = s.icon;
        return (
          <button
            key={s.label}
            type="button"
            onClick={() => onInsert(s.text)}
            className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink hover:border-link hover:text-link"
          >
            <Icon className="h-3 w-3" aria-hidden="true" />
            {s.label}
          </button>
        );
      })}
    </div>
  );
}
