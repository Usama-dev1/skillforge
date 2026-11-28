// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { POST as postLogin } from "@/app/api/v1/auth/login/route";
import { PATCH as patchProfile } from "@/app/api/v1/profile/route";
import { GET as getCalendar } from "@/app/api/v1/progress/calendar/route";
import { GET as getProgress, POST as postProgress } from "@/app/api/v1/progress/route";
import { AppError } from "@/lib/api/errors";
import * as authLib from "@/lib/api/auth";
import * as authSvc from "@/features/auth/services/authService";
import * as progressSvc from "@/features/progress/services/progressService";
import * as trackerSvc from "@/features/tracker/services/trackerService";

vi.mock("@/lib/api/auth");
vi.mock("@/features/auth/services/authService");
vi.mock("@/features/progress/services/progressService");
vi.mock("@/features/tracker/services/trackerService");

const ctx = { params: Promise.resolve({}) };

describe("Auth, Progress, Calendar & Profile routes", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns generic 401 on invalid login credentials", async () => {
    vi.mocked(authSvc.loginUser).mockRejectedValue(new AppError(401, "UNAUTHORIZED", "Invalid email or password"));
    const req = new NextRequest("http://localhost/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "nobody@example.com", password: "wrongpassword" }),
    });
    const res = await postLogin(req, ctx);
    const body = await res.json();
    expect(res.status).toBe(401);
    expect(body.error.message).toBe("Invalid email or password");
  });

  it("enforces auth on /progress and /progress/calendar", async () => {
    vi.mocked(authLib.getSessionUser).mockRejectedValue(new AppError(401, "UNAUTHORIZED", "Authentication required"));
    expect((await getProgress(new NextRequest("http://localhost/api/v1/progress"), ctx)).status).toBe(401);
    expect((await getCalendar(new NextRequest("http://localhost/api/v1/progress/calendar"), ctx)).status).toBe(401);
  });

  it("reads userId from session on POST /progress, /calendar, and PATCH /profile", async () => {
    vi.mocked(authLib.getSessionUser).mockResolvedValue({
      id: "user-1", name: "Alex", email: "alex@example.com", role: "user", theme: "light", dailyGoal: 3, createdAt: new Date(),
    });
    vi.mocked(progressSvc.saveUserProgress).mockResolvedValue({ itemId: "rwd-cat-step-01", completedAt: new Date(), score: null });
    vi.mocked(trackerSvc.getTrackerSnapshot).mockResolvedValue({
      dailyGoal: 3, currentStreak: 1, longestStreak: 1, todayCount: 1, totalCompleted: 1, avgQuizScore: null, courses: [], items: [],
    });
    vi.mocked(progressSvc.updateUserProfile).mockResolvedValue({
      id: "user-1", name: "Alex", email: "alex@example.com", role: "user", theme: "dark", dailyGoal: 5,
    });

    const saveReq = new NextRequest("http://localhost/api/v1/progress", {
      method: "POST",
      body: JSON.stringify({ itemId: "rwd-cat-step-01", courseSlug: "responsive-web-design", blockSlug: "01-cat-photo-app", itemType: "workshop" }),
    });
    expect((await postProgress(saveReq, ctx)).status).toBe(200);
    expect(progressSvc.saveUserProgress).toHaveBeenCalledWith("user-1", expect.anything());

    expect((await getCalendar(new NextRequest("http://localhost/api/v1/progress/calendar"), ctx)).status).toBe(200);

    const profReq = new NextRequest("http://localhost/api/v1/profile", {
      method: "PATCH",
      body: JSON.stringify({ theme: "dark", dailyGoal: 5 }),
    });
    expect((await patchProfile(profReq, ctx)).status).toBe(200);
  });
});
