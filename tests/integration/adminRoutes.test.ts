// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GET as getAdminCourses, POST as postAdminCourse } from "@/app/api/v1/admin/courses/route";
import { AppError } from "@/lib/api/errors";
import * as authLib from "@/lib/api/auth";
import * as adminCourseSvc from "@/features/admin/services/adminCourseService";

vi.mock("@/lib/api/auth");
vi.mock("@/features/admin/services/adminCourseService");

const ctx = { params: Promise.resolve({}) };

describe("Admin RBAC routes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 when unauthenticated", async () => {
    vi.mocked(authLib.requireAdminUser).mockRejectedValue(new AppError(401, "UNAUTHORIZED", "Authentication required"));
    const res = await getAdminCourses(new NextRequest("http://localhost/api/v1/admin/courses"), ctx);
    expect(res.status).toBe(401);
  });

  it("returns 403 when signed-in user is not admin", async () => {
    vi.mocked(authLib.requireAdminUser).mockRejectedValue(new AppError(403, "FORBIDDEN", "Admin access required"));
    const res = await getAdminCourses(new NextRequest("http://localhost/api/v1/admin/courses"), ctx);
    expect(res.status).toBe(403);
  });

  it("returns 200 and 201 when authenticated as admin", async () => {
    vi.mocked(authLib.requireAdminUser).mockResolvedValue({
      id: "admin-1", name: "Admin", email: "a@b.com", role: "admin", theme: "light", dailyGoal: 3, createdAt: new Date(),
    });
    vi.mocked(adminCourseSvc.listAdminCourses).mockResolvedValue([]);
    vi.mocked(adminCourseSvc.createAdminCourse).mockResolvedValue({
      id: "c-new", slug: "react-basics", title: "React Basics", summary: "Learn React UI.",
      icon: "code", difficulty: "beginner", estimatedMinutes: 60, order: 5, status: "published", markdown: "",
      createdAt: new Date(), updatedAt: new Date(),
    });

    const listRes = await getAdminCourses(new NextRequest("http://localhost/api/v1/admin/courses"), ctx);
    expect(listRes.status).toBe(200);

    const createReq = new NextRequest("http://localhost/api/v1/admin/courses", {
      method: "POST",
      body: JSON.stringify({ slug: "react-basics", title: "React Basics", summary: "Learn React UI." }),
    });
    const createRes = await postAdminCourse(createReq, ctx);
    expect(createRes.status).toBe(201);
  });
});
