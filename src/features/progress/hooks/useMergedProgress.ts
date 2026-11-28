"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useCurrentUser } from "@/features/auth/hooks/useAuth";
import {
  clearGuestProgress,
  readGuestProgress,
  type GuestProgressEntry,
} from "../utils/guestProgress";
import { useProgress, useSaveProgress } from "./useProgress";

// WHY: merges signed-in DB progress with guest localStorage progress so
// learners see checkmarks immediately and keep them when signing in.
export function useMergedProgress() {
  const userQuery = useCurrentUser();
  const isSignedIn = Boolean(userQuery.data);
  const serverProgress = useProgress(isSignedIn);
  const { mutateAsync } = useSaveProgress();
  const [guestItems, setGuestItems] = useState<GuestProgressEntry[]>([]);
  const syncingRef = useRef(false);

  useEffect(() => {
    setGuestItems(readGuestProgress());
  }, []);

  useEffect(() => {
    if (!isSignedIn || guestItems.length === 0 || syncingRef.current) return;
    syncingRef.current = true;

    // WHY: sync guest completions once upon sign-in, then clear local list.
    Promise.all(
      guestItems.map((entry) =>
        mutateAsync({
          itemId: entry.itemId,
          courseSlug: entry.courseSlug,
          blockSlug: entry.blockSlug,
          itemSlug: entry.itemSlug,
          itemType: entry.itemType === "practice" ? "lab" : entry.itemType,
        }),
      ),
    )
      .then(() => {
        clearGuestProgress();
        setGuestItems([]);
      })
      .catch(() => {
        syncingRef.current = false;
      });
  }, [guestItems, isSignedIn, mutateAsync]);

  const completedIds = useMemo(() => {
    const serverIds = serverProgress.data?.completedIds ?? [];
    const guestIds = guestItems.map((item) => item.itemId);
    return Array.from(new Set([...serverIds, ...guestIds]));
  }, [guestItems, serverProgress.data?.completedIds]);

  return {
    completedIds,
    isSignedIn,
    isLoading: userQuery.isLoading || (isSignedIn && serverProgress.isLoading),
  };
}
