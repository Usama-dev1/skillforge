import { AdminGuard } from "@/features/admin/components/AdminGuard";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { McpDocsView } from "@/features/mcp/components/McpDocsView";
import { MCP_MARKDOWN_TEMPLATES, MCP_RESOURCES } from "@/features/mcp/services/mcpResources";
import { AUTHORING_SPEC_SUMMARY, MCP_TOOLS } from "@/features/mcp/services/mcpToolDefs";

export const dynamic = "force-dynamic";

export default function AdminMcpPage() {
  const configured = Boolean(process.env.MCP_API_KEY && process.env.MCP_API_KEY.trim().length >= 16);
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");

  return (
    <AdminGuard>
      <AdminShell>
        <McpDocsView
          configured={configured}
          endpointUrl={`${baseUrl}/api/v1/mcp`}
          tools={MCP_TOOLS}
          resources={MCP_RESOURCES}
          specText={AUTHORING_SPEC_SUMMARY}
          templatesText={MCP_MARKDOWN_TEMPLATES}
        />
      </AdminShell>
    </AdminGuard>
  );
}
