// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DiagramCard } from "@/features/curriculum/components/DiagramCard";
import { ExampleCard } from "@/features/curriculum/components/ExampleCard";
import { TextualChart } from "@/features/curriculum/components/TextualChart";

describe("Learning visual components", () => {
  it("renders DiagramCard with title, ASCII body, and caption", () => {
    render(
      <DiagramCard diagram={{ title: "Box Model", caption: "Inner padding", content: "[ Box ]" }} />,
    );
    expect(screen.getByText("Box Model")).toBeInTheDocument();
    expect(screen.getByText("[ Box ]")).toBeInTheDocument();
    expect(screen.getByText("Inner padding")).toBeInTheDocument();
  });

  it("renders bar, steps, and matrix TextualCharts", () => {
    render(
      <>
        <TextualChart chart={{ title: "Specificity", chartType: "bar", unit: "pts", rows: [{ label: "ID", value: 100 }] }} />
        <TextualChart chart={{ title: "Lifecycle", chartType: "steps", rows: [{ label: "Select", note: "Query node" }] }} />
        <TextualChart chart={{ title: "Vars", chartType: "matrix", headers: ["Key", "Scope"], rows: [{ label: "const", cells: ["const", "Block"] }] }} />
      </>,
    );
    expect(screen.getByText("Specificity")).toBeInTheDocument();
    expect(screen.getByText("100 pts")).toBeInTheDocument();
    expect(screen.getByText("Query node")).toBeInTheDocument();
    expect(screen.getByText("Block")).toBeInTheDocument();
  });

  it("renders ExampleCard with code, output, and explanation", () => {
    render(
      <ExampleCard
        example={{
          title: "Semantic Header",
          language: "html",
          code: "<h1>Hi</h1>",
          output: "Top heading",
          explanation: "Clear document outline.",
        }}
      />,
    );
    expect(screen.getByText("Semantic Header")).toBeInTheDocument();
    expect(screen.getByText("Top heading")).toBeInTheDocument();
    expect(screen.getByText("Clear document outline.")).toBeInTheDocument();
  });
});
