"use client";

import Link from "next/link";
import { useState } from "react";
import { ErrorMessage } from "@/components/feedback/ErrorMessage";
import { Loader } from "@/components/feedback/Loader";
import { useTrackerCalendar } from "../hooks/useTrackerCalendar";
import { toDateKey } from "../utils/trackerStats";
import { ActivityHeatmap } from "./ActivityHeatmap";
import { MonthlyCalendar } from "./MonthlyCalendar";
import { StreakStatsRow } from "./StreakStatsRow";
import { CourseProgressList, WeeklyActivityChart } from "./WeeklyAndCourseSummary";

export function TrackerDashboard() {
  const tracker = useTrackerCalendar();
  const [selectedDate, setSelectedDate] = useState<string>(() => toDateKey(new Date()));

  if (tracker.isLoading) return <Loader label="Loading learning tracker..." />;
  if (tracker.error) return <ErrorMessage message={tracker.error.message} />;
  const snapshot = tracker.data;
  if (!snapshot) return null;

  return (
    <div className="fcc-container py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black text-ink">Learning Tracker & Calendar</h1>
          <p className="text-sm text-ink-muted">
            Track daily study habits, streaks, quiz performance, and course milestones.
          </p>
        </div>
        {snapshot.isGuest && (
          <Link href="/login" className="fcc-btn-primary px-4 py-2 text-xs font-bold">
            Sign in to Sync Across Devices
          </Link>
        )}
      </header>

      <StreakStatsRow snapshot={snapshot} />
      <ActivityHeatmap items={snapshot.items} selectedDate={selectedDate} onSelectDate={setSelectedDate} />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <MonthlyCalendar
          items={snapshot.items}
          dailyGoal={snapshot.dailyGoal}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
        <div className="space-y-6">
          <WeeklyActivityChart items={snapshot.items} />
          <CourseProgressList courses={snapshot.courses} />
        </div>
      </div>
    </div>
  );
}
