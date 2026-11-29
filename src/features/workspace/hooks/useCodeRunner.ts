"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { useSaveProgress } from "@/features/progress/hooks/useProgress";
import { saveGuestProgress } from "@/features/progress/utils/guestProgress";
import type { ChallengeFiles, ChallengeItem } from "@/features/curriculum/types";
import type { ConsoleEntry, SandboxMessage, TestResult } from "../types";
import { buildSandboxHtml } from "../utils/sandboxHtml";
import { clearCodeDraft, loadCodeDraft, saveCodeDraft } from "./useCodeDrafts";

const SANDBOX_TIMEOUT_MS = 3000;
const PREVIEW_DEBOUNCE_MS = 300;

export function useCodeRunner(challenge: ChallengeItem, courseSlug?: string, blockSlug?: string) {
  const userQuery = useCurrentUser();
  const { mutate: saveProgress } = useSaveProgress();
  const isSignedIn = Boolean(userQuery.data);
  const [files, setFiles] = useState<ChallengeFiles>(() => loadCodeDraft(challenge.id, challenge.seed));
  const [activeFile, setActiveFile] = useState<string>(challenge.files[0] ?? "index.html");
  const [srcDoc, setSrcDoc] = useState<string>(() => buildSandboxHtml(loadCodeDraft(challenge.id, challenge.seed), [], "preview"));
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearRunTimeout = useCallback(() => {
    if (!timeoutRef.current) return;
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
  }, []);

  // WHY: live debounced preview updates the sandbox iframe smoothly as you type
  // without running grading assertions until the learner asks to check code.
  useEffect(() => {
    saveCodeDraft(challenge.id, files);
    const timer = setTimeout(() => {
      setSrcDoc(buildSandboxHtml(files, [], "preview"));
    }, PREVIEW_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [challenge.id, files]);

  useEffect(() => {
    function handleMessage(event: MessageEvent<SandboxMessage>) {
      const data = event.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "CONSOLE") {
        setConsoleLogs((prev) => [...prev, { level: data.level, message: data.message }]);
        return;
      }
      if (data.type === "TEST_RESULTS") {
        clearRunTimeout();
        setIsRunning(false);
        setTestResults(data.results);
        const allPassed = data.results.length > 0 && data.results.every((r) => r.passed);
        setIsComplete(allPassed);
        if (allPassed && courseSlug && blockSlug) {
          const payload = { itemId: challenge.id, courseSlug, blockSlug, itemSlug: challenge.slug, itemType: challenge.type };
          if (isSignedIn) saveProgress(payload);
          else saveGuestProgress(payload);
        }
      }
    }
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      clearRunTimeout();
    };
  }, [blockSlug, challenge.id, challenge.slug, challenge.type, clearRunTimeout, courseSlug, isSignedIn, saveProgress]);

  const updateFile = useCallback((fileName: string, content: string) => {
    setFiles((prev) => ({ ...prev, [fileName]: content }));
  }, []);

  const runPreview = useCallback(() => {
    setConsoleLogs([]);
    setSrcDoc(`${buildSandboxHtml(files, [], "preview")}\n<!-- run:${Date.now()} -->`);
  }, [files]);

  const runTests = useCallback(() => {
    clearRunTimeout();
    setConsoleLogs([]);
    setIsRunning(true);
    setSrcDoc(`${buildSandboxHtml(files, challenge.tests, "test")}\n<!-- run:${Date.now()} -->`);
    timeoutRef.current = setTimeout(() => {
      setIsRunning(false);
      setSrcDoc("");
      setConsoleLogs((prev) => [...prev, { level: "error", message: "Execution timed out after 3 seconds." }]);
    }, SANDBOX_TIMEOUT_MS);
  }, [challenge.tests, clearRunTimeout, files]);

  const resetCode = useCallback(() => {
    clearRunTimeout();
    clearCodeDraft(challenge.id);
    setFiles({ ...challenge.seed });
    setTestResults([]);
    setConsoleLogs([]);
    setSrcDoc(buildSandboxHtml(challenge.seed, [], "preview"));
    setIsComplete(false);
    setIsRunning(false);
  }, [challenge.id, challenge.seed, clearRunTimeout]);

  const modifiedFiles = useMemo(
    () => challenge.files.filter((f) => (files[f] ?? "") !== (challenge.seed[f] ?? "")),
    [challenge.files, challenge.seed, files],
  );

  return {
    files, activeFile, setActiveFile, srcDoc, testResults, consoleLogs,
    clearConsole: () => setConsoleLogs([]), isRunning, isComplete, setIsComplete,
    modifiedFiles, updateFile, runPreview, runTests, resetCode,
  };
}
