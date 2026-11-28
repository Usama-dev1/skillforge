"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { CurriculumTree } from "../types";

export function useCurriculum() {
  return useQuery({
    queryKey: ["curriculum"],
    queryFn: async () => {
      const { courses } = await apiFetch<{ courses: CurriculumTree }>("/api/v1/curriculum");
      return courses;
    },
  });
}