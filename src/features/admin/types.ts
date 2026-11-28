export type AdminItemSummary = {
  id: string;
  slug: string;
  title: string;
  type: "workshop" | "lab" | "quiz" | "practice";
  order: number;
  difficulty: string;
  estimatedMinutes: number;
  status: "draft" | "published";
};

export type AdminBlock = {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  summary: string;
  type: "workshop" | "lab" | "quiz" | "practice";
  order: number;
  status: "draft" | "published";
  items: AdminItemSummary[];
};

export type AdminCourse = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  icon: string;
  difficulty: string;
  estimatedMinutes: number;
  order: number;
  status: "draft" | "published";
  markdown: string;
  blocks: AdminBlock[];
};

export type AdminItemDetail = AdminItemSummary & {
  blockId: string;
  markdown: string;
  block: { id: string; slug: string; title: string; course: { id: string; slug: string; title: string } };
};

export type AdminStats = {
  courses: number;
  blocks: number;
  totalItems: number;
  byType: Record<string, number>;
  users: number;
  completions: number;
};
