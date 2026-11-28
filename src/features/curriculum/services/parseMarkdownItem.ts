import type { ChallengeFiles, CurriculumTest, QuizQuestion } from "../types";
import { extractDiagrams, stripVisualFences } from "./parseLearningBlocks";

export type CodeBlock = {
  language: string;
  title?: string;
  code: string;
};

const FENCE_PATTERN = /```(\w+)?(?:\s+title="([^"]+)")?\r?\n([\s\S]*?)```/g;

// WHY: the Markdown spec puts each challenge section under an `## Heading`.
// Splitting first keeps the section parsers small and easy to test.
export function splitSections(content: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const lines = content.split(/\r?\n/);
  let current = "";
  let buffer: string[] = [];

  for (const line of lines) {
    if (line.startsWith("## ")) {
      if (current) sections[current] = buffer.join("\n").trim();
      current = line.slice(3).trim();
      buffer = [];
      continue;
    }
    if (current) buffer.push(line);
  }
  if (current) sections[current] = buffer.join("\n").trim();
  return sections;
}

export function extractCodeBlocks(section: string): CodeBlock[] {
  const blocks: CodeBlock[] = [];
  const pattern = new RegExp(FENCE_PATTERN.source, "g");
  let match = pattern.exec(section);
  while (match !== null) {
    const language = match[1] ?? "";
    if (language !== "diagram" && language !== "chart") {
      blocks.push({ language, title: match[2], code: match[3].replace(/\r?\n$/, "") });
    }
    match = pattern.exec(section);
  }
  return blocks;
}

export function filesFromCodeBlocks(blocks: CodeBlock[]): ChallengeFiles {
  const files: ChallengeFiles = {};
  for (const block of blocks) {
    if (block.title) files[block.title] = block.code;
  }
  return files;
}

export function parseBulletList(section: string): string[] {
  return section.split(/\r?\n/).filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim());
}

export function parseTests(section: string): CurriculumTest[] {
  const tests: CurriculumTest[] = [];
  const lines = section.split(/\r?\n/);
  let text = "";
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    if (line.startsWith("- ")) {
      text = line.slice(2).trim();
      index += 1;
      continue;
    }
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].startsWith("```")) {
        codeLines.push(lines[index]);
        index += 1;
      }
      index += 1;
      if (text) tests.push({ text, code: codeLines.join("\n") });
      text = "";
      continue;
    }
    index += 1;
  }
  return tests;
}

// WHY: quiz answers never leave the server. The parser keeps correctIndex and
// explanation here; sanitizeCurriculumItem strips them before any client response.
export function parseQuizQuestions(content: string): QuizQuestion[] {
  const chunks = content.split(/^## Question\s+/m).slice(1);
  return chunks.map((chunk) => parseQuizQuestion(chunk));
}

function parseQuizQuestion(chunk: string): QuizQuestion {
  const [bodyPart, explanationPart = ""] = chunk.split("### Explanation");
  const codeBlock = extractCodeBlocks(bodyPart)[0];
  const diagram = extractDiagrams(bodyPart)[0];
  const cleanBody = stripVisualFences(bodyPart);
  const promptLines: string[] = [];
  const options: string[] = [];
  let correctIndex = -1;

  for (const line of cleanBody.split(/\r?\n/)) {
    const optionMatch = line.match(/^- \[( |x)\] (.+)$/);
    if (optionMatch) {
      if (optionMatch[1] === "x") correctIndex = options.length;
      options.push(optionMatch[2].trim());
      continue;
    }
    promptLines.push(line);
  }

  const numberMatch = promptLines[0]?.match(/^(\d+)/);
  const questionNumber = numberMatch ? numberMatch[1] : "0";
  const prompt = promptLines.slice(1).join("\n").replace(/```[\s\S]*?```/g, "").trim();

  if (options.length < 2) throw new Error(`Question ${questionNumber} needs at least two options`);
  if (correctIndex === -1) throw new Error(`Question ${questionNumber} needs one correct option`);

  return {
    id: `q${questionNumber}`,
    prompt,
    code: codeBlock?.code,
    diagram,
    options,
    correctIndex,
    explanation: explanationPart.trim(),
  };
}
