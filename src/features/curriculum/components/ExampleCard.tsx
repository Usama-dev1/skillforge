"use client";

import { Check, Code2, Copy } from "lucide-react";
import { useState } from "react";
import type { WorkedExample } from "../types";

export function ExampleCard({ example }: { example: WorkedExample }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failures in restricted browsers.
    }
  }

  return (
    <article className="rounded-lg border border-line bg-surface-secondary overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-surface-tertiary px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-bold text-ink">
          <Code2 className="h-3.5 w-3.5 text-link" aria-hidden="true" />
          <span>{example.title}</span>
          <span className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] uppercase text-ink-muted">
            {example.language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${example.title} code`}
          className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2 py-0.5 text-xs font-medium text-ink-muted hover:text-ink"
        >
          {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <pre className="overflow-x-auto bg-surface p-3 font-mono text-xs leading-relaxed text-ink">
        <code>{example.code}</code>
      </pre>

      {(example.output || example.explanation) && (
        <div className="space-y-1.5 border-t border-line px-3 py-2.5 text-xs">
          {example.output && (
            <p className="text-ink">
              <strong className="text-success">Output: </strong>
              {example.output}
            </p>
          )}
          {example.explanation && (
            <p className="text-ink-muted">
              <strong className="text-link">Why it works: </strong>
              {example.explanation}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
