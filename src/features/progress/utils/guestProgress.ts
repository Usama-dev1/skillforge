const GUEST_PROGRESS_KEY = "lp-guest-progress";

export type GuestProgressEntry = {
  itemId: string;
  courseSlug: string;
  blockSlug: string;
  itemSlug: string;
  itemType: "workshop" | "lab" | "quiz" | "practice";
  score?: number;
  completedAt: string;
};

export function readGuestProgress(): GuestProgressEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(GUEST_PROGRESS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveGuestProgress(entry: Omit<GuestProgressEntry, "completedAt">): GuestProgressEntry[] {
  if (typeof window === "undefined") return [];
  const existing = readGuestProgress();
  const filtered = existing.filter((item) => item.itemId !== entry.itemId);
  const next: GuestProgressEntry[] = [
    { ...entry, completedAt: new Date().toISOString() },
    ...filtered,
  ];
  try {
    localStorage.setItem(GUEST_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }
  return next;
}

export function clearGuestProgress(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(GUEST_PROGRESS_KEY);
  } catch {
    // Ignore storage errors.
  }
}
