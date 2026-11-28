"use client";

import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { QuizSubmissionInput } from "../schemas/quizSchemas";
import type { QuizGradeResult } from "../types";

export function useSubmitQuiz() {
  return useMutation({
    mutationFn: (payload: QuizSubmissionInput) =>
      apiFetch<QuizGradeResult>("/api/v1/quizzes/grade", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
  });
}
