import type { ReactNode } from "react";

export type BadgeKind = "workshop" | "lab" | "quiz" | "practice";

const kindClasses: Record<BadgeKind, string> = {
  workshop: "border-link text-link",
  lab: "border-success text-success",
  quiz: "border-gold text-gold",
  practice: "border-warning text-warning",
};

const kindLabels: Record<BadgeKind, string> = {
  workshop: "Workshop",
  lab: "Lab",
  quiz: "Quiz",
  practice: "Practice",
};

export function Badge({ kind, children }: { kind: BadgeKind; children?: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${kindClasses[kind]}`}
    >
      {children ?? kindLabels[kind]}
    </span>
  );
}
