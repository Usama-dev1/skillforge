import { describe, expect, it } from "vitest";
import {
  extractCharts,
  extractDiagrams,
  extractWorkedExamples,
  stripVisualFences,
} from "@/features/curriculum/services/parseLearningBlocks";

describe("parseLearningBlocks", () => {
  it("extracts diagram blocks with title, caption, and ASCII content", () => {
    const md = 'Intro\n```diagram title="Box" caption="Padding inside"\n[ Box ]\n```';
    const diagrams = extractDiagrams(md);

    expect(diagrams).toHaveLength(1);
    expect(diagrams[0].title).toBe("Box");
    expect(diagrams[0].caption).toBe("Padding inside");
    expect(diagrams[0].content).toBe("[ Box ]");
    expect(stripVisualFences(md)).toBe("Intro");
  });

  it("parses bar, steps, and matrix charts cleanly", () => {
    const md = [
      '```chart title="Spec" type="bar" unit="pts"',
      "ID | 100 | Strong",
      "Class | 10 | Reusable",
      "```",
      '```chart title="Compare" type="matrix"',
      "Keyword | Scope",
      "const | Block",
      "```",
    ].join("\n");

    const charts = extractCharts(md);
    expect(charts).toHaveLength(2);
    expect(charts[0].chartType).toBe("bar");
    expect(charts[0].rows[0]).toEqual({ label: "ID", value: 100, note: "Strong" });
    expect(charts[1].headers).toEqual(["Keyword", "Scope"]);
    expect(charts[1].rows[0].cells).toEqual(["const", "Block"]);
  });

  it("extracts worked examples with output and explanation callouts", () => {
    const section = [
      "### Flex Row",
      "```css",
      ".row { display: flex; }",
      "```",
      "> **Output:** Side-by-side items.",
      "> **Why it works:** Flex defaults to row direction.",
    ].join("\n");

    const examples = extractWorkedExamples(section);
    expect(examples).toHaveLength(1);
    expect(examples[0].title).toBe("Flex Row");
    expect(examples[0].output).toBe("Side-by-side items.");
    expect(examples[0].explanation).toContain("Flex defaults");
  });
});
