import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/v1/mcp/route";

vi.mock("server-only", () => ({}));

const VALID_KEY = "test-mcp-secret-key-123456";

function makeMcpRequest(body: unknown, token?: string) {
  return new Request("http://localhost:3000/api/v1/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

describe("/api/v1/mcp route", () => {
  const originalKey = process.env.MCP_API_KEY;

  beforeEach(() => {
    process.env.MCP_API_KEY = VALID_KEY;
  });

  afterEach(() => {
    if (originalKey === undefined) delete process.env.MCP_API_KEY;
    else process.env.MCP_API_KEY = originalKey;
  });

  it("returns server info on GET", async () => {
    const res = await GET();
    const json = await res.json();
    expect(res.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.data.endpoint).toBe("/api/v1/mcp");
  });

  it("rejects requests without a valid Bearer token (401)", async () => {
    const missing = await POST(makeMcpRequest({ jsonrpc: "2.0", id: 1, method: "tools/list" }));
    expect(missing.status).toBe(401);

    const wrong = await POST(makeMcpRequest({ jsonrpc: "2.0", id: 1, method: "tools/list" }, "wrong-key-value-999999"));
    expect(wrong.status).toBe(401);
  });

  it("returns 503 if MCP_API_KEY is not configured", async () => {
    delete process.env.MCP_API_KEY;
    const res = await POST(makeMcpRequest({ jsonrpc: "2.0", id: 1, method: "tools/list" }, VALID_KEY));
    expect(res.status).toBe(503);
  });

  it("handles initialize and tools/list when authorized", async () => {
    const res = await POST(makeMcpRequest({ jsonrpc: "2.0", id: 10, method: "tools/list" }, VALID_KEY));
    const json = await res.json();
    expect(res.status).toBe(200);
    expect(json.id).toBe(10);
    expect(json.result.tools.length).toBeGreaterThanOrEqual(6);
  });
});
