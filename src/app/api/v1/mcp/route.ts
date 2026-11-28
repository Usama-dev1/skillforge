import { NextResponse } from "next/server";
import { jsonRpcRequestSchema } from "@/features/mcp/schemas/mcpSchemas";
import { verifyMcpBearerToken } from "@/features/mcp/services/mcpAuth";
import { dispatchMcpRequest } from "@/features/mcp/services/mcpDispatcher";
import { MCP_RESOURCES } from "@/features/mcp/services/mcpResources";
import { MCP_TOOLS } from "@/features/mcp/services/mcpToolDefs";
import { AppError } from "@/lib/api/errors";
import { checkRateLimit } from "@/lib/api/rateLimit";

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function rpcErrorResponse(status: number, code: number, message: string, id: string | number | null = null) {
  return NextResponse.json({ jsonrpc: "2.0", id, error: { code, message } }, { status });
}

export async function GET() {
  const configured = Boolean(process.env.MCP_API_KEY && process.env.MCP_API_KEY.trim().length >= 16);
  return NextResponse.json({
    success: true,
    data: {
      name: "learning-project-mcp",
      transport: "MCP Streamable HTTP (JSON-RPC 2.0)",
      endpoint: "/api/v1/mcp",
      guidePage: "/admin/mcp",
      configured,
      auth: "Authorization: Bearer <MCP_API_KEY>",
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
      resources: MCP_RESOURCES,
    },
  });
}

// WHY: MCP Streamable HTTP clients expect JSON-RPC 2.0 envelopes on POST.
// Auth and rate limiting run BEFORE parsing so unauthenticated traffic is blocked cheaply.
export async function POST(request: Request) {
  try {
    const limit = checkRateLimit(`mcp:${clientIp(request)}`, 60, 60_000);
    if (!limit.allowed) {
      return rpcErrorResponse(429, -32029, "Rate limit exceeded. Try again shortly.");
    }

    verifyMcpBearerToken(request);

    const rawBody = await request.json().catch(() => null);
    const parsed = jsonRpcRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return rpcErrorResponse(400, -32600, "Invalid JSON-RPC 2.0 request");
    }

    const response = await dispatchMcpRequest(parsed.data);
    if (response === null) {
      return new NextResponse(null, { status: 202 });
    }

    return NextResponse.json(response, { status: 200 });
  } catch (err) {
    if (err instanceof AppError) {
      return rpcErrorResponse(err.status, -32000, err.message);
    }
    return rpcErrorResponse(500, -32603, "Internal MCP server error");
  }
}
