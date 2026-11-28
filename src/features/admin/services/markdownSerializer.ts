import type { ChallengeFiles, CurriculumTest } from "@/features/curriculum/types";

export type ChallengeBuilderPayload = {
  id: string;
  title: string;
  slug: string;
  type: "workshop" | "lab";
  order: number;
  language: "html" | "css" | "javascript";
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  description: string;
  userStories: string[];
  hints: string[];
  files: string[];
  seed: ChallengeFiles;
  tests: CurriculumTest[];
  solution: ChallengeFiles;
  diagramTitle?: string;
  diagramBody?: string;
};

export type QuizQuestionDraft = {
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizBuilderPayload = {
  id: string;
  title: string;
  slug: string;
  order: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  passingScore: number;
  questions: QuizQuestionDraft[];
};

export type PracticeDrillDraft = {
  title: string;
  kind: "code" | "predict";
  language: "html" | "css" | "javascript";
  prompt: string;
  code: string;
  fileName: string;
  hints: string[];
  testText?: string;
  testCode?: string;
  expectedOutput?: string;
  explanation: string;
};

export type PracticeBuilderPayload = {
  id: string;
  title: string;
  slug: string;
  order: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  estimatedMinutes: number;
  drills: PracticeDrillDraft[];
};

function langExt(fileName: string): string {
  if (fileName.endsWith(".css")) return "css";
  if (fileName.endsWith(".js")) return "js";
  return "html";
}

export function serializeChallengeMarkdown(p: ChallengeBuilderPayload): string {
  const filesYaml = p.files.map((f) => `  - ${f}`).join("\n");
  const stories = p.userStories.filter(Boolean).map((s) => `- ${s}`).join("\n");
  const hints = p.hints.filter(Boolean).map((h) => `- ${h}`).join("\n");
  const seedBlocks = p.files
    .map((f) => `\`\`\`${langExt(f)} title="${f}"\n${p.seed[f] ?? ""}\n\`\`\``)
    .join("\n\n");
  const testBlocks = p.tests
    .map((t) => `- ${t.text}\n\`\`\`js\n${t.code}\n\`\`\``)
    .join("\n");
  const solBlocks = p.files
    .map((f) => `\`\`\`${langExt(f)} title="${f}"\n${p.solution[f] ?? ""}\n\`\`\``)
    .join("\n\n");
  const diagram = p.diagramBody?.trim()
    ? `\n\n\`\`\`diagram title="${p.diagramTitle || "Concept Diagram"}"\n${p.diagramBody.trim()}\n\`\`\``
    : "";

  return [
    `---\nid: ${p.id}\ntitle: ${p.title}\nslug: ${p.slug}\ntype: ${p.type}\norder: ${p.order}\ndifficulty: ${p.difficulty}\nestimatedMinutes: ${p.estimatedMinutes}\nlanguage: ${p.language}\nfiles:\n${filesYaml}\n---`,
    `## Description\n${p.description.trim()}${diagram}`,
    stories ? `## User Stories\n${stories}` : "",
    hints ? `## Hints\n${hints}` : "",
    `## Seed\n${seedBlocks}`,
    `## Tests\n${testBlocks}`,
    `## Solution\n${solBlocks}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function serializeQuizMarkdown(p: QuizBuilderPayload): string {
  const qBlocks = p.questions.map((q, idx) => {
    const code = q.code?.trim() ? `\n\n\`\`\`js\n${q.code.trim()}\n\`\`\`` : "";
    const opts = q.options
      .map((opt, oIdx) => `- [${oIdx === q.correctIndex ? "x" : " "}] ${opt}`)
      .join("\n");
    return `## Question ${idx + 1}\n${q.prompt.trim()}${code}\n\n${opts}\n\n### Explanation\n${q.explanation.trim()}`;
  });

  return [
    `---\nid: ${p.id}\ntitle: ${p.title}\nslug: ${p.slug}\ntype: quiz\norder: ${p.order}\ndifficulty: ${p.difficulty}\nestimatedMinutes: ${p.estimatedMinutes}\npassingScore: ${p.passingScore}\n---`,
    ...qBlocks,
  ].join("\n\n");
}

export function serializePracticeMarkdown(p: PracticeBuilderPayload): string {
  const blocks = p.drills.map((d, idx) => {
    const hints = d.hints.filter(Boolean).map((h) => `- ${h}`).join("\n");
    const ext = langExt(d.fileName || "index.html");
    const checkBlock =
      d.kind === "predict"
        ? `### Expected Output\n\`${d.expectedOutput ?? ""}\`\n\n### Explanation\n${d.explanation}`
        : `### Tests\n- ${d.testText || "Check solution"}\n\`\`\`js\n${d.testCode || ""}\n\`\`\``;

    return [
      `## Drill ${idx + 1} - ${d.title}`,
      `kind: ${d.kind}\nlanguage: ${d.language}\n${d.prompt.trim()}`,
      `\`\`\`${ext} title="${d.fileName || "index.html"}"\n${d.code}\n\`\`\``,
      hints ? `### Hints\n${hints}` : "",
      checkBlock,
    ]
      .filter(Boolean)
      .join("\n\n");
  });

  return [
    `---\nid: ${p.id}\ntitle: ${p.title}\nslug: ${p.slug}\ntype: practice\norder: ${p.order}\ndifficulty: ${p.difficulty}\nestimatedMinutes: ${p.estimatedMinutes}\n---`,
    ...blocks,
  ].join("\n\n");
}
