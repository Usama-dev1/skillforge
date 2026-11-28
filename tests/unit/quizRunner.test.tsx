// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QuizRunner } from "@/features/quiz/components/QuizRunner";
import type { SafeQuizItem } from "@/features/curriculum/types";

const sampleQuiz: SafeQuizItem = {
  id: "q-test",
  title: "Sample Quiz",
  slug: "quiz",
  type: "quiz",
  order: 1,
  difficulty: "beginner",
  estimatedMinutes: 5,
  tags: [],
  diagrams: [],
  charts: [],
  examples: [],
  passingScore: 80,
  questions: [
    { id: "q1", prompt: "First prompt?", options: ["Alpha", "Beta"] },
    { id: "q2", prompt: "Second prompt?", options: ["Gamma", "Delta"] },
  ],
};

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("QuizRunner", () => {
  it("supports focus navigation, flag toggle, and answer progress", async () => {
    const { userEvent } = await import("@testing-library/user-event");
    const user = userEvent.setup();

    renderWithQuery(<QuizRunner courseSlug="c1" blockSlug="b1" quiz={sampleQuiz} />);

    expect(screen.getByText(/First prompt\?/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Flag/i }));
    expect(screen.getByRole("button", { name: /Flagged/i })).toBeInTheDocument();

    await user.click(screen.getByText("Alpha"));
    await user.click(screen.getByRole("button", { name: /Next/i }));
    expect(screen.getByText(/Second prompt\?/)).toBeInTheDocument();

    await user.click(screen.getByText("Delta"));
    expect(screen.getByRole("button", { name: /Submit Quiz \(2\/2\)/i })).toBeEnabled();
  });
});
