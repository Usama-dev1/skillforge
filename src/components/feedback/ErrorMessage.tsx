import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/Button";

type ErrorMessageProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export function ErrorMessage({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
}: ErrorMessageProps) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 p-8 text-center">
      <AlertTriangle className="h-8 w-8 text-danger" aria-hidden="true" />
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <p className="text-sm text-ink-muted">{message}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}
