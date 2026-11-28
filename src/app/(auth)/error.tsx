"use client";

import { ErrorMessage } from "@/components/feedback/ErrorMessage";

export default function AuthError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorMessage
      title="We couldn't load this form"
      message="Please try again in a moment."
      onRetry={reset}
    />
  );
}
