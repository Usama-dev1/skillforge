import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/v1/health/route";

describe("GET /api/v1/health", () => {
  it("returns the standard success envelope", async () => {
    const request = new Request("http://localhost/api/v1/health");
    const response = await GET(request, {
      params: Promise.resolve({} as Record<string, string | string[] | undefined>),
    });
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("ok");
  });

  it("returns a parseable ISO timestamp", async () => {
    const request = new Request("http://localhost/api/v1/health");
    const response = await GET(request, {
      params: Promise.resolve({} as Record<string, string | string[] | undefined>),
    });
    const body = await response.json();

    expect(Number.isNaN(Date.parse(body.data.timestamp))).toBe(false);
  });
});
