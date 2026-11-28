import { describe, expect, it, vi } from "vitest";
import { dispatchMcpRequest } from "@/features/mcp/services/mcpDispatcher";

vi.mock("server-only", () => ({}));

const VALID_QUIZ_MD = `---
id: test-quiz-1
title: Sample Quiz
slug: quiz
type: quiz
order: 1
passingScore: 70
estimatedMinutes: 5
---

## Question 1
Which tag creates a paragraph?
- [x] \`<p>\`
- [ ] \`<div>\`

### Explanation
\`<p>\` represents a paragraph.
`;

describe("dispatchMcpRequest", () => {
  it("handles initialize and tools/list", async () => {
    const init = await dispatchMcpRequest({ jsonrpc: "2.0", id: 1, method: "initialize" });
    expect(init?.result).toMatchObject({
      serverInfo: { name: "learning-project-mcp" },
      capabilities: { tools: {}, resources: {} },
    });
    expect((init?.result as { instructions?: string }).instructions).toContain("create_full_course");

    const list = await dispatchMcpRequest({ jsonrpc: "2.0", id: 2, method: "tools/list" });
    const tools = (list?.result as { tools: Array<{ name: string }> }).tools;
    expect(tools.map((t) => t.name)).toContain("create_full_course");
    expect(tools.map((t) => t.name)).toContain("get_authoring_spec");
  });

  it("exposes embedded guide and templates via resources/list and resources/read", async () => {
    const list = await dispatchMcpRequest({ jsonrpc: "2.0", id: 7, method: "resources/list" });
    const resources = (list?.result as { resources: Array<{ uri: string }> }).resources;
    expect(resources.map((r) => r.uri)).toContain("learning://docs/authoring-guide");
    expect(resources.map((r) => r.uri)).toContain("learning://docs/markdown-templates");

    const read = await dispatchMcpRequest({
      jsonrpc: "2.0",
      id: 8,
      method: "resources/read",
      params: { uri: "learning://docs/markdown-templates" },
    });
    const text = (read?.result as { contents: Array<{ text: string }> }).contents[0].text;
    expect(text).toContain("Workshop Step Template");
  });

  it("returns the authoring spec with no-certificate rule", async () => {
    const res = await dispatchMcpRequest({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "get_authoring_spec", arguments: {} },
    });
    const content = (res?.result as { content: Array<{ text: string }> }).content[0].text;
    expect(content).toContain("NEVER mention, create, or promise certificates");
  });

  it("validates good and bad item Markdown via validate_item_markdown", async () => {
    const good = await dispatchMcpRequest({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "validate_item_markdown", arguments: { markdown: VALID_QUIZ_MD, expectedType: "quiz" } },
    });
    expect((good?.result as { isError?: boolean }).isError).toBeUndefined();

    const bad = await dispatchMcpRequest({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "validate_item_markdown", arguments: { markdown: "---\ntitle: Broken\n---\nNo questions" } },
    });
    expect((bad?.result as { isError?: boolean }).isError).toBe(true);
  });

  it("returns null for notifications/initialized and error for unknown method", async () => {
    const notif = await dispatchMcpRequest({ jsonrpc: "2.0", method: "notifications/initialized" });
    expect(notif).toBeNull();

    const unknown = await dispatchMcpRequest({ jsonrpc: "2.0", id: 6, method: "unknown/method" });
    expect(unknown?.error?.code).toBe(-32601);
  });
});
