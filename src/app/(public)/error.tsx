"use client";

import { ErrorMessage } from "@/components/feedback/ErrorMessage";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorMessage
      title="This page failed to load"
      message="Please check your connection and try again."
      onRetry={reset}
    />
  );
}
