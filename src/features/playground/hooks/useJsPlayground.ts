"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PLAYGROUND_SNIPPETS } from "../data/playgroundSnippets";
import type { PlaygroundLogEntry, PlaygroundLogLevel, RunState } from "../types";
import { buildJsSandboxHtml } from "../utils/jsSandboxHtml";

const STORAGE_KEY = "skillforge:js-playground:draft";
const TIMEOUT_MS = 3000;

function nowLabel(): string {
  return new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export function useJsPlayground() {
  const [snippetId, setSnippetId] = useState(PLAYGROUND_SNIPPETS[0].id);
  const [code, setCode] = useState(PLAYGROUND_SNIPPETS[0].code);
  const [srcDoc, setSrcDoc] = useState("");
  const [logs, setLogs] = useState<PlaygroundLogEntry[]>([]);
  const [runState, setRunState] = useState<RunState>("idle");
  const [durationMs, setDurationMs] = useState<number | null>(null);
  const [autoRun, setAutoRun] = useState(false);

  const runIdRef = useRef(0);
  const logSeqRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setCode(saved);
    } catch {
      // Ignore storage errors in private browsing.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore quota errors.
    }
  }, [code]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const runCode = useCallback(
    (sourceOverride?: string) => {
      stopTimer();
      const nextId = runIdRef.current + 1;
      runIdRef.current = nextId;
      setLogs([]);
      setDurationMs(null);
      setRunState("running");
      setSrcDoc(buildJsSandboxHtml(sourceOverride ?? code, nextId));

      // WHY: kill infinite loops after 3s by clearing srcDoc so the tab never freezes.
      timerRef.current = setTimeout(() => {
        if (runIdRef.current !== nextId) return;
        setSrcDoc("");
        setRunState("error");
        setLogs((prev) => [
          ...prev,
          { id: ++logSeqRef.current, level: "error", message: "Execution timed out after 3 seconds (possible infinite loop).", timestamp: nowLabel() },
        ]);
      }, TIMEOUT_MS);
    },
    [code, stopTimer],
  );

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      const data = event.data as { runId?: number; type?: string; level?: PlaygroundLogLevel; message?: string; ok?: boolean; durationMs?: number } | null;
      if (!data || data.runId !== runIdRef.current) return;

      if (data.type === "PG_LOG" && data.message !== undefined) {
        setLogs((prev) => [...prev, { id: ++logSeqRef.current, level: data.level ?? "log", message: data.message ?? "", timestamp: nowLabel() }]);
      }
      if (data.type === "PG_DONE") {
        stopTimer();
        setDurationMs(data.durationMs ?? 0);
        setRunState(data.ok ? "done" : "error");
      }
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      stopTimer();
    };
  }, [stopTimer]);

  useEffect(() => {
    if (!autoRun) return;
    const id = setTimeout(() => runCode(), 500);
    return () => clearTimeout(id);
  }, [autoRun, code, runCode]);

  function selectSnippet(id: string) {
    const found = PLAYGROUND_SNIPPETS.find((s) => s.id === id);
    if (!found) return;
    setSnippetId(found.id);
    setCode(found.code);
    runCode(found.code);
  }

  function resetCode() {
    const found = PLAYGROUND_SNIPPETS.find((s) => s.id === snippetId) ?? PLAYGROUND_SNIPPETS[0];
    setCode(found.code);
    setLogs([]);
    setRunState("idle");
    setDurationMs(null);
  }

  return {
    snippetId,
    code,
    setCode,
    srcDoc,
    logs,
    clearLogs: () => setLogs([]),
    runState,
    durationMs,
    autoRun,
    setAutoRun,
    runCode,
    selectSnippet,
    resetCode,
  };
}
