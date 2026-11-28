import "server-only";

import { getQuizForServerGrading } from "@/features/curriculum/services/curriculumRepo";
import { AppError } from "@/lib/api/errors";
import type { QuizSubmissionInput } from "../schemas/quizSchemas";
import type { QuizGradeResult, QuizQuestionResult } from "../types";

// WHY: grading happens strictly on the server so correctIndex and explanations
// are never leaked to the browser before the user submits their answers.
export async function gradeQuiz(input: QuizSubmissionInput): Promise<QuizGradeResult> {
  const item = await getQuizForServerGrading(input.courseSlug, input.blockSlug, input.quizSlug);
  if (!item) {
    throw new AppError(404, "NOT_FOUND", "Quiz not found");
  }

  const results: QuizQuestionResult[] = item.questions.map((question) => {
    const selectedIndex = input.answers[question.id] ?? -1;
    const isCorrect = selectedIndex === question.correctIndex;
    return {
      questionId: question.id,
      selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect,
      explanation: question.explanation,
    };
  });

  const correctCount = results.filter((r) => r.isCorrect).length;
  const totalCount = results.length;
  const score = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);

  return {
    score,
    passingScore: item.passingScore,
    passed: score >= item.passingScore,
    correctCount,
    totalCount,
    results,
  };
}
