export type DiagramBlock = {
  title: string;
  caption?: string;
  content: string;
};

export type ChartRow = {
  label: string;
  value?: number;
  note?: string;
  cells?: string[];
};

export type ChartBlock = {
  title: string;
  chartType: "bar" | "steps" | "matrix";
  unit?: string;
  headers?: string[];
  rows: ChartRow[];
};

export type WorkedExample = {
  title: string;
  language: string;
  code: string;
  output?: string;
  explanation?: string;
};

export type LearningVisuals = {
  diagrams: DiagramBlock[];
  charts: ChartBlock[];
  examples: WorkedExample[];
};
