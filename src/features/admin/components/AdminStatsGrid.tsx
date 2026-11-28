import { BookOpen, CheckCircle2, Layers, Users } from "lucide-react";
import type { AdminStats } from "../types";

export function AdminStatsGrid({ stats }: { stats: AdminStats }) {
  const kpis = [
    { label: "Total Courses", value: stats.courses, sub: `${stats.blocks} curriculum blocks`, icon: BookOpen, tone: "text-link bg-link/10" },
    { label: "Content Items", value: stats.totalItems, sub: `${stats.byType.workshop ?? 0} workshops · ${stats.byType.lab ?? 0} labs`, icon: Layers, tone: "text-success bg-success-bg" },
    { label: "Assessments", value: (stats.byType.quiz ?? 0) + (stats.byType.practice ?? 0), sub: `${stats.byType.quiz ?? 0} quizzes · ${stats.byType.practice ?? 0} drills`, icon: CheckCircle2, tone: "text-warning bg-warning/15" },
    { label: "Learner Activity", value: stats.completions, sub: `${stats.users} registered accounts`, icon: Users, tone: "text-gold bg-gold/15" },
  ];

  const mix = [
    { label: "Workshops", count: stats.byType.workshop ?? 0, color: "bg-link" },
    { label: "Labs", count: stats.byType.lab ?? 0, color: "bg-success" },
    { label: "Quizzes", count: stats.byType.quiz ?? 0, color: "bg-gold" },
    { label: "Practice", count: stats.byType.practice ?? 0, color: "bg-warning" },
  ];
  const total = Math.max(1, stats.totalItems);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-xl border border-line bg-surface-secondary p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink-muted">{card.label}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.tone}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2 text-2xl font-black tabular-nums text-ink">{card.value}</p>
              <p className="mt-0.5 text-xs text-ink-muted">{card.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-line bg-surface-secondary p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-ink">Curriculum Content Mix</span>
          <div className="flex flex-wrap gap-3 text-ink-muted">
            {mix.map((m) => (
              <span key={m.label} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-full ${m.color}`} />
                {m.label}: <strong className="tabular-nums text-ink">{m.count}</strong>
              </span>
            ))}
          </div>
        </div>
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-tertiary">
          {mix.map((m) => (
            <div key={m.label} className={m.color} style={{ width: `${(m.count / total) * 100}%` }} title={`${m.label}: ${m.count}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
