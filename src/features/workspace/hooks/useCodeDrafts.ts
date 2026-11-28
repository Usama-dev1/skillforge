import type { ChallengeFiles } from "@/features/curriculum/types";

const DRAFT_PREFIX = "lp-draft:";

export function loadCodeDraft(itemId: string, seed: ChallengeFiles): ChallengeFiles {
  if (typeof window === "undefined") return { ...seed };
  try {
    const raw = localStorage.getItem(`${DRAFT_PREFIX}${itemId}`);
    if (!raw) return { ...seed };
    const parsed = JSON.parse(raw) as Record<string, string>;
    const merged: ChallengeFiles = { ...seed };
    for (const key of Object.keys(seed)) {
      if (typeof parsed[key] === "string") merged[key] = parsed[key];
    }
    return merged;
  } catch {
    return { ...seed };
  }
}

export function saveCodeDraft(itemId: string, files: ChallengeFiles): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`${DRAFT_PREFIX}${itemId}`, JSON.stringify(files));
  } catch {
    // Ignore storage quota issues.
  }
}

export function clearCodeDraft(itemId: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(`${DRAFT_PREFIX}${itemId}`);
  } catch {
    // Ignore storage issues.
  }
}
