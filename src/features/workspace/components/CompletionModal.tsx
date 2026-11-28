"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { NextItemLink } from "../types";

type CompletionModalProps = {
  isOpen: boolean;
  title: string;
  nextItem: NextItemLink;
  onClose: () => void;
};

export function CompletionModal({
  isOpen,
  title,
  nextItem,
  onClose,
}: CompletionModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="completion-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    >
      <div className="w-full max-w-md rounded border border-line bg-surface p-6 text-center shadow-xl">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
        <h2 id="completion-title" className="mt-3 text-xl font-black text-ink">
          All Tests Passed!
        </h2>
        <p className="mt-1 text-sm text-ink-muted">You completed {title}.</p>

        <div className="mt-6 flex flex-col gap-2">
          {nextItem ? (
            <Link href={nextItem.href} className="fcc-btn-primary py-2.5 text-sm font-bold">
              Submit and go to {nextItem.title}
            </Link>
          ) : (
            <Link href="/learn" className="fcc-btn-primary py-2.5 text-sm font-bold">
              Back to Curriculum
            </Link>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-line py-2 text-sm text-ink-muted hover:text-ink"
          >
            Keep Coding
          </button>
        </div>
      </div>
    </div>
  );
}
