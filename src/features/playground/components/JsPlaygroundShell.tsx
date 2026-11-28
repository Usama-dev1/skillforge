"use client";

import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import CodeMirror from "@uiw/react-codemirror";
import { Code2, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { formatCodeSnippet } from "@/features/workspace/utils/formatCode";
import { useUiStore } from "@/store/uiStore";
import { useJsPlayground } from "../hooks/useJsPlayground";
import { ConceptSidebar } from "./ConceptSidebar";
import { PlaygroundConsole } from "./PlaygroundConsole";
import { PlaygroundToolbar } from "./PlaygroundToolbar";

export function JsPlaygroundShell() {
  const theme = useUiStore((state) => state.theme);
  const pg = useJsPlayground();
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawer, setMobileDrawer] = useState(false);
  const [mobileTab, setMobileTab] = useState<"editor" | "console">("editor");

  // WHY: global Ctrl+Enter / Cmd+Enter shortcut lets learners execute code
  // without lifting their hands off the keyboard.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        pg.runCode();
        setMobileTab("console");
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pg]);

  const extensions = [javascript({ jsx: false }), ...(wordWrap ? [EditorView.lineWrapping] : [])];
  const lineCount = pg.code.split("\n").length;

  function handleToggleSidebar() {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileDrawer((prev) => !prev);
      return;
    }
    setSidebarOpen((prev) => !prev);
  }

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col bg-surface">
      <PlaygroundToolbar
        snippetId={pg.snippetId}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleToggleSidebar}
        runState={pg.runState}
        durationMs={pg.durationMs}
        autoRun={pg.autoRun}
        onToggleAutoRun={() => pg.setAutoRun((prev) => !prev)}
        wordWrap={wordWrap}
        onToggleWrap={() => setWordWrap((prev) => !prev)}
        fontSize={fontSize}
        onChangeFontSize={(delta) => setFontSize((prev) => Math.min(22, Math.max(11, prev + delta)))}
        onFormat={() => pg.setCode(formatCodeSnippet(pg.code, "script.js"))}
        onReset={pg.resetCode}
        onRun={() => {
          pg.runCode();
          setMobileTab("console");
        }}
        code={pg.code}
      />

      <div className="flex border-b border-line bg-surface-secondary px-4 py-2 lg:hidden">
        <div className="grid w-full grid-cols-2 gap-2">
          <button type="button" onClick={() => setMobileTab("editor")} className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${mobileTab === "editor" ? "bg-gold text-white" : "border border-line bg-surface text-ink-muted"}`}>
            <Code2 className="h-3.5 w-3.5" /> Editor
          </button>
          <button type="button" onClick={() => setMobileTab("console")} className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold ${mobileTab === "console" ? "bg-gold text-white" : "border border-line bg-surface text-ink-muted"}`}>
            <Terminal className="h-3.5 w-3.5" /> Console ({pg.logs.length})
          </button>
        </div>
      </div>

      {mobileDrawer && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileDrawer(false)} />
          <aside className="relative z-10 h-full w-80 border-r border-line shadow-xl">
            <ConceptSidebar activeId={pg.snippetId} onSelect={pg.selectSnippet} onCloseMobile={() => setMobileDrawer(false)} />
          </aside>
        </div>
      )}

      <div className={`grid flex-1 grid-cols-1 ${sidebarOpen ? "lg:grid-cols-[280px_minmax(0,1fr)]" : ""}`}>
        {sidebarOpen && (
          <aside className="hidden border-r border-line lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-118px)]">
            <ConceptSidebar
              activeId={pg.snippetId}
              onSelect={pg.selectSnippet}
              onCollapseDesktop={() => setSidebarOpen(false)}
            />
          </aside>
        )}

        <main className="grid min-w-0 flex-1 grid-cols-1 gap-4 p-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)]">
          <section
            aria-label="JavaScript editor"
            className={`${mobileTab === "editor" ? "flex" : "hidden"} h-full min-h-[420px] flex-col overflow-hidden rounded-xl border border-line bg-surface-secondary shadow-sm lg:flex`}
          >
            <div className="flex items-center justify-between border-b border-line bg-surface px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                <span className="font-mono font-bold text-ink">main.js</span>
                <span className="rounded bg-surface-tertiary px-1.5 py-0.5 text-[10px] font-bold text-ink-muted">ES2023</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted">
                <span>{lineCount} lines</span>
                <span>{pg.code.length} chars</span>
                <span className="text-success">Draft saved</span>
              </div>
            </div>

            <div className="flex-1 overflow-auto" style={{ fontSize }}>
              <CodeMirror
                value={pg.code}
                height="100%"
                minHeight="420px"
                theme={theme === "dark" ? oneDark : "light"}
                extensions={extensions}
                onChange={(val) => pg.setCode(val)}
              />
            </div>
          </section>

          <div className={`${mobileTab === "console" ? "block" : "hidden"} h-full lg:block`}>
            <PlaygroundConsole logs={pg.logs} runState={pg.runState} durationMs={pg.durationMs} onClear={pg.clearLogs} />
          </div>
        </main>
      </div>

      {/* WHY: hidden iframe with sandbox="allow-scripts" (no allow-same-origin) isolates user JS completely. */}
      <iframe title="JavaScript execution sandbox" sandbox="allow-scripts" srcDoc={pg.srcDoc} className="hidden" aria-hidden="true" />
    </div>
  );
}
