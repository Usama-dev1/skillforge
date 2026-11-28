"use client";

import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import type { CurriculumTree } from "@/features/curriculum/types";
import { readGuestProgress } from "@/features/progress/utils/guestProgress";
import { apiFetch } from "@/lib/api/client";
import {
  buildCourseBreakdown,
  calculateStreaks,
  type TrackerActivityItem,
} from "../utils/trackerStats";

export type TrackerSnapshot = {
  dailyGoal: number;
  currentStreak: number;
  longestStreak: number;
  todayCount: number;
  totalCompleted: number;
  avgQuizScore: number | null;
  courses: ReturnType<typeof buildCourseBreakdown>;
  items: TrackerActivityItem[];
  isGuest?: boolean;
};

export function useTrackerCalendar() {
  const userQuery = useCurrentUser();
  const isSignedIn = Boolean(userQuery.data);

  const serverQuery = useQuery({
    queryKey: ["progress", "calendar"],
    queryFn: () => apiFetch<TrackerSnapshot>("/api/v1/progress/calendar"),
    enabled: isSignedIn,
  });

  const guestQuery = useQuery({
    queryKey: ["progress", "guest-tracker"],
    queryFn: async (): Promise<TrackerSnapshot> => {
      const { courses } = await apiFetch<{ courses: CurriculumTree }>("/api/v1/curriculum");
      const guest = readGuestProgress();
      const items: TrackerActivityItem[] = guest.map((g) => ({
        itemId: g.itemId,
        itemTitle: `${g.blockSlug} / ${g.itemSlug}`,
        courseSlug: g.courseSlug,
        blockSlug: g.blockSlug,
        itemSlug: g.itemSlug,
        itemType: g.itemType,
        score: g.score ?? null,
        completedAt: g.completedAt,
      }));
      return {
        dailyGoal: 3,
        ...calculateStreaks(items),
        totalCompleted: items.length,
        avgQuizScore: null,
        courses: buildCourseBreakdown(courses, items.map((i) => i.itemId)),
        items,
        isGuest: true,
      };
    },
    enabled: !userQuery.isLoading && !isSignedIn,
  });

  return isSignedIn ? serverQuery : guestQuery;
}
