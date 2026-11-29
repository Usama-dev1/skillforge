"use client";

import { useState } from "react";
import type { ChallengeItem } from "@/features/curriculum/types";
import type { NextItemLink, StepNavItem } from "../types";
import { useCodeRunner } from "../hooks/useCodeRunner";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { InstructionPane } from "./InstructionPane";
import { CodeEditorPane } from "./CodeEditorPane";
import { PreviewFrame } from "./PreviewFrame";
import { ConsolePane } from "./ConsolePane";
import { CompletionModal } from "./CompletionModal";

type WorkspaceShellProps = {
  courseSlug: string;
  blockSlug: string;
  challenge: ChallengeItem;
  nextItem: NextItemLink;
  blockSteps?: StepNavItem[];
};

export function WorkspaceShell({
  courseSlug,
  blockSlug,
  challenge,
  nextItem,
  blockSteps = [],
}: WorkspaceShellProps) {
  const [rightPane, setRightPane] = useState<"preview" | "console">(
    challenge.language === "javascript" ? "console" : "preview",
  );
  const [mobileTab, setMobileTab] = useState<"learn" | "code" | "output">("learn");
  const runner = useCodeRunner(challenge, courseSlug, blockSlug);
  const errorCount = runner.consoleLogs.filter((l) => l.level === "error").length;

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col bg-surface">
      <WorkspaceHeader
        courseSlug={courseSlug}
        blockSlug={blockSlug}
        currentSlug={challenge.slug}
        title={challenge.title}
        files={challenge.files}
        modifiedFiles={runner.modifiedFiles}
        activeFile={runner.activeFile}
        onSelectFile={runner.setActiveFile}
        rightPane={rightPane}
        onSelectRightPane={setRightPane}
        consoleErrorCount={errorCount}
        blockSteps={blockSteps}
      />

      <div className="grid grid-cols-3 border-b border-line bg-surface-secondary text-xs font-bold lg:hidden">
        {(["learn", "code", "output"] as const).map((tab) => (
          <button key={tab} type="button" onClick={() => setMobileTab(tab)} className={`py-2.5 capitalize ${mobileTab === tab ? "border-b-2 border-link text-link" : "text-ink-muted"}`}>
            {tab === "output" ? (rightPane === "preview" ? "Preview" : "Console") : tab}
          </button>
        ))}
      </div>

      <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-2">
        <div className={`${mobileTab === "learn" ? "block" : "hidden"} h-full overflow-hidden border-r border-line lg:block`}>
          <InstructionPane
            challenge={challenge}
            testResults={runner.testResults}
            isRunning={runner.isRunning}
            onRunPreview={runner.runPreview}
            onRunTests={runner.runTests}
            onReset={runner.resetCode}
          />
        </div>

        <div className={`${mobileTab === "learn" ? "hidden" : "grid"} h-full grid-rows-1 overflow-hidden lg:grid lg:grid-rows-2`}>
          <div className={`${mobileTab === "output" ? "hidden" : "block"} h-full overflow-hidden lg:block`}>
            <CodeEditorPane
              fileName={runner.activeFile}
              value={runner.files[runner.activeFile] ?? ""}
              starterValue={challenge.seed[runner.activeFile] ?? ""}
              onChange={(val) => runner.updateFile(runner.activeFile, val)}
              onRunTests={runner.runTests}
            />
          </div>
          <div className={`${mobileTab === "code" ? "hidden" : "block"} h-full overflow-hidden lg:block`}>
            <div className={rightPane === "preview" ? "h-full" : "hidden"}>
              <PreviewFrame srcDoc={runner.srcDoc} onRefresh={runner.runPreview} />
            </div>
            {rightPane === "console" && (
              <ConsolePane logs={runner.consoleLogs} onClear={runner.clearConsole} />
            )}
          </div>
        </div>
      </div>

      <CompletionModal isOpen={runner.isComplete} title={challenge.title} nextItem={nextItem} onClose={() => runner.setIsComplete(false)} />
    </div>
  );
}
