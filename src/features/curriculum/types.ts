import type { DiagramBlock, LearningVisuals } from "./visualTypes";

export type { ChartBlock, ChartRow, DiagramBlock, LearningVisuals, WorkedExample } from "./visualTypes";

export type ItemType = "workshop" | "lab" | "quiz" | "practice";
export type CodeLanguage = "html" | "css" | "javascript";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type CurriculumTest = {
  text: string;
  code: string;
};

export type ChallengeFiles = Record<string, string>;

export type ChallengeItem = LearningVisuals & {
  id: string;
  title: string;
  slug: string;
  type: "workshop" | "lab";
  order: number;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  tags: string[];
  language: CodeLanguage;
  files: string[];
  description: string;
  userStories: string[];
  hints: string[];
  seed: ChallengeFiles;
  tests: CurriculumTest[];
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  code?: string;
  diagram?: DiagramBlock;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizItem = LearningVisuals & {
  id: string;
  title: string;
  slug: string;
  type: "quiz";
  order: number;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  tags: string[];
  passingScore: number;
  questions: QuizQuestion[];
};

export type PracticeDrill = {
  id: string;
  title: string;
  kind: "code" | "predict";
  prompt: string;
  code?: string;
  language?: CodeLanguage;
  files?: string[];
  seed?: ChallengeFiles;
  hints: string[];
  tests?: CurriculumTest[];
  expectedOutput?: string;
  explanation?: string;
};

export type PracticeItem = LearningVisuals & {
  id: string;
  title: string;
  slug: string;
  type: "practice";
  order: number;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  tags: string[];
  drills: PracticeDrill[];
};

export type CurriculumItem = ChallengeItem | QuizItem | PracticeItem;
export type SafeQuizQuestion = Omit<QuizQuestion, "correctIndex" | "explanation">;
export type SafeQuizItem = Omit<QuizItem, "questions"> & { questions: SafeQuizQuestion[] };
export type SafePracticeDrill = Omit<PracticeDrill, "expectedOutput" | "explanation">;
export type SafePracticeItem = Omit<PracticeItem, "drills"> & { drills: SafePracticeDrill[] };
export type SafeCurriculumItem = ChallengeItem | SafeQuizItem | SafePracticeItem;

export type ItemSummary = {
  id: string;
  title: string;
  slug: string;
  type: ItemType;
  order: number;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
};

export type BlockSummary = {
  id: string;
  title: string;
  slug: string;
  type: ItemType;
  order: number;
  summary: string;
  items: ItemSummary[];
};

export type CourseSummary = LearningVisuals & {
  id: string;
  title: string;
  slug: string;
  order: number;
  icon: string;
  summary: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  guideMarkdown?: string;
  blocks: BlockSummary[];
};

export type CurriculumTree = CourseSummary[];

export type CurriculumSearchResult = {
  courseSlug: string;
  courseTitle: string;
  blockSlug: string;
  blockTitle: string;
  itemSlug: string;
  itemTitle: string;
  type: ItemType;
};
