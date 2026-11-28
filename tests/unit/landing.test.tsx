// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CourseTrackList } from "@/features/landing/components/CourseTrackList";
import { FaqSection } from "@/features/landing/components/FaqSection";
import { HeroSection } from "@/features/landing/components/HeroSection";
import { TestimonialsSection } from "@/features/landing/components/TestimonialsSection";

describe("Landing page sections", () => {
  it("renders the hero headline, subtitle, and CTA", () => {
    render(<HeroSection />);

    expect(screen.getByText("Learn to code — for free.")).toBeInTheDocument();
    expect(screen.getByText(/Build projects, earn skills/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get started (it's free)" })).toHaveAttribute("href", "/learn");
  });

  it("renders the three value bullets", () => {
    render(<HeroSection />);

    expect(screen.getAllByText(/Learn by doing/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Earn verified skills/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/100% free, forever/i).length).toBeGreaterThan(0);
  });

  it("renders alumni testimonials", () => {
    render(<TestimonialsSection />);

    expect(screen.getByText(/Here is what our alumni say about Learning Project:/i)).toBeInTheDocument();
    expect(screen.getByText("Sarah L.")).toBeInTheDocument();
    expect(screen.getByText("Marcus T.")).toBeInTheDocument();
    expect(screen.getByText("Priya R.")).toBeInTheDocument();
  });

  it("renders course tracks linking to /learn", () => {
    render(<CourseTrackList />);

    expect(screen.getByText(/Earn developer skills in our free curriculum:/i)).toBeInTheDocument();
    expect(screen.getAllByText("Responsive Web Design").length).toBeGreaterThan(0);
    expect(screen.getAllByText("JavaScript Algorithms and Data Structures").length).toBeGreaterThan(0);
  });

  it("renders FAQs and toggles one open at a time", async () => {
    const { userEvent } = await import("@testing-library/user-event");
    render(<FaqSection />);

    expect(screen.getByText("What is a Workshop?")).toBeInTheDocument();
    expect(screen.getByText("What is a Lab?")).toBeInTheDocument();

    const toggle = screen.getByRole("button", { name: /What is a Workshop\?/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await userEvent.setup();
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    const labToggle = screen.getByRole("button", { name: /What is a Lab\?/i });
    await userEvent.click(labToggle);
    expect(labToggle).toHaveAttribute("aria-expanded", "true");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
