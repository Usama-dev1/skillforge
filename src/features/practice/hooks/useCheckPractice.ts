"use client";

import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { CheckPracticeInput } from "../schemas/practiceSchemas";
import type { CheckPracticeResult } from "../services/checkPracticeService";

export function useCheckPractice() {
  return useMutation({
    mutationFn: (payload: CheckPracticeInput) =>
      apiFetch<CheckPracticeResult>("/api/v1/practice/check", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
  });
}
