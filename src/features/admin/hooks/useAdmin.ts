"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { BlockCreateInput, CourseCreateInput, ItemCreateInput } from "../schemas/adminSchemas";
import type {
  AdminBlock,
  AdminCourse,
  AdminItemDetail,
  AdminStats,
} from "../types";

export type { AdminBlock, AdminCourse, AdminItemDetail, AdminItemSummary, AdminStats } from "../types";

export function useAdminStats(enabled = true) {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: () => apiFetch<AdminStats>("/api/v1/admin/stats"),
    enabled,
  });
}

export function useAdminCourses(enabled = true) {
  return useQuery({
    queryKey: ["admin", "courses"],
    queryFn: () => apiFetch<{ courses: AdminCourse[] }>("/api/v1/admin/courses"),
    enabled,
  });
}

export function useAdminCourse(id: string) {
  return useQuery({
    queryKey: ["admin", "course", id],
    queryFn: () => apiFetch<AdminCourse>(`/api/v1/admin/courses/${id}`),
    enabled: Boolean(id),
  });
}

export function useAdminItem(id: string) {
  return useQuery({
    queryKey: ["admin", "item", id],
    queryFn: () => apiFetch<AdminItemDetail>(`/api/v1/admin/items/${id}`),
    enabled: Boolean(id),
  });
}

export function useAdminItems(blockId?: string) {
  const qs = blockId ? `?blockId=${encodeURIComponent(blockId)}` : "";
  return useQuery({
    queryKey: ["admin", "items", blockId ?? "all"],
    queryFn: () => apiFetch<{ items: AdminItemDetail[] }>(`/api/v1/admin/items${qs}`),
  });
}

export function useAdminMutations() {
  const qc = useQueryClient();
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ["admin"] });
    qc.invalidateQueries({ queryKey: ["curriculum"] });
  };

  const createCourse = useMutation({
    mutationFn: (data: CourseCreateInput) =>
      apiFetch<AdminCourse>("/api/v1/admin/courses", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const updateCourse = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CourseCreateInput> }) =>
      apiFetch<AdminCourse>(`/api/v1/admin/courses/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const deleteCourse = useMutation({
    mutationFn: (id: string) => apiFetch(`/api/v1/admin/courses/${id}`, { method: "DELETE" }),
    onSuccess: invalidate,
  });

  const createBlock = useMutation({
    mutationFn: (data: BlockCreateInput) =>
      apiFetch<AdminBlock>("/api/v1/admin/blocks", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const updateBlock = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<BlockCreateInput> }) =>
      apiFetch<AdminBlock>(`/api/v1/admin/blocks/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const deleteBlock = useMutation({
    mutationFn: (id: string) => apiFetch(`/api/v1/admin/blocks/${id}`, { method: "DELETE" }),
    onSuccess: invalidate,
  });

  const createItem = useMutation({
    mutationFn: (data: ItemCreateInput) =>
      apiFetch<AdminItemDetail>("/api/v1/admin/items", { method: "POST", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const updateItem = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ItemCreateInput> }) =>
      apiFetch<AdminItemDetail>(`/api/v1/admin/items/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
    onSuccess: invalidate,
  });

  const deleteItem = useMutation({
    mutationFn: (id: string) => apiFetch(`/api/v1/admin/items/${id}`, { method: "DELETE" }),
    onSuccess: invalidate,
  });

  const importMarkdown = useMutation({
    mutationFn: () =>
      apiFetch<{ coursesImported: number; blocksImported: number; itemsImported: number }>(
        "/api/v1/admin/import",
        { method: "POST" },
      ),
    onSuccess: invalidate,
  });

  return {
    createCourse,
    updateCourse,
    deleteCourse,
    createBlock,
    updateBlock,
    deleteBlock,
    createItem,
    updateItem,
    deleteItem,
    importMarkdown,
  };
}
