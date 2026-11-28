import type { McpToolDefinition } from "../types";

export const AUTHORING_SPEC_SUMMARY = `# Learning Project — Agent Course Authoring Spec

## Strict Rules
- NEVER mention, create, or promise certificates anywhere.
- Every course, block, and item slug must be lowercase kebab-case (e.g. "01-semantic-html").
- Courses default to status: "published" (immediately live on /learn). Pass "draft" if review is needed.
- Always call validate_item_markdown or let create_full_course validate all Markdown before saving.

## Supported Item Types (Unlimited per Course)
1. workshop — Multi-step guided coding challenge. Required frontmatter:
   id, title, slug, type: workshop, order, difficulty (beginner|intermediate|advanced), estimatedMinutes, language (html|css|javascript), files ([index.html, ...]).
   Required sections: ## Description, ## Hints, ## Seed (with titled code fence e.g. \`\`\`html title="index.html"), ## Tests (- Label :: assert(condition)), ## Solution.
2. lab — Open-ended project challenge. Same frontmatter as workshop (type: lab) plus ## User Stories section.
3. quiz — Multiple-choice quiz (graded server-side). Required frontmatter:
   id, title, slug, type: quiz, order, passingScore (1-100), estimatedMinutes.
   Questions use ## Question 1, ## Question 2... with - [ ] / - [x] options and ### Explanation.
4. practice — Interactive drills. Required frontmatter:
   id, title, slug, type: practice, order, difficulty, estimatedMinutes.
   Drills use ## Drill 1, ## Drill 2... with kind: code|predict, language: html|css|javascript, ### Hints, and either titled code fence + ### Tests (for code) or ### Expected Output + ### Explanation (for predict).

## Rich Visual Markdown Blocks (Optional in any Description / Overview)
- ASCII Diagram: \`\`\`diagram title="Box Model" ... \`\`\`
- Textual Chart: \`\`\`chart type="bar|steps|matrix" title="Title" ... \`\`\`
- Worked Examples: ## Examples followed by ### Example Title, code fence, and > Explanation: ...
`;

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: "get_authoring_spec",
    description:
      "Returns the exact Markdown schema, frontmatter fields, test syntax, visual blocks (diagram/chart/examples), and rules for designing courses.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_courses",
    description:
      "Lists all existing courses, their blocks, item counts, and publish statuses so you avoid duplicate slugs.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "validate_item_markdown",
    description:
      "Dry-runs a workshop, lab, quiz, or practice Markdown document through the app's Zod parser and returns parsed metadata or exact errors.",
    inputSchema: {
      type: "object",
      properties: {
        markdown: { type: "string", description: "Full Markdown document including YAML frontmatter" },
        expectedType: { type: "string", enum: ["workshop", "lab", "quiz", "practice"] },
      },
      required: ["markdown"],
    },
  },
  {
    name: "create_full_course",
    description:
      "Validates every item's Markdown first, then creates or updates a complete course with unlimited blocks (workshops, labs, quizzes, practice drills) directly in Neon PostgreSQL.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        title: { type: "string" },
        summary: { type: "string" },
        icon: { type: "string" },
        difficulty: { type: "string", enum: ["beginner", "intermediate", "advanced"] },
        estimatedMinutes: { type: "number" },
        order: { type: "number" },
        status: { type: "string", enum: ["draft", "published"] },
        markdown: { type: "string" },
        blocks: {
          type: "array",
          description: "Ordered list of blocks (slug, title, summary, type, order, items[]).",
        },
      },
      required: ["slug", "title", "summary", "blocks"],
    },
  },
  {
    name: "upsert_item",
    description:
      "Adds or updates a single workshop step, lab, quiz, or practice drill inside an existing course and block.",
    inputSchema: {
      type: "object",
      properties: {
        courseSlug: { type: "string" },
        blockSlug: { type: "string" },
        item: { type: "object", description: "Item metadata + full Markdown" },
      },
      required: ["courseSlug", "blockSlug", "item"],
    },
  },
  {
    name: "set_course_status",
    description: "Changes a course's visibility between draft and published.",
    inputSchema: {
      type: "object",
      properties: {
        courseSlug: { type: "string" },
        status: { type: "string", enum: ["draft", "published"] },
      },
      required: ["courseSlug", "status"],
    },
  },
  {
    name: "delete_course",
    description: "Deletes a course (and cascades its blocks and items) by courseSlug.",
    inputSchema: {
      type: "object",
      properties: { courseSlug: { type: "string" } },
      required: ["courseSlug"],
    },
  },
];
