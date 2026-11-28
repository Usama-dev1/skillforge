"use client";

import { ErrorMessage } from "@/components/feedback/ErrorMessage";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorMessage
      title="We couldn't load your account"
      message="Please try again in a moment."
      onRetry={reset}
    />
  );
}
