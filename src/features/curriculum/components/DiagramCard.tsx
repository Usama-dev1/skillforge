"use client";

import { Check, Copy, Workflow } from "lucide-react";
import { useState } from "react";
import type { DiagramBlock } from "../types";

export function DiagramCard({ diagram }: { diagram: DiagramBlock }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(diagram.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable in restricted context.
    }
  }

  return (
    <figure className="rounded-lg border border-line bg-surface-secondary overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-surface-tertiary px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-bold text-ink">
          <Workflow className="h-3.5 w-3.5 text-link" aria-hidden="true" />
          <span>{diagram.title}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${diagram.title} diagram`}
          className="inline-flex items-center gap-1 rounded border border-line bg-surface px-2 py-0.5 text-xs font-medium text-ink-muted hover:text-ink"
        >
          {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
        <code>{diagram.content}</code>
      </pre>
      {diagram.caption && (
        <figcaption className="border-t border-line px-3 py-2 text-xs text-ink-muted">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
}
