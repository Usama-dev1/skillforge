"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Award, CheckCircle2, Flame, Target } from "lucide-react";
import { useUpdateProfile } from "@/features/progress/hooks/useProgress";
import type { TrackerSnapshot } from "../hooks/useTrackerCalendar";

export function StreakStatsRow({ snapshot }: { snapshot: TrackerSnapshot }) {
  const qc = useQueryClient();
  const updateProfile = useUpdateProfile();
  const goalPct = Math.min(100, Math.round((snapshot.todayCount / Math.max(1, snapshot.dailyGoal)) * 100));

  function handleGoalChange(goal: number) {
    updateProfile.mutate(
      { dailyGoal: goal },
      { onSuccess: () => qc.invalidateQueries({ queryKey: ["progress", "calendar"] }) },
    );
  }

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div className="fcc-card p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-ink-muted">
          <span className="inline-flex items-center gap-1"><Target className="h-3.5 w-3.5 text-link" /> Today&apos;s Goal</span>
          {!snapshot.isGuest && (
            <select
              aria-label="Daily goal items"
              value={snapshot.dailyGoal}
              onChange={(e) => handleGoalChange(Number(e.target.value))}
              className="rounded border border-line bg-surface-tertiary px-1.5 py-0.5 text-ink"
            >
              {[1, 2, 3, 5, 7, 10].map((n) => <option key={n} value={n}>{n}/day</option>)}
            </select>
          )}
        </div>
        <p className="text-2xl font-black text-ink">{snapshot.todayCount} / {snapshot.dailyGoal}</p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-tertiary">
          <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${goalPct}%` }} />
        </div>
      </div>

      <div className="fcc-card p-4 space-y-1">
        <p className="inline-flex items-center gap-1 text-xs font-bold text-ink-muted">
          <Flame className="h-3.5 w-3.5 text-warning" /> Current Streak
        </p>
        <p className="text-2xl font-black text-ink">{snapshot.currentStreak} days</p>
        <p className="text-xs text-ink-muted">Best: {snapshot.longestStreak} days</p>
      </div>

      <div className="fcc-card p-4 space-y-1">
        <p className="inline-flex items-center gap-1 text-xs font-bold text-ink-muted">
          <CheckCircle2 className="h-3.5 w-3.5 text-success" /> Total Completed
        </p>
        <p className="text-2xl font-black text-ink">{snapshot.totalCompleted}</p>
        <p className="text-xs text-ink-muted">Workshops, labs, quizzes & drills</p>
      </div>

      <div className="fcc-card p-4 space-y-1">
        <p className="inline-flex items-center gap-1 text-xs font-bold text-ink-muted">
          <Award className="h-3.5 w-3.5 text-link" /> Avg Quiz Score
        </p>
        <p className="text-2xl font-black text-ink">
          {snapshot.avgQuizScore !== null ? `${snapshot.avgQuizScore}%` : "—"}
        </p>
        <p className="text-xs text-ink-muted">Server-verified quiz scores</p>
      </div>
    </section>
  );
}
