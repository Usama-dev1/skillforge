"use client";

import { ErrorMessage } from "@/components/feedback/ErrorMessage";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="fcc-container-narrow py-12">
      <ErrorMessage message={error.message} onRetry={reset} />
    </div>
  );
}
