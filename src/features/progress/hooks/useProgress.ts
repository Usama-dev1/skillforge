"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { SaveProgressInput, UpdateProfileInput } from "../schemas/progressSchemas";

export type ProgressResponse = {
  completedIds: string[];
  items: {
    itemId: string;
    courseSlug: string;
    blockSlug: string;
    itemSlug?: string;
    itemTitle?: string;
    itemType: "workshop" | "lab" | "quiz" | "practice";
    score?: number | null;
    completedAt: string;
  }[];
};

export function useProgress(enabled = true) {
  return useQuery({
    queryKey: ["progress"],
    queryFn: () => apiFetch<ProgressResponse>("/api/v1/progress"),
    enabled,
    retry: false,
  });
}

export function useSaveProgress() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SaveProgressInput) =>
      apiFetch<{ itemId: string; completedAt: string }>("/api/v1/progress", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: UpdateProfileInput) =>
      apiFetch<{ id: string; name: string; email: string; theme: string }>("/api/v1/profile", {
        method: "PATCH",
        body: JSON.stringify(payload),
      }),
    onSuccess: (user) => {
      queryClient.setQueryData(["auth", "me"], user);
    },
  });
}
