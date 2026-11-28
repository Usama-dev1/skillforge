import type { ChartBlock, ChartRow, DiagramBlock, LearningVisuals, WorkedExample } from "../types";

const DIAGRAM_REGEX = /```diagram([^\n]*)\r?\n([\s\S]*?)```/g;
const CHART_REGEX = /```chart([^\n]*)\r?\n([\s\S]*?)```/g;

function readAttr(header: string, name: string): string | undefined {
  const match = header.match(new RegExp(`${name}="([^"]+)"`));
  return match?.[1];
}

export function extractDiagrams(markdown: string): DiagramBlock[] {
  const diagrams: DiagramBlock[] = [];
  const regex = new RegExp(DIAGRAM_REGEX.source, "g");
  let match = regex.exec(markdown);

  while (match !== null) {
    const attrs = match[1] ?? "";
    diagrams.push({
      title: readAttr(attrs, "title") ?? "Architecture Diagram",
      caption: readAttr(attrs, "caption"),
      content: match[2].replace(/\r?\n$/, ""),
    });
    match = regex.exec(markdown);
  }

  return diagrams;
}

function parseChartRow(chartType: "bar" | "steps" | "matrix", line: string): ChartRow {
  const parts = line.split("|").map((p) => p.trim());
  if (chartType === "matrix") {
    return { label: parts[0] ?? "", cells: parts };
  }
  if (chartType === "steps") {
    return { label: parts[0] ?? "", note: parts[1] };
  }
  const numeric = Number(parts[1]);
  return {
    label: parts[0] ?? "",
    value: Number.isFinite(numeric) ? numeric : 0,
    note: parts[2],
  };
}

export function extractCharts(markdown: string): ChartBlock[] {
  const charts: ChartBlock[] = [];
  const regex = new RegExp(CHART_REGEX.source, "g");
  let match = regex.exec(markdown);

  while (match !== null) {
    const attrs = match[1] ?? "";
    const rawType = readAttr(attrs, "type");
    const chartType =
      rawType === "steps" || rawType === "matrix" ? rawType : "bar";
    const lines = match[2]
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    const headers =
      chartType === "matrix" && lines.length > 0
        ? lines[0].split("|").map((h) => h.trim())
        : undefined;
    const dataLines = chartType === "matrix" ? lines.slice(1) : lines;

    charts.push({
      title: readAttr(attrs, "title") ?? "Comparison Chart",
      chartType,
      unit: readAttr(attrs, "unit"),
      headers,
      rows: dataLines.map((line) => parseChartRow(chartType, line)),
    });
    match = regex.exec(markdown);
  }

  return charts;
}

export function extractWorkedExamples(examplesSection: string): WorkedExample[] {
  if (!examplesSection.trim()) return [];
  const chunks = examplesSection.split(/^###\s+/m).slice(1);

  return chunks
    .map((chunk): WorkedExample | null => {
      const lines = chunk.split(/\r?\n/);
      const title = lines[0]?.trim() ?? "Example";
      const codeMatch = chunk.match(/```(\w+)?[^\n]*\r?\n([\s\S]*?)```/);
      if (!codeMatch) return null;

      const outputMatch = chunk.match(/>\s*\*\*Output:\*\*\s*(.+)/i);
      const whyMatch = chunk.match(/>\s*\*\*Why it works:\*\*\s*(.+)/i);

      return {
        title,
        language: codeMatch[1] ?? "text",
        code: codeMatch[2].replace(/\r?\n$/, ""),
        output: outputMatch?.[1]?.trim(),
        explanation: whyMatch?.[1]?.trim(),
      };
    })
    .filter((ex): ex is WorkedExample => ex !== null);
}

export function extractLearningVisuals(
  fullMarkdown: string,
  examplesSection = "",
): LearningVisuals {
  return {
    diagrams: extractDiagrams(fullMarkdown),
    charts: extractCharts(fullMarkdown),
    examples: extractWorkedExamples(examplesSection),
  };
}

export function stripVisualFences(markdown: string): string {
  return markdown
    .replace(DIAGRAM_REGEX, "")
    .replace(CHART_REGEX, "")
    .trim();
}
