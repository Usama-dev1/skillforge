import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { AppError, isAppError } from "@/lib/api/errors";
import { apiHandler } from "@/lib/api/handler";
import { fail, ok } from "@/lib/api/response";
import { parseBody } from "@/lib/api/validate";

const jsonRequest = (body: string) =>
  new Request("http://localhost/api/test", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });

const emptyContext = () => ({
  params: Promise.resolve({} as Record<string, string | string[] | undefined>),
});

describe("response helpers", () => {
  it("wraps data in a success envelope with status 200", async () => {
    const response = ok({ hello: "world" });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      success: true,
      data: { hello: "world" },
    });
  });

  it("keeps the requested success status", () => {
    expect(ok({ id: "1" }, 201).status).toBe(201);
  });

  it("wraps errors in the standard failure envelope", async () => {
    const response = fail("VALIDATION_ERROR", "Bad input", 400);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Bad input" },
    });
  });
});

describe("parseBody", () => {
  const schema = z.object({ name: z.string().min(2) });

  it("returns typed data for a valid body", async () => {
    const body = await parseBody(schema, jsonRequest(JSON.stringify({ name: "Ada" })));

    expect(body).toEqual({ name: "Ada" });
  });

  it("throws a 400 AppError for invalid data", async () => {
    const promise = parseBody(schema, jsonRequest(JSON.stringify({ name: "A" })));

    await expect(promise).rejects.toMatchObject({
      status: 400,
      code: "VALIDATION_ERROR",
    });
  });

  it("throws a 400 AppError for malformed JSON", async () => {
    const promise = parseBody(schema, jsonRequest("{not-json"));

    await expect(promise).rejects.toBeInstanceOf(AppError);
  });
});

describe("AppError", () => {
  it("is detectable with isAppError", () => {
    expect(isAppError(new AppError(404, "NOT_FOUND", "Missing"))).toBe(true);
    expect(isAppError(new Error("plain"))).toBe(false);
  });
});

describe("apiHandler", () => {
  it("maps an AppError to the standard error envelope", async () => {
    const route = apiHandler(async () => {
      throw new AppError(404, "NOT_FOUND", "Missing item");
    });

    const response = await route(new Request("http://localhost/api/test"), emptyContext());

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toEqual({
      success: false,
      error: { code: "NOT_FOUND", message: "Missing item" },
    });
  });

  it("hides unexpected error details behind a generic 500", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const route = apiHandler(async () => {
      throw new Error("database password leaked");
    });

    const response = await route(new Request("http://localhost/api/test"), emptyContext());
    const body = await response.json();

    expect(response.status).toBe(500);
    expect(body.success).toBe(false);
    expect(body.error.message).not.toContain("password");
  });
});
