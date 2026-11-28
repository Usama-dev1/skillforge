"use client";

import { Monitor, RefreshCw, Smartphone, Tablet } from "lucide-react";
import { useState } from "react";

type PreviewFrameProps = {
  srcDoc: string;
  onRefresh?: () => void;
};

type ViewportMode = "100%" | "768px" | "375px";

export function PreviewFrame({ srcDoc, onRefresh }: PreviewFrameProps) {
  const [viewport, setViewport] = useState<ViewportMode>("100%");

  return (
    <div className="flex h-full flex-col bg-surface-tertiary">
      <div className="flex items-center justify-between border-b border-line bg-surface-secondary px-3 py-1 text-xs">
        <span className="font-semibold text-ink-muted">Live Sandboxed Preview</span>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setViewport("100%")} aria-label="Desktop preview" className={`rounded p-1 ${viewport === "100%" ? "bg-surface-tertiary text-link" : "text-ink-muted"}`}>
            <Monitor className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setViewport("768px")} aria-label="Tablet preview" className={`rounded p-1 ${viewport === "768px" ? "bg-surface-tertiary text-link" : "text-ink-muted"}`}>
            <Tablet className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setViewport("375px")} aria-label="Mobile preview" className={`rounded p-1 ${viewport === "375px" ? "bg-surface-tertiary text-link" : "text-ink-muted"}`}>
            <Smartphone className="h-3.5 w-3.5" />
          </button>
          {onRefresh && (
            <button type="button" onClick={onRefresh} aria-label="Refresh preview" className="ml-1 rounded p-1 text-ink-muted hover:text-ink">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-2 flex justify-center">
        {!srcDoc ? (
          <div className="flex h-full w-full items-center justify-center rounded bg-white p-6 text-sm text-slate-600">
            Click &ldquo;Check Code&rdquo; or type to see the live preview.
          </div>
        ) : (
          <iframe
            title="Challenge Preview"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            style={{ width: viewport }}
            className="h-full max-w-full rounded border border-line bg-white transition-all"
          />
        )}
      </div>
    </div>
  );
}
