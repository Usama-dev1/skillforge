import "server-only";

import { readFileSync } from "fs";
import path from "path";
import { AUTHORING_SPEC_SUMMARY } from "./mcpToolDefs";

export const MCP_SERVER_INSTRUCTIONS = `You are connected to Learning Project's Course-Authoring MCP Server.

Recommended workflow for designing and publishing a full course:
1. Read resource "learning://docs/authoring-guide" or call tool "get_authoring_spec" for exact Markdown rules.
2. Read resource "learning://docs/markdown-templates" for copy-paste verified workshop, lab, quiz, and practice templates.
3. Call "list_courses" to inspect existing slugs and ordering so you never collide with existing courses.
4. Optionally call "validate_item_markdown" on individual items to verify syntax before publishing.
5. Call "create_full_course" with all blocks (unlimited workshops, labs, quizzes, practices) to publish directly to /learn.

Strict rules:
- NEVER mention, design, or promise certificates anywhere.
- Use lowercase kebab-case for all course, block, and item slugs.
- Every workshop/lab/quiz/practice frontmatter MUST include id, title, slug, type, and order.`;

export const MCP_MARKDOWN_TEMPLATES = `# Copy-Paste Verified Markdown Templates

## 1. Workshop Step Template
\`\`\`markdown
---
id: demo-step-01
title: Step 1 — Create a Semantic Heading
slug: step-01
type: workshop
order: 1
difficulty: beginner
estimatedMinutes: 5
language: html
files:
  - index.html
---

## Description
Add a top-level \`<h1>\` heading inside \`<main>\`.

\`\`\`diagram title="Document Outline"
<main>
  └── <h1>Hello World</h1>
\`\`\`

## Hints
- Use \`<h1>\` for the main page heading.

## Seed
\`\`\`html title="index.html"
<main>
</main>
\`\`\`

## Tests
- Main contains an h1 heading :: assert(document.querySelector("main h1") !== null)

## Solution
\`\`\`html title="index.html"
<main>
  <h1>Hello World</h1>
</main>
\`\`\`
\`\`\`

## 2. Quiz Template
\`\`\`markdown
---
id: demo-quiz
title: Basics Quiz
slug: quiz
type: quiz
order: 1
passingScore: 80
estimatedMinutes: 5
---

## Question 1
Which tag defines the main page heading?

- [ ] \`<head>\`
- [x] \`<h1>\`
- [ ] \`<p>\`

### Explanation
\`<h1>\` represents the primary heading of a page.
\`\`\`

## 3. Practice Drill Template (Code + Predict)
\`\`\`markdown
---
id: demo-practice
title: Quick Drills
slug: practice
type: practice
order: 1
difficulty: beginner
estimatedMinutes: 8
---

## Drill 1
kind: predict
language: javascript
What does this print?
\`\`\`javascript
console.log(2 + 3 * 2);
\`\`\`

### Hints
- Multiplication runs before addition.

### Expected Output
\`8\`

### Explanation
\`3 * 2\` evaluates to \`6\`, then \`2 + 6 = 8\`.
\`\`\`
`;

export const MCP_RESOURCES = [
  {
    uri: "learning://docs/authoring-guide",
    name: "Course Authoring & AI Agent Guide",
    description: "Complete guide covering Markdown schema, visual blocks, rules, and MCP workflow.",
    mimeType: "text/markdown",
  },
  {
    uri: "learning://docs/markdown-templates",
    name: "Verified Markdown Item Templates",
    description: "Copy-paste templates for workshops, labs, quizzes, and practice drills.",
    mimeType: "text/markdown",
  },
];

export function readMcpResource(uri: string): { uri: string; mimeType: string; text: string } | null {
  if (uri === "learning://docs/markdown-templates") {
    return { uri, mimeType: "text/markdown", text: MCP_MARKDOWN_TEMPLATES };
  }
  if (uri === "learning://docs/authoring-guide") {
    try {
      const filePath = path.join(process.cwd(), "docs", "AUTHORING_AND_AGENT_GUIDE.md");
      return { uri, mimeType: "text/markdown", text: readFileSync(filePath, "utf8") };
    } catch {
      return { uri, mimeType: "text/markdown", text: AUTHORING_SPEC_SUMMARY };
    }
  }
  return null;
}
