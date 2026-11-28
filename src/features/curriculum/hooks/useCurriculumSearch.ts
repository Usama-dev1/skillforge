"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { CurriculumSearchResult } from "../types";

export function useCurriculumSearch(query: string) {
  return useQuery({
    queryKey: ["curriculum", "search", { query }],
    queryFn: async () => {
      const { results } = await apiFetch<
        { query: string; results: CurriculumSearchResult[] }
      >(`/api/v1/curriculum?q=${encodeURIComponent(query)}`);
      return results;
    },
    enabled: query.trim().length > 0,
  });
}