import type { CodeLanguage, PracticeDrill } from "../types";
import {
  extractCodeBlocks,
  filesFromCodeBlocks,
  parseBulletList,
  parseTests,
} from "./parseMarkdownItem";

function splitDrillSubsections(chunk: string): Record<string, string> {
  const subs: Record<string, string> = {};
  const lines = chunk.split(/\r?\n/);
  let current = "_body";
  let buf: string[] = [];

  for (const line of lines) {
    if (line.startsWith("### ")) {
      subs[current] = buf.join("\n").trim();
      current = line.slice(4).trim();
      buf = [];
      continue;
    }
    buf.push(line);
  }

  subs[current] = buf.join("\n").trim();
  return subs;
}

function parseSingleDrill(chunk: string, index: number): PracticeDrill {
  const subs = splitDrillSubsections(chunk);
  const body = subs._body ?? "";
  const lines = body.split(/\r?\n/);
  const heading = lines[0]?.trim() || `Drill ${index + 1}`;

  const kindLine = lines.find((l) => l.startsWith("kind:"));
  const kind = kindLine?.includes("predict") ? "predict" : "code";

  const langLine = lines.find((l) => l.startsWith("language:"));
  const rawLang = langLine?.split(":")[1]?.trim();
  const language: CodeLanguage =
    rawLang === "css" || rawLang === "javascript" ? rawLang : "html";

  const codeBlocks = extractCodeBlocks(body);
  const seed = filesFromCodeBlocks(codeBlocks);
  const firstCode = codeBlocks[0]?.code;
  const files = Object.keys(seed);

  const prompt = body
    .replace(/^.*\r?\n/, "")
    .replace(/^(kind|language):.*$/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .trim();

  const hints = parseBulletList(subs.Hints ?? "");
  const tests = parseTests(subs.Tests ?? "");
  const expectedOutput = subs["Expected Output"]?.replace(/^`|`$/g, "").trim();
  const explanation = subs.Explanation?.trim() ?? "";

  if (kind === "code" && files.length === 0 && firstCode) {
    const fallbackName = language === "javascript" ? "script.js" : language === "css" ? "styles.css" : "index.html";
    seed[fallbackName] = firstCode;
    files.push(fallbackName);
  }

  return {
    id: `d${index + 1}`,
    title: heading,
    kind,
    prompt,
    code: firstCode,
    language,
    files: files.length > 0 ? files : undefined,
    seed: Object.keys(seed).length > 0 ? seed : undefined,
    hints,
    tests: tests.length > 0 ? tests : undefined,
    expectedOutput,
    explanation,
  };
}

// WHY: practice drills load strictly from Markdown (`## Drill N`), supporting
// both sandboxed code drills and server-checked output prediction drills.
export function parsePracticeDrills(content: string): PracticeDrill[] {
  const chunks = content.split(/^## Drill\s+/m).slice(1);
  return chunks.map((chunk, idx) => parseSingleDrill(chunk, idx));
}
