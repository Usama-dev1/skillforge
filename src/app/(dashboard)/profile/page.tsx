"use client";

import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { Loader } from "@/components/feedback/Loader";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import { StreakStatsRow } from "@/features/tracker/components/StreakStatsRow";
import { CourseProgressList } from "@/features/tracker/components/WeeklyAndCourseSummary";
import { useTrackerCalendar } from "@/features/tracker/hooks/useTrackerCalendar";

export default function ProfilePage() {
  const userQuery = useCurrentUser();
  const trackerQuery = useTrackerCalendar();

  if (userQuery.isLoading || trackerQuery.isLoading) {
    return <Loader label="Loading your profile..." />;
  }

  if (!userQuery.data) {
    return (
      <div className="fcc-container-narrow py-12 text-center">
        <p className="text-ink-muted">Please sign in to view your profile.</p>
        <Link href="/login" className="fcc-btn-primary mt-4 inline-block px-5 py-2 text-sm font-bold">
          Sign in
        </Link>
      </div>
    );
  }

  const snapshot = trackerQuery.data;
  const completed = snapshot?.items ?? [];

  return (
    <div className="fcc-container py-10 space-y-6">
      <header className="fcc-card flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h1 className="text-2xl font-black text-ink">{userQuery.data.name}</h1>
          <p className="text-sm text-ink-muted">{userQuery.data.email}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/tracker" className="fcc-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold">
            <CalendarDays className="h-3.5 w-3.5" /> Open Calendar Tracker
          </Link>
          <Link href="/settings" className="rounded border border-line px-4 py-2 text-xs font-bold text-ink hover:bg-surface-tertiary">
            Settings
          </Link>
        </div>
      </header>

      {snapshot && <StreakStatsRow snapshot={snapshot} />}
      {snapshot && <CourseProgressList courses={snapshot.courses} />}

      <section className="fcc-card p-6 space-y-3">
        <h2 className="text-lg font-bold text-ink">Recent Activity</h2>
        {completed.length === 0 ? (
          <p className="text-sm text-ink-muted">
            No completed items yet. <Link href="/learn" className="text-link hover:underline">Start learning</Link>.
          </p>
        ) : (
          <ul className="space-y-2 text-sm">
            {completed.slice(0, 10).map((item) => (
              <li key={item.itemId} className="flex items-center justify-between border-b border-line pb-2 last:border-0">
                <Link href={`/learn/${item.courseSlug}/${item.blockSlug}/${item.itemSlug}`} className="font-semibold text-link hover:underline">
                  {item.itemTitle}
                </Link>
                <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs uppercase text-ink-muted">
                  {item.itemType}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
