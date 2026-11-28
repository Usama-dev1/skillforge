import "server-only";

import { getPracticeForServerGrading } from "@/features/curriculum/services/curriculumRepo";
import { AppError } from "@/lib/api/errors";
import type { CheckPracticeInput } from "../schemas/practiceSchemas";

export type CheckPracticeResult = {
  drillId: string;
  isCorrect: boolean;
  expectedOutput: string;
  explanation: string;
};

// WHY: predict-output drills keep expectedOutput on the server until submitted,
// preventing learners or bots from inspecting answers in GET payloads.
export async function checkPracticeDrill(
  input: CheckPracticeInput,
): Promise<CheckPracticeResult> {
  const item = await getPracticeForServerGrading(
    input.courseSlug,
    input.blockSlug,
    input.practiceSlug,
  );
  if (!item) {
    throw new AppError(404, "NOT_FOUND", "Practice set not found");
  }

  const drill = item.drills.find((d) => d.id === input.drillId);
  if (!drill || drill.kind !== "predict") {
    throw new AppError(404, "NOT_FOUND", "Predict drill not found");
  }

  const expected = (drill.expectedOutput ?? "").trim();
  const normalizedInput = input.answer.trim().replace(/\s+/g, " ");
  const normalizedExpected = expected.replace(/\s+/g, " ");

  return {
    drillId: drill.id,
    isCorrect: normalizedInput === normalizedExpected,
    expectedOutput: expected,
    explanation: drill.explanation ?? "",
  };
}
