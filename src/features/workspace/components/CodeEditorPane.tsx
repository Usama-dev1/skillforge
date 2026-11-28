"use client";

import CodeMirror from "@uiw/react-codemirror";
import { EditorView } from "@codemirror/view";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { Check, Copy, GitCompare, Sparkles, WrapText } from "lucide-react";
import { useState } from "react";
import { useUiStore } from "@/store/uiStore";
import { formatCodeSnippet } from "../utils/formatCode";

type CodeEditorPaneProps = {
  fileName: string;
  value: string;
  starterValue?: string;
  onChange: (value: string) => void;
  onRunTests: () => void;
};

function getLanguageExtension(fileName: string) {
  if (fileName.endsWith(".css")) return css();
  if (fileName.endsWith(".js")) return javascript();
  return html();
}

export function CodeEditorPane({
  fileName,
  value,
  starterValue = "",
  onChange,
  onRunTests,
}: CodeEditorPaneProps) {
  const theme = useUiStore((state) => state.theme);
  const [fontSize, setFontSize] = useState<13 | 15 | 17>(14 as 13 | 15 | 17);
  const [wrap, setWrap] = useState(true);
  const [showStarter, setShowStarter] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable.
    }
  }

  const extensions = [
    getLanguageExtension(fileName),
    ...(wrap ? [EditorView.lineWrapping] : []),
    EditorView.theme({ "&": { fontSize: `${fontSize}px` } }),
  ];

  return (
    <div
      className="flex h-full flex-col overflow-hidden border-b border-line bg-surface"
      onKeyDown={(event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
          event.preventDefault();
          onRunTests();
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-secondary px-3 py-1.5 text-xs">
        <span className="font-mono font-semibold text-ink-muted">{fileName}</span>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => onChange(formatCodeSnippet(value, fileName))} className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 text-ink-muted hover:text-ink" title="Format code">
            <Sparkles className="h-3 w-3" /> Format
          </button>
          <button type="button" onClick={() => setWrap((w) => !w)} className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 ${wrap ? "border-link text-link" : "border-line text-ink-muted"}`} title="Toggle word wrap">
            <WrapText className="h-3 w-3" /> Wrap
          </button>
          <button type="button" onClick={() => setShowStarter((s) => !s)} className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 ${showStarter ? "border-link text-link" : "border-line text-ink-muted"}`}>
            <GitCompare className="h-3 w-3" /> Starter
          </button>
          <select aria-label="Editor font size" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value) as 13 | 15 | 17)} className="rounded border border-line bg-surface px-1.5 py-0.5 text-ink">
            <option value={13}>S</option>
            <option value={15}>M</option>
            <option value={17}>L</option>
          </select>
          <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 text-ink-muted hover:text-ink">
            {copied ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3" />}
          </button>
        </div>
      </div>

      <div className={`grid flex-1 overflow-hidden ${showStarter ? "grid-cols-2 divide-x divide-line" : "grid-cols-1"}`}>
        <div className="h-full overflow-auto">
          <CodeMirror
            value={value}
            height="100%"
            theme={theme === "dark" ? oneDark : "light"}
            extensions={extensions}
            onChange={onChange}
            basicSetup={{ lineNumbers: true, foldGutter: false, bracketMatching: true, closeBrackets: true, highlightActiveLine: true, searchKeymap: true }}
            className="h-full font-mono"
          />
        </div>
        {showStarter && (
          <div className="h-full overflow-auto bg-surface-secondary p-3">
            <p className="mb-2 text-[11px] font-bold uppercase text-ink-muted">Starter Seed (Read-only)</p>
            <pre className="font-mono text-xs text-ink-muted whitespace-pre-wrap">{starterValue}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
