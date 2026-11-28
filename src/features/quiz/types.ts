export type QuizQuestionResult = {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
};

export type QuizGradeResult = {
  score: number;
  passingScore: number;
  passed: boolean;
  correctCount: number;
  totalCount: number;
  results: QuizQuestionResult[];
};
