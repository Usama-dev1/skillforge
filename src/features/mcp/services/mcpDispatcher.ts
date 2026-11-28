import "server-only";

import { listAdminCourses } from "@/features/admin/services/adminCourseService";
import {
  createFullCourseInputSchema,
  deleteCourseInputSchema,
  setCourseStatusInputSchema,
  upsertItemInputSchema,
  validateMarkdownInputSchema,
} from "../schemas/mcpSchemas";
import type { JsonRpcRequest, JsonRpcResponse, McpToolCallResult } from "../types";
import {
  createFullCourseTool,
  deleteCourseTool,
  setCourseStatusTool,
  upsertItemTool,
  validateMarkdownTool,
} from "./mcpCourseTool";
import { AUTHORING_SPEC_SUMMARY, MCP_TOOLS } from "./mcpToolDefs";
import { MCP_RESOURCES, MCP_SERVER_INSTRUCTIONS, readMcpResource } from "./mcpResources";

const PROTOCOL_VERSION = "2025-03-26";

function textResult(data: unknown, isError = false): McpToolCallResult {
  const text = typeof data === "string" ? data : JSON.stringify(data, null, 2);
  return { content: [{ type: "text", text }], ...(isError ? { isError: true } : {}) };
}

async function executeTool(name: string, args: unknown): Promise<McpToolCallResult> {
  if (name === "get_authoring_spec") {
    return textResult(AUTHORING_SPEC_SUMMARY);
  }

  if (name === "list_courses") {
    const courses = await listAdminCourses();
    const summary = courses.map((course) => ({
      id: course.id,
      slug: course.slug,
      title: course.title,
      status: course.status,
      difficulty: course.difficulty,
      blocks: course.blocks.map((block) => ({
        slug: block.slug,
        title: block.title,
        type: block.type,
        itemCount: block.items.length,
      })),
    }));
    return textResult({ totalCourses: summary.length, courses: summary });
  }

  if (name === "validate_item_markdown") {
    const parsed = validateMarkdownInputSchema.parse(args);
    const result = validateMarkdownTool(parsed.markdown, parsed.expectedType);
    return textResult(result, !result.valid);
  }

  if (name === "create_full_course") {
    const parsed = createFullCourseInputSchema.parse(args);
    const result = await createFullCourseTool(parsed);
    return textResult(result);
  }

  if (name === "upsert_item") {
    const parsed = upsertItemInputSchema.parse(args);
    const result = await upsertItemTool(parsed);
    return textResult(result);
  }

  if (name === "set_course_status") {
    const parsed = setCourseStatusInputSchema.parse(args);
    const result = await setCourseStatusTool(parsed.courseSlug, parsed.status);
    return textResult(result);
  }

  if (name === "delete_course") {
    const parsed = deleteCourseInputSchema.parse(args);
    const result = await deleteCourseTool(parsed.courseSlug);
    return textResult(result);
  }

  return textResult({ error: `Unknown tool: ${name}` }, true);
}

// WHY: returning structured tool errors inside `isError: true` lets AI agents
// read the exact Zod/Markdown error and self-correct on their next tool call.
async function handleToolCall(params: Record<string, unknown> | undefined): Promise<McpToolCallResult> {
  const name = typeof params?.name === "string" ? params.name : "";
  if (!name) return textResult({ error: "Missing tool name" }, true);

  try {
    return await executeTool(name, params?.arguments ?? {});
  } catch (err) {
    const message = err instanceof Error ? err.message : "Tool execution failed";
    return textResult({ error: message }, true);
  }
}

export async function dispatchMcpRequest(req: JsonRpcRequest): Promise<JsonRpcResponse | null> {
  const id = req.id ?? null;

  if (req.method === "notifications/initialized") {
    return null;
  }

  if (req.method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "learning-project-mcp", version: "1.0.0" },
        instructions: MCP_SERVER_INSTRUCTIONS,
      },
    };
  }

  if (req.method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }

  if (req.method === "resources/list") {
    return { jsonrpc: "2.0", id, result: { resources: MCP_RESOURCES } };
  }

  if (req.method === "resources/read") {
    const uri = typeof req.params?.uri === "string" ? req.params.uri : "";
    const resource = readMcpResource(uri);
    if (!resource) {
      return { jsonrpc: "2.0", id, error: { code: -32602, message: `Resource not found: ${uri}` } };
    }
    return { jsonrpc: "2.0", id, result: { contents: [resource] } };
  }

  if (req.method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: MCP_TOOLS } };
  }

  if (req.method === "tools/call") {
    const result = await handleToolCall(req.params);
    return { jsonrpc: "2.0", id, result };
  }

  return {
    jsonrpc: "2.0",
    id,
    error: { code: -32601, message: `Method not found: ${req.method}` },
  };
}
