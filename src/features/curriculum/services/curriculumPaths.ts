import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";

export const CURRICULUM_ROOT = path.join(process.cwd(), "content", "curriculum");

export function readMarkdown(filePath: string): { data: unknown; content: string } {
  const parsed = matter(fs.readFileSync(filePath, "utf8"));
  return { data: parsed.data, content: parsed.content };
}

// WHY: generic over the schema so `.default()` values keep their output type
// (for example quiz `passingScore` is always a number after parsing).
export function parseFrontmatter<S extends z.ZodTypeAny>(
  schema: S,
  data: unknown,
  filePath: string,
): z.infer<S> {
  const result = schema.safeParse(data);

  if (!result.success) {
    const issue = result.error.issues[0];
    throw new Error(`Invalid frontmatter in ${filePath}: ${issue?.message ?? "unknown error"}`);
  }

  return result.data;
}

export function listDirectories(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function listMarkdownFiles(dir: string): string[] {
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && name !== "index.md")
    .sort();
}
